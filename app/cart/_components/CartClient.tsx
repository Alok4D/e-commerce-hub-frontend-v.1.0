"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, Minus, Plus, Truck, ShoppingBag } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  computeShippingCost,
  formatMoney,
  FREE_SHIPPING_THRESHOLD,
  getCartItemKey,
  setAppliedCoupon,
} from "@/lib/feature/commerce/cartSlice";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import {
  useGetMyAddressesQuery,
  useGetMyCartQuery,
  useValidateCouponMutation,
} from "@/lib/feature/commerce/commerceApi";
import { CartSkeleton } from "@/components/skeletons/CommerceSkeletons";

export default function CartClient() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isHydrated: authHydrated } = useAppSelector(
    (s) => s.auth
  );
  const {
    items,
    appliedCoupon,
    isHydrated: cartHydrated,
    updateCartItemQuantity,
    removeCartItem,
    clearCart,
  } = useCartActions();

  const [validateCoupon, { isLoading: isValidatingCoupon }] =
    useValidateCouponMutation();
  const { data: apiCartRes, isLoading: loadingCart } = useGetMyCartQuery(
    undefined,
    { skip: !isAuthenticated }
  );
  const { data: addrRes } = useGetMyAddressesQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [shippingMethod, setShippingMethod] = useState<
    "free" | "flat" | "pickup"
  >("free");
  const [showCalcShipping, setShowCalcShipping] = useState(false);
  const [shippingCountry, setShippingCountry] = useState("Bangladesh");
  const [shippingState, setShippingState] = useState("Dhaka");
  const [shippingCity, setShippingCity] = useState("");
  const [shippingZip, setShippingZip] = useState("");
  const [shippingUpdated, setShippingUpdated] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const productSavings = items.reduce((sum, item) => {
    if (item.originalPrice && item.originalPrice > item.price) {
      return sum + (item.originalPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  // Sync default address preview for authenticated shoppers
  useEffect(() => {
    const list = addrRes?.data;
    if (list && list.length > 0) {
      const def = list.find((a) => a.isDefault) || list[0];
      if (def.division) setShippingState(def.division);
      if (def.district) setShippingCity(def.district);
    }
  }, [addrRes]);

  // Enforce $75+ Free Shipping rule automatically unless Local Pickup is selected
  useEffect(() => {
    if (shippingMethod === "pickup") return;
    if (subtotal >= FREE_SHIPPING_THRESHOLD && shippingMethod !== "free") {
      setShippingMethod("free");
    } else if (subtotal < FREE_SHIPPING_THRESHOLD && shippingMethod === "free") {
      setShippingMethod("flat");
    }
  }, [subtotal, shippingMethod]);

  const handleQtyChange = async (
    item: (typeof items)[number],
    delta: number
  ) => {
    await updateCartItemQuantity(item, item.quantity + delta);
  };

  const handleQtyInput = async (
    item: (typeof items)[number],
    value: string
  ) => {
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed) || parsed < 1) return;
    await updateCartItemQuantity(item, parsed);
  };

  const handleClearCart = async () => {
    await clearCart();
    setCouponMessage(null);
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponMessage({
        type: "error",
        text: "Please enter a coupon code.",
      });
      return;
    }
    try {
      const res = await validateCoupon({ code, subtotal }).unwrap();
      if (res.success && res.data) {
        dispatch(
          setAppliedCoupon({
            code: res.data.code,
            discountType: res.data.discountType,
            discountValue: res.data.discountValue,
          })
        );
        setCouponMessage({
          type: "success",
          text: `Coupon "${res.data.code}" applied (-${formatMoney(res.data.discountAmount)}).`,
        });
      }
    } catch (err: unknown) {
      const msg =
        typeof err === "object" &&
        err !== null &&
        "data" in err &&
        typeof (err as { data?: { message?: string } }).data?.message === "string"
          ? (err as { data: { message: string } }).data.message
          : `Coupon "${code}" is invalid or expired.`;
      setCouponMessage({ type: "error", text: msg });
    }
  };

  const handleUpdateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setShippingUpdated(true);
    setShowCalcShipping(false);
    setTimeout(() => setShippingUpdated(false), 3000);
  };

  const discount = appliedCoupon
    ? appliedCoupon.discountType === "percentage"
      ? (subtotal * appliedCoupon.discountValue) / 100
      : Math.min(subtotal, appliedCoupon.discountValue)
    : 0;
  const effectiveShipping = computeShippingCost(subtotal, shippingMethod);
  const total = Math.max(0, subtotal - discount + effectiveShipping);

  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  if (
    !cartHydrated ||
    !authHydrated ||
    (isAuthenticated && loadingCart && !apiCartRes && items.length === 0)
  ) {
    return <CartSkeleton />;
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-16 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <h1 className="mb-6 text-[26px] font-medium text-black">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="border border-[#ebebeb] bg-[#fafafa] px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#ebebeb] bg-white text-[#999999]">
            <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
          </div>
          <p className="text-[16px] font-medium text-black">
            Your cart is currently empty.
          </p>
          <p className="mt-1.5 text-[13px] text-[#666666]">
            Looks like you haven&apos;t added any products to your cart yet.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-black px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
          >
            Return to Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Free Shipping Progress + Cart Table + Actions */}
          <div className="lg:col-span-8">
            {/* Free Shipping Progress Notice */}
            <div className="mb-6 border border-[#ebebeb] bg-[#fafafa] px-5 py-4">
              <div className="flex items-center gap-2.5 text-[13px] text-black">
                <Truck className="h-4 w-4 shrink-0 text-[#F03333]" />
                {remainingForFreeShipping === 0 ? (
                  <span>
                    Congratulations! You&apos;ve unlocked{" "}
                    <strong className="font-semibold text-[#F03333]">
                      Free Shipping
                    </strong>{" "}
                    on your order!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="font-semibold text-[#F03333]">
                      {formatMoney(remainingForFreeShipping)}
                    </strong>{" "}
                    more to get{" "}
                    <strong className="font-semibold">Free Shipping</strong>!
                  </span>
                )}
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#e5e5e5]">
                <div
                  className="h-full rounded-full bg-[#F03333] transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Table */}
            <div className="overflow-x-auto border border-[#ebebeb] bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#ebebeb] bg-[#f7f7f7] text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5">Quantity</th>
                    <th className="px-4 py-3.5">Subtotal</th>
                    <th className="w-12 px-4 py-3.5 text-center" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebebeb]">
                  {items.map((item) => {
                    const rowSubtotal = item.price * item.quantity;
                    const minQty = Math.max(1, item.moq || 1);

                    return (
                      <tr
                        key={getCartItemKey(item)}
                        className="transition-colors hover:bg-[#fafafa]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-4">
                            <Link
                              href={item.href || "/shop"}
                              className="h-20 w-20 shrink-0 border border-[#ebebeb] bg-white p-1.5"
                            >
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-contain"
                              />
                            </Link>
                            <div>
                              <Link
                                href={item.href || "/shop"}
                                className="text-[14px] font-medium text-black transition-colors hover:text-[#F03333]"
                              >
                                {item.title}
                              </Link>
                              {(minQty > 1 ||
                                item.selectedColor ||
                                item.selectedStorage) && (
                                <p className="mt-1 text-[11px] text-[#888888]">
                                  {[
                                    minQty > 1 ? `MOQ: ${minQty}` : null,
                                    item.selectedColor
                                      ? `Color: ${item.selectedColor}`
                                      : null,
                                    item.selectedStorage
                                      ? `Storage: ${item.selectedStorage}`
                                      : null,
                                  ]
                                    .filter(Boolean)
                                    .join(" • ")}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 font-medium text-[#333333]">
                          {item.originalPrice && item.originalPrice > item.price ? (
                            <div className="flex flex-col">
                              <span className="text-[#FF0404]">
                                {formatMoney(item.price)}
                              </span>
                              <del className="text-[11.5px] font-normal text-[#999999]">
                                {formatMoney(item.originalPrice)}
                              </del>
                            </div>
                          ) : (
                            <span>{formatMoney(item.price)}</span>
                          )}
                        </td>

                        <td className="px-4 py-4">
                          <div className="inline-flex h-10 items-center border border-[#e5e5e5] bg-white">
                            <button
                              type="button"
                              onClick={() => void handleQtyChange(item, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#666666] transition-colors hover:text-black"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <input
                              type="number"
                              min={minQty}
                              value={item.quantity}
                              onChange={(e) =>
                                void handleQtyInput(item, e.target.value)
                              }
                              aria-label={`Quantity for ${item.title}`}
                              className="h-full w-11 border-x border-[#e5e5e5] text-center text-[13px] font-medium text-black outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />
                            <button
                              type="button"
                              onClick={() => void handleQtyChange(item, 1)}
                              aria-label="Increase quantity"
                              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#666666] transition-colors hover:text-black"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>

                        <td className="px-4 py-4 font-semibold text-black">
                          {formatMoney(rowSubtotal)}
                        </td>

                        <td className="px-4 py-4 text-center">
                          <button
                            type="button"
                            onClick={() => void removeCartItem(item)}
                            aria-label={`Remove ${item.title}`}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#cccccc] text-[#666666] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Coupon + Action Buttons */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <form
                onSubmit={handleApplyCoupon}
                className="flex flex-wrap items-center gap-2.5"
              >
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon code (e.g. DIGIC10)"
                  className="h-11 w-full border border-[#e5e5e5] bg-white px-4 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black sm:w-[220px]"
                />
                <button
                  type="submit"
                  disabled={isValidatingCoupon}
                  className="h-11 cursor-pointer bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
                >
                  {isValidatingCoupon ? "Checking..." : "Apply Coupon"}
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex h-11 items-center border border-[#e5e5e5] bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={() => void handleClearCart()}
                  className="h-11 cursor-pointer bg-[#f2f2f2] px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#333333] transition-colors hover:bg-[#F03333] hover:text-white"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {couponMessage && (
              <p
                className={`mt-3 text-[12.5px] font-medium ${
                  couponMessage.type === "success"
                    ? "text-[#16a34a]"
                    : "text-[#F03333]"
                }`}
              >
                {couponMessage.text}
              </p>
            )}
          </div>

          {/* Right: Cart Totals */}
          <div className="lg:col-span-4">
            <div className="border border-[#ebebeb] bg-[#f9f9f9] p-6">
              <h2 className="border-b border-[#ebebeb] pb-4 text-[18px] font-medium text-black">
                Cart Totals
              </h2>

              <div className="flex items-center justify-between border-b border-[#ebebeb] py-4">
                <span className="text-[14px] font-medium text-black">
                  Subtotal
                </span>
                <span className="text-[14px] font-medium text-black">
                  {formatMoney(subtotal)}
                </span>
              </div>

              {productSavings > 0 && (
                <div className="flex items-center justify-between border-b border-[#ebebeb] py-3.5 text-[13px]">
                  <span className="text-[#16a34a]">Sale Price Savings</span>
                  <span className="font-medium text-[#16a34a]">
                    -{formatMoney(productSavings)}
                  </span>
                </div>
              )}

              {appliedCoupon && (
                <div className="flex items-center justify-between border-b border-[#ebebeb] py-3.5 text-[13px]">
                  <span className="text-[#16a34a]">
                    Coupon ({appliedCoupon.code})
                    <button
                      type="button"
                      onClick={() => {
                        dispatch(setAppliedCoupon(null));
                        setCouponMessage(null);
                      }}
                      className="ml-2 cursor-pointer text-[11px] text-[#888888] underline hover:text-[#F03333]"
                    >
                      Remove
                    </button>
                  </span>
                  <span className="font-medium text-[#16a34a]">
                    -{formatMoney(discount)}
                  </span>
                </div>
              )}

              {/* Shipping */}
              <div className="border-b border-[#ebebeb] py-4">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[14px] font-medium text-black">
                    Shipping
                  </span>
                  <div className="space-y-2 text-right text-[13px]">
                    <label
                      className={`flex items-center justify-end gap-2 ${
                        qualifiesFreeShipping
                          ? "cursor-pointer"
                          : "cursor-not-allowed text-[#999999]"
                      }`}
                    >
                      <span>
                        Free shipping
                        {!qualifiesFreeShipping && " ($75+)"}
                      </span>
                      <input
                        type="radio"
                        name="shipping"
                        disabled={!qualifiesFreeShipping}
                        checked={shippingMethod === "free"}
                        onChange={() => setShippingMethod("free")}
                        className="accent-black"
                      />
                    </label>
                    <label
                      className={`flex items-center justify-end gap-2 ${
                        !qualifiesFreeShipping
                          ? "cursor-pointer"
                          : "cursor-not-allowed text-[#999999]"
                      }`}
                    >
                      <span>Flat rate: $15.00</span>
                      <input
                        type="radio"
                        name="shipping"
                        disabled={qualifiesFreeShipping}
                        checked={shippingMethod === "flat"}
                        onChange={() => setShippingMethod("flat")}
                        className="accent-black"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-end gap-2">
                      <span>Local pickup</span>
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === "pickup"}
                        onChange={() => setShippingMethod("pickup")}
                        className="accent-black"
                      />
                    </label>

                    <p className="pt-1 text-[12px] text-[#666666]">
                      Shipping to{" "}
                      <strong className="font-medium text-black">
                        {shippingCity ? `${shippingCity}, ` : ""}
                        {shippingState}, {shippingCountry}
                      </strong>
                      .
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowCalcShipping((prev) => !prev)}
                      className="cursor-pointer text-[12px] font-medium text-black underline underline-offset-2 transition-colors hover:text-[#F03333]"
                    >
                      Change address
                    </button>

                    {shippingUpdated && (
                      <p className="text-[11.5px] font-medium text-[#16a34a]">
                        Shipping address updated.
                      </p>
                    )}
                  </div>
                </div>

                {showCalcShipping && (
                  <form
                    onSubmit={handleUpdateShipping}
                    className="mt-4 space-y-2.5 border-t border-[#ebebeb] pt-4"
                  >
                    <select
                      value={shippingCountry}
                      onChange={(e) => setShippingCountry(e.target.value)}
                      className="h-9 w-full border border-[#e5e5e5] bg-white px-3 text-[12.5px] text-black outline-none focus:border-black"
                    >
                      <option>Bangladesh</option>
                      <option>United States (US)</option>
                      <option>United Kingdom (UK)</option>
                      <option>Canada</option>
                    </select>
                    <input
                      type="text"
                      value={shippingState}
                      onChange={(e) => setShippingState(e.target.value)}
                      placeholder="Division / State"
                      className="h-9 w-full border border-[#e5e5e5] bg-white px-3 text-[12.5px] text-black outline-none focus:border-black"
                    />
                    <input
                      type="text"
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      placeholder="District / City"
                      className="h-9 w-full border border-[#e5e5e5] bg-white px-3 text-[12.5px] text-black outline-none focus:border-black"
                    />
                    <input
                      type="text"
                      value={shippingZip}
                      onChange={(e) => setShippingZip(e.target.value)}
                      placeholder="Postcode / ZIP"
                      className="h-9 w-full border border-[#e5e5e5] bg-white px-3 text-[12.5px] text-black outline-none focus:border-black"
                    />
                    <button
                      type="submit"
                      className="h-9 w-full cursor-pointer bg-[#333333] text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-black"
                    >
                      Update
                    </button>
                  </form>
                )}
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-5">
                <span className="text-[16px] font-semibold text-black">
                  Total
                </span>
                <span className="text-[20px] font-semibold text-black">
                  {formatMoney(total)}
                </span>
              </div>

              <Link
                href={`/checkout?shipping=${shippingMethod}`}
                className="block w-full bg-black py-3.5 text-center text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
