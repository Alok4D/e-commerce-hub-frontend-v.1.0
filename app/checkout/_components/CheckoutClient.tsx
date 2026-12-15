"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Info,
  CheckCircle2,
  ShieldCheck,
  Mail,
  X,
  ShoppingBag,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";
import { useGetMeQuery, useLoginMutation } from "@/lib/feature/auth/authApi";
import {
  computeShippingCost,
  formatMoney,
  FREE_SHIPPING_THRESHOLD,
  getCartItemKey,
  setAppliedCoupon,
} from "@/lib/feature/commerce/cartSlice";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import {
  useCreateAddressMutation,
  useCreateOrderMutation,
  useCreateStripeSessionMutation,
  useGetMyAddressesQuery,
  useGetMyCartQuery,
  useSendCheckoutOtpMutation,
  useValidateCouponMutation,
  useVerifyCheckoutOtpMutation,
} from "@/lib/feature/commerce/commerceApi";
import { CheckoutSkeleton } from "@/components/skeletons/CommerceSkeletons";

const PAYMENT_OPTIONS = [
  {
    id: "stripe",
    label: "Stripe (Credit / Debit Card)",
    description:
      "Pay securely via Stripe Hosted Checkout using Visa, Mastercard, or American Express. Instant confirmation without waiting for an OTP.",
  },
  {
    id: "cod",
    label: "Cash on delivery",
    description:
      "Pay with cash upon delivery. Available across all eligible delivery locations after a quick 6-digit email OTP verification.",
  },
] as const;

const FIELD_INPUT_CLASS =
  "h-[46px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black";

function splitName(fullName?: string): { first: string; last: string } {
  const parts = (fullName || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts[0], last: parts.slice(1).join(" ") };
}

function getErrMessage(err: unknown, fallback: string): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "data" in err &&
    typeof (err as { data?: { message?: string } }).data?.message === "string"
  ) {
    return (err as { data: { message: string } }).data.message;
  }
  return fallback;
}

export default function CheckoutClient() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { isAuthenticated, user, isHydrated: authHydrated } = useAppSelector(
    (s) => s.auth
  );
  const {
    items,
    appliedCoupon,
    isHydrated: cartHydrated,
    clearCart,
  } = useCartActions();

  const [loginMutation, { isLoading: isLoggingIn }] = useLoginMutation();
  const { data: meRes } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const { data: apiCartRes, isLoading: loadingCart } = useGetMyCartQuery(
    undefined,
    { skip: !isAuthenticated }
  );
  const { data: addressesRes } = useGetMyAddressesQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [validateCouponApi, { isLoading: isValidatingCoupon }] =
    useValidateCouponMutation();
  const [sendCheckoutOtpApi, { isLoading: isSendingOtp }] =
    useSendCheckoutOtpMutation();
  const [verifyCheckoutOtpApi, { isLoading: isVerifyingOtp }] =
    useVerifyCheckoutOtpMutation();
  const [createOrderApi, { isLoading: isPlacingOrder }] =
    useCreateOrderMutation();
  const [createStripeSessionApi, { isLoading: isCreatingStripe }] =
    useCreateStripeSessionMutation();
  const [createAddressApi] = useCreateAddressMutation();

  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [showCoupon, setShowCoupon] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const initialShippingParam = searchParams.get("shipping");
  const [shippingMethod, setShippingMethod] = useState<
    "free" | "flat" | "pickup"
  >(
    initialShippingParam === "pickup"
      ? "pickup"
      : initialShippingParam === "flat"
        ? "flat"
        : "free"
  );
  const [shipDifferent, setShipDifferent] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "stripe">("stripe");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderNumber, setPlacedOrderNumber] = useState<string | null>(
    null
  );
  const [placedTotal, setPlacedTotal] = useState(0);
  const [placedEmail, setPlacedEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("default");
  const [saveNewAddress, setSaveNewAddress] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    country: "Bangladesh",
    street1: "",
    street2: "",
    city: "",
    state: "",
    postcode: "",
    phone: "",
    email: "",
    notes: "",
  });

  const [altShipping, setAltShipping] = useState({
    firstName: "",
    lastName: "",
    street1: "",
    city: "",
    state: "",
    postcode: "",
    phone: "",
  });

  // Prefill billing fields from logged-in user profile and default saved address
  useEffect(() => {
    if (!isAuthenticated) return;
    const activeUser = meRes?.data || user;
    const defaultAddress =
      addressesRes?.data?.find((a) => a.isDefault) || addressesRes?.data?.[0];

    setForm((prev) => {
      const nameSource = defaultAddress?.fullName || activeUser?.name || "";
      const { first, last } = splitName(nameSource);
      return {
        ...prev,
        firstName: prev.firstName || first,
        lastName: prev.lastName || last,
        email: prev.email || activeUser?.email || "",
        phone: prev.phone || defaultAddress?.phone || activeUser?.phone || "",
        street1: prev.street1 || defaultAddress?.streetAddress || "",
        city:
          prev.city ||
          defaultAddress?.upazila ||
          defaultAddress?.district ||
          "",
        state: prev.state || defaultAddress?.division || "",
      };
    });
    if (defaultAddress?._id && selectedAddressId === "default") {
      setSelectedAddressId(defaultAddress._id);
    }
  }, [isAuthenticated, meRes, user, addressesRes, selectedAddressId]);

  useEffect(() => {
    if (!otpModalOpen || otpCooldown <= 0) return;
    const timer = setInterval(() => {
      setOtpCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpModalOpen, otpCooldown]);

  const applySavedAddress = (addressId: string) => {
    setSelectedAddressId(addressId);
    if (addressId === "new") {
      setForm((prev) => ({
        ...prev,
        street1: "",
        street2: "",
        city: "",
        state: "",
      }));
      return;
    }
    const chosen = addressesRes?.data?.find((a) => a._id === addressId);
    if (!chosen) return;
    const { first, last } = splitName(chosen.fullName);
    setForm((prev) => ({
      ...prev,
      firstName: first || prev.firstName,
      lastName: last || prev.lastName,
      phone: chosen.phone || prev.phone,
      street1: chosen.streetAddress || "",
      street2: "",
      city: chosen.upazila || chosen.district || "",
      state: chosen.division || "",
    }));
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Enforce $75+ Free Shipping rule automatically unless Local Pickup is selected
  useEffect(() => {
    if (shippingMethod === "pickup") return;
    if (subtotal >= FREE_SHIPPING_THRESHOLD && shippingMethod !== "free") {
      setShippingMethod("free");
    } else if (subtotal < FREE_SHIPPING_THRESHOLD && shippingMethod === "free") {
      setShippingMethod("flat");
    }
  }, [subtotal, shippingMethod]);

  const couponDiscountAmount = appliedCoupon
    ? appliedCoupon.discountType === "percentage"
      ? (subtotal * appliedCoupon.discountValue) / 100
      : Math.min(subtotal, appliedCoupon.discountValue)
    : 0;
  const shippingCost = computeShippingCost(subtotal, shippingMethod);
  const total = Math.max(0, subtotal - couponDiscountAmount + shippingCost);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const handleInlineLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("Please enter your email and password.");
      return;
    }
    try {
      const res = await loginMutation({
        email: loginEmail.trim(),
        password: loginPassword,
      }).unwrap();
      if (res.success && res.data?.accessToken && res.data?.user) {
        dispatch(
          setUser({ user: res.data.user, token: res.data.accessToken })
        );
        setShowLogin(false);
        setLoginPassword("");
      }
    } catch (err) {
      setLoginError(getErrMessage(err, "Invalid email or password."));
    }
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponMsg("Please enter a coupon code.");
      return;
    }

    try {
      const res = await validateCouponApi({ code, subtotal }).unwrap();
      if (res.success && res.data) {
        dispatch(
          setAppliedCoupon({
            code: res.data.code,
            discountType: res.data.discountType,
            discountValue: res.data.discountValue,
          })
        );
        setCouponMsg(
          res.message ||
            `Coupon "${res.data.code}" applied (-${formatMoney(res.data.discountAmount)}).`
        );
      }
    } catch (err) {
      setCouponMsg(
        getErrMessage(err, `Coupon "${code}" is invalid or expired.`)
      );
    }
  };

  const triggerOtpChallenge = async () => {
    setOtpError("");
    setOtpInput("");
    try {
      await sendCheckoutOtpApi({
        email: form.email.trim(),
        customerName: `${form.firstName} ${form.lastName}`.trim(),
      }).unwrap();
      setOtpCooldown(30);
      setOtpModalOpen(true);
    } catch (err) {
      setFormError(
        getErrMessage(
          err,
          "Could not send OTP to your email address. Please verify the email and try again."
        )
      );
    }
  };

  const buildOrderPayload = () => {
    const recipientName = shipDifferent
      ? `${altShipping.firstName || form.firstName} ${altShipping.lastName || form.lastName}`.trim()
      : `${form.firstName} ${form.lastName}`.trim();

    const shippingLabel =
      shippingMethod === "pickup"
        ? "Store Pickup"
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? "Free Shipping"
          : "Standard Delivery ($15)";

    const streetAddress = shipDifferent
      ? altShipping.street1.trim()
      : [form.street1.trim(), form.street2.trim()].filter(Boolean).join(", ");
    const cityVal = shipDifferent ? altShipping.city.trim() : form.city.trim();
    const stateVal = shipDifferent
      ? altShipping.state.trim() || form.state.trim()
      : form.state.trim();
    const postcodeVal = shipDifferent
      ? altShipping.postcode.trim() || form.postcode.trim()
      : form.postcode.trim();

    return {
      customerName: recipientName,
      customerEmail: form.email.trim(),
      customerPhone:
        (shipDifferent && altShipping.phone.trim()) || form.phone.trim(),
      shippingAddress: {
        country: form.country,
        division: stateVal,
        district: cityVal,
        upazila: cityVal,
        streetAddress,
        postcode: postcodeVal,
      },
      shippingMethod: shippingLabel,
      couponCode: appliedCoupon?.code || undefined,
      orderNotes: form.notes.trim(),
      items: items.map((item) => ({
        productId: item.backendProductId,
        qty: item.quantity,
        selectedColor: item.selectedColor,
        selectedStorage: item.selectedStorage,
      })),
    };
  };

  const persistCheckoutAddressIfRequested = async () => {
    if (
      isAuthenticated &&
      saveNewAddress &&
      ((addressesRes?.data?.length ?? 0) === 0 || selectedAddressId === "new")
    ) {
      await createAddressApi({
        label: "Checkout",
        fullName: `${form.firstName} ${form.lastName}`.trim(),
        phone: form.phone.trim(),
        division: form.state.trim(),
        district: form.city.trim(),
        upazila: form.city.trim(),
        streetAddress: [form.street1.trim(), form.street2.trim()]
          .filter(Boolean)
          .join(", "),
        isDefault: (addressesRes?.data?.length ?? 0) === 0,
      })
        .unwrap()
        .catch(() => null);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.street1.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.postcode.trim() ||
      !form.phone.trim() ||
      !form.email.trim()
    ) {
      setFormError("Please fill in all required billing fields marked with *.");
      return;
    }
    if (
      shipDifferent &&
      (!altShipping.street1.trim() || !altShipping.city.trim())
    ) {
      setFormError(
        "Please fill in the alternate shipping street address and city."
      );
      return;
    }
    if (!agreeTerms) {
      setFormError(
        "Please accept the website terms and conditions to place your order."
      );
      return;
    }
    if (items.some((it) => !it.backendProductId)) {
      setFormError(
        "One or more items in your cart could not be verified with the catalog. Please re-add from the Shop page."
      );
      return;
    }
    setFormError(null);

    if (paymentMethod === "stripe") {
      try {
        await persistCheckoutAddressIfRequested();
        const res = await createStripeSessionApi(buildOrderPayload()).unwrap();
        if (res.success && res.data?.checkoutUrl) {
          window.location.assign(res.data.checkoutUrl);
          return;
        }
        setFormError("Could not initialize Stripe checkout session.");
      } catch (err) {
        setFormError(
          getErrMessage(
            err,
            "Unable to start Stripe Checkout right now. Please try again."
          )
        );
      }
      return;
    }

    await triggerOtpChallenge();
  };

  const handleVerifyOtpAndComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedOtp = otpInput.trim();
    if (cleanedOtp.length < 6) {
      setOtpError("Please enter the 6-digit verification code sent to your email.");
      return;
    }

    try {
      const verifyRes = await verifyCheckoutOtpApi({
        email: form.email.trim(),
        otp: cleanedOtp,
      }).unwrap();

      if (!verifyRes.success || !verifyRes.data?.otpVerificationToken) {
        setOtpError("Verification failed. Please check the 6-digit code.");
        return;
      }

      const orderRes = await createOrderApi({
        ...buildOrderPayload(),
        paymentMethod: "Cash on delivery",
        otpVerificationToken: verifyRes.data.otpVerificationToken,
      }).unwrap();

      await persistCheckoutAddressIfRequested();

      setPlacedTotal(orderRes.data?.totalAmount ?? total);
      setPlacedOrderNumber(orderRes.data?.orderNumber || null);
      setPlacedEmail(form.email.trim());
      setOtpVerified(true);
      setOtpModalOpen(false);
      setOrderPlaced(true);
      await clearCart();
    } catch (err) {
      setOtpError(
        getErrMessage(err, "Invalid or expired OTP code. Please try again.")
      );
    }
  };

  if (orderPlaced) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px] border border-[#ebebeb] bg-[#fafafa] px-8 py-14 text-center">
          <CheckCircle2
            className="mx-auto mb-4 h-12 w-12 text-[#16a34a]"
            strokeWidth={1.6}
          />
          {otpVerified && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>OTP Verified Authentic Order</span>
            </div>
          )}
          <h1 className="text-[24px] font-medium text-black">
            Thank you. Your order has been received.
          </h1>
          {placedOrderNumber && (
            <p className="mt-1 text-[13px] font-semibold text-[#F03333]">
              Order Number: #{placedOrderNumber}
            </p>
          )}
          <p className="mt-2 text-[13px] text-[#636363]">
            Order confirmation has been sent to{" "}
            <strong className="font-medium text-black">
              {placedEmail || form.email}
            </strong>
            .
          </p>
          <div className="mt-6 inline-flex flex-wrap justify-center gap-6 border border-[#ebebeb] bg-white px-6 py-4 text-left text-[13px]">
            <div>
              <span className="block text-[11px] uppercase text-[#999999]">
                Order Total
              </span>
              <strong className="font-semibold text-black">
                {formatMoney(placedTotal)}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase text-[#999999]">
                Payment Method
              </span>
              <strong className="font-semibold text-black">
                Cash on delivery
              </strong>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {placedOrderNumber && (
              <Link
                href={`/track-order?orderId=${encodeURIComponent(placedOrderNumber)}&email=${encodeURIComponent(placedEmail || form.email)}`}
                className="inline-block bg-[#F03333] px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-black"
              >
                Track This Order
              </Link>
            )}
            <Link
              href="/shop"
              className="inline-block bg-black px-8 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (
    !cartHydrated ||
    !authHydrated ||
    (isAuthenticated && loadingCart && !apiCartRes && items.length === 0)
  ) {
    return <CheckoutSkeleton />;
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
        <h1 className="mb-6 text-[26px] font-medium text-black">Checkout</h1>
        <div className="border border-[#ebebeb] bg-[#fafafa] px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#ebebeb] bg-white text-[#999999]">
            <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
          </div>
          <p className="text-[16px] font-medium text-black">
            Your cart is currently empty.
          </p>
          <p className="mt-1.5 text-[13px] text-[#666666]">
            Add products to your cart before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-black px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
          >
            Return to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <h1 className="mb-7 text-[26px] font-medium text-black">Checkout</h1>

      {/* Top Returning Customer & Coupon Accordions */}
      <div className="mb-9 space-y-3">
        {!isAuthenticated && (
          <div>
            <div className="flex items-center gap-2.5 border border-[#ebebeb] border-l-2 border-l-[#F03333] bg-[#fafafa] px-5 py-3.5 text-[13px] text-[#636363]">
              <Info className="h-4 w-4 shrink-0 text-[#F03333]" />
              <span>
                Returning customer?{" "}
                <button
                  type="button"
                  onClick={() => setShowLogin((prev) => !prev)}
                  className="cursor-pointer font-medium text-black underline underline-offset-2 transition-colors hover:text-[#F03333]"
                >
                  Click here to login
                </button>
              </span>
            </div>

            {showLogin && (
              <form
                onSubmit={handleInlineLogin}
                className="mt-2 border border-[#ebebeb] bg-white p-5"
              >
                <p className="mb-4 text-[12.5px] text-[#636363]">
                  Sign in to pre-fill your billing details and save this order to
                  your account.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Email <span className="text-[#F03333]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Enter your email"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Password <span className="text-[#F03333]">*</span>
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                </div>
                {loginError && (
                  <p className="mt-3 text-[12px] font-medium text-[#F03333]">
                    {loginError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="mt-4 cursor-pointer bg-black px-6 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
                >
                  {isLoggingIn ? "Signing in..." : "Login"}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Have a Coupon */}
        <div>
          <div className="flex items-center gap-2.5 border border-[#ebebeb] border-l-2 border-l-[#F03333] bg-[#fafafa] px-5 py-3.5 text-[13px] text-[#636363]">
            <Info className="h-4 w-4 shrink-0 text-[#F03333]" />
            <span>
              Have a coupon?{" "}
              <button
                type="button"
                onClick={() => setShowCoupon((prev) => !prev)}
                className="cursor-pointer font-medium text-black underline underline-offset-2 transition-colors hover:text-[#F03333]"
              >
                Click here to enter your code
              </button>
            </span>
          </div>

          {showCoupon && (
            <form
              onSubmit={handleApplyCoupon}
              className="mt-2 border border-[#ebebeb] bg-white p-5"
            >
              <p className="mb-3 text-[12.5px] text-[#636363]">
                Enter your coupon code below to apply an instant discount.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter coupon code"
                  className={`${FIELD_INPUT_CLASS} min-w-[200px] flex-1`}
                />
                <button
                  type="submit"
                  disabled={isValidatingCoupon}
                  className="h-[46px] cursor-pointer bg-black px-6 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
                >
                  {isValidatingCoupon ? "Checking..." : "Apply coupon"}
                </button>
              </div>
              {couponMsg && (
                <p className="mt-2.5 text-[12px] font-medium text-black">
                  {couponMsg}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Main Checkout Form */}
      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
      >
        {/* Left: Billing Details */}
        <div className="border border-[#ebebeb] bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="mb-6 border-b border-[#ebebeb] pb-3.5 text-[22px] font-medium text-black">
            Billing details
          </h2>

          {isAuthenticated && (addressesRes?.data?.length ?? 0) > 0 && (
            <div className="mb-6 border border-[#ebebeb] bg-[#fafafa] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Saved Shipping Addresses
                </span>
                <button
                  type="button"
                  onClick={() => applySavedAddress("new")}
                  className={`cursor-pointer text-[12px] font-medium underline underline-offset-2 ${
                    selectedAddressId === "new"
                      ? "text-[#F03333]"
                      : "text-[#636363] hover:text-black"
                  }`}
                >
                  + Enter new address
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {addressesRes?.data?.map((addr) => {
                  const active = selectedAddressId === addr._id;
                  return (
                    <button
                      key={addr._id}
                      type="button"
                      onClick={() => applySavedAddress(addr._id)}
                      className={`cursor-pointer border p-3 text-left text-[12px] transition-colors ${
                        active
                          ? "border-black bg-white"
                          : "border-[#e4e4e4] bg-white/70 hover:border-[#999999]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-semibold text-black">
                        <span>{addr.label || "Address"}</span>
                        {addr.isDefault && (
                          <span className="bg-black px-1.5 py-0.5 text-[9.5px] uppercase text-white">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-1 text-[#333333]">
                        {addr.fullName} ({addr.phone})
                      </p>
                      <p className="line-clamp-1 text-[#636363]">
                        {addr.streetAddress}, {addr.upazila}, {addr.division}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  First name <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) =>
                    setForm({ ...form, firstName: e.target.value })
                  }
                  placeholder="Enter first name"
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Last name <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) =>
                    setForm({ ...form, lastName: e.target.value })
                  }
                  placeholder="Enter last name"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Company name (optional)
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  placeholder="Company or store name"
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Country / Region <span className="text-[#F03333]">*</span>
                </label>
                <select
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  className={FIELD_INPUT_CLASS}
                >
                  <option>Bangladesh</option>
                  <option>United States (US)</option>
                  <option>United Kingdom (UK)</option>
                  <option>Canada</option>
                  <option>Australia</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[13px] font-medium text-black">
                Street address <span className="text-[#F03333]">*</span>
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={form.street1}
                  onChange={(e) =>
                    setForm({ ...form, street1: e.target.value })
                  }
                  placeholder="House number and street name"
                  className={FIELD_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={form.street2}
                  onChange={(e) =>
                    setForm({ ...form, street2: e.target.value })
                  }
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Town / City <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. Dhaka"
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Division / State <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="e.g. Dhaka"
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Postcode / ZIP <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.postcode}
                  onChange={(e) =>
                    setForm({ ...form, postcode: e.target.value })
                  }
                  placeholder="e.g. 1205"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Phone <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. +880 17..."
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-black">
                  Email address <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
            </div>

            {isAuthenticated &&
              ((addressesRes?.data?.length ?? 0) === 0 ||
                selectedAddressId === "new") && (
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] font-medium text-black">
                  <input
                    type="checkbox"
                    checked={saveNewAddress}
                    onChange={(e) => setSaveNewAddress(e.target.checked)}
                    className="h-4 w-4 accent-black"
                  />
                  <span>Save this shipping address to my account</span>
                </label>
              )}

            {/* Ship to a different address */}
            <div className="border-t border-[#ebebeb] pt-5">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14.5px] font-medium text-black">
                <input
                  type="checkbox"
                  checked={shipDifferent}
                  onChange={(e) => setShipDifferent(e.target.checked)}
                  className="h-4 w-4 accent-black"
                />
                <span>Ship to a different address?</span>
              </label>

              {shipDifferent && (
                <div className="mt-4 grid grid-cols-1 gap-4 border border-[#ebebeb] bg-[#fafafa] p-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Recipient First name
                    </label>
                    <input
                      type="text"
                      value={altShipping.firstName}
                      onChange={(e) =>
                        setAltShipping({
                          ...altShipping,
                          firstName: e.target.value,
                        })
                      }
                      placeholder="First name"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Recipient Last name
                    </label>
                    <input
                      type="text"
                      value={altShipping.lastName}
                      onChange={(e) =>
                        setAltShipping({
                          ...altShipping,
                          lastName: e.target.value,
                        })
                      }
                      placeholder="Last name"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Recipient Street address{" "}
                      <span className="text-[#F03333]">*</span>
                    </label>
                    <input
                      type="text"
                      value={altShipping.street1}
                      onChange={(e) =>
                        setAltShipping({
                          ...altShipping,
                          street1: e.target.value,
                        })
                      }
                      placeholder="House number and street name"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Town / City <span className="text-[#F03333]">*</span>
                    </label>
                    <input
                      type="text"
                      value={altShipping.city}
                      onChange={(e) =>
                        setAltShipping({ ...altShipping, city: e.target.value })
                      }
                      placeholder="e.g. Chattogram"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-[13px] font-medium text-black">
                      Recipient Phone
                    </label>
                    <input
                      type="tel"
                      value={altShipping.phone}
                      onChange={(e) =>
                        setAltShipping({
                          ...altShipping,
                          phone: e.target.value,
                        })
                      }
                      placeholder="Phone number"
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="mb-2 block text-[13px] font-medium text-black">
                Order notes (optional)
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Notes about your order, e.g. special notes for delivery."
                className="w-full border border-[#e4e4e4] bg-white p-4 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
            </div>
          </div>
        </div>

        {/* Right: Your Order Summary */}
        <div className="lg:col-span-5">
          <div className="border-2 border-[#ebebeb] bg-[#f9f9f9] p-6 sm:p-8">
            <h2 className="mb-5 text-[22px] font-medium text-black">
              Your order
            </h2>

            {/* Products Table */}
            <div className="border-b border-[#ebebeb]">
              <div className="flex items-center justify-between border-b border-[#ebebeb] pb-3 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
                <span>Product</span>
                <span>Subtotal</span>
              </div>

              <div className="divide-y divide-[#ebebeb]">
                {items.map((item) => {
                  const rowTotal = item.price * item.quantity;
                  return (
                    <div
                      key={getCartItemKey(item)}
                      className="flex items-center justify-between gap-4 py-3.5 text-[13px]"
                    >
                      <span className="text-[#333333]">
                        {item.title}{" "}
                        <strong className="font-semibold text-black">
                          × {item.quantity}
                        </strong>
                      </span>
                      <span className="shrink-0 font-medium text-black">
                        {formatMoney(rowTotal)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between border-b border-[#ebebeb] py-4">
              <span className="text-[14px] font-medium text-black">
                Subtotal
              </span>
              <span className="text-[14px] font-medium text-black">
                {formatMoney(subtotal)}
              </span>
            </div>

            {appliedCoupon && (
              <div className="flex items-center justify-between border-b border-[#ebebeb] py-3.5 text-[13px]">
                <span className="text-[#16a34a]">
                  Coupon ({appliedCoupon.code})
                </span>
                <span className="font-medium text-[#16a34a]">
                  -{formatMoney(couponDiscountAmount)}
                </span>
              </div>
            )}

            {/* Shipping */}
            <div className="flex items-start justify-between gap-4 border-b border-[#ebebeb] py-4">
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
                    name="checkoutShipping"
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
                    name="checkoutShipping"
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
                    name="checkoutShipping"
                    checked={shippingMethod === "pickup"}
                    onChange={() => setShippingMethod("pickup")}
                    className="accent-black"
                  />
                </label>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between border-b border-[#ebebeb] py-5">
              <span className="text-[16px] font-semibold text-black">
                Total
              </span>
              <span className="text-[22px] font-semibold text-black">
                {formatMoney(total)}
              </span>
            </div>

            {/* Payment Method (Stripe & Cash on Delivery) */}
            <div className="mt-5 space-y-3 border-b border-[#ebebeb] pb-5">
              {PAYMENT_OPTIONS.map((option) => {
                const selected = paymentMethod === option.id;
                return (
                  <div key={option.id}>
                    <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] font-medium text-black">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={selected}
                        onChange={() => setPaymentMethod(option.id)}
                        className="h-3.5 w-3.5 accent-black"
                      />
                      <span>{option.label}</span>
                      {option.id === "stripe" && (
                        <span className="rounded bg-black px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          Test Card
                        </span>
                      )}
                    </label>
                    {selected && (
                      <div className="mt-2.5 border border-[#ebebeb] bg-white p-3.5 text-[12px] leading-[1.6] text-[#666666]">
                        {option.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[12px] leading-[1.6] text-[#666666]">
              Your personal data will be used to process your order, support
              your experience throughout this website, and for other purposes
              described in our{" "}
              <Link
                href="/terms"
                className="font-medium text-black underline hover:text-[#F03333]"
              >
                privacy policy
              </Link>
              .
            </p>

            {/* Terms & Conditions */}
            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[12.5px] text-[#333333]">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-black"
              />
              <span>
                I have read and agree to the website{" "}
                <Link
                  href="/terms"
                  className="font-medium text-black underline hover:text-[#F03333]"
                >
                  terms and conditions
                </Link>{" "}
                <span className="text-[#F03333]">*</span>
              </span>
            </label>

            {formError && (
              <p className="mt-3 text-[12.5px] font-medium text-[#F03333]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSendingOtp || isCreatingStripe}
              className="mt-6 h-[50px] w-full cursor-pointer bg-black text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {paymentMethod === "stripe"
                ? isCreatingStripe
                  ? "Redirecting to Stripe..."
                  : "Pay with Stripe"
                : isSendingOtp
                  ? "Sending OTP..."
                  : "Verify OTP & Place Order"}
            </button>
          </div>
        </div>
      </form>

      {/* Order Authenticity Email OTP Verification Modal */}
      {otpModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Order Authenticity OTP Verification"
        >
          <div className="w-full max-w-[440px] border border-[#ebebeb] bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-[#ebebeb] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-[#F03333]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-black">
                    Verify Order Authenticity
                  </h3>
                  <p className="text-[11.5px] text-[#666666]">
                    6-Digit OTP Security Check
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOtpModalOpen(false)}
                aria-label="Close OTP dialog"
                className="cursor-pointer text-[#888888] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyOtpAndComplete} className="mt-5">
              <div className="flex items-start gap-2.5 border border-[#ebebeb] bg-[#fafafa] p-3.5 text-[12.5px] leading-[1.6] text-[#555555]">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F03333]" />
                <div>
                  We&apos;ve sent a 6-digit verification code to{" "}
                  <strong className="text-black">
                    {form.email || "your email"}
                  </strong>
                  . Please enter it below to confirm your order.
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block text-[12.5px] font-medium text-black">
                  Enter 6-Digit OTP Code{" "}
                  <span className="text-[#F03333]">*</span>
                </label>
                <input
                  type="text"
                  maxLength={6}
                  autoFocus
                  value={otpInput}
                  onChange={(e) => {
                    setOtpInput(e.target.value.replace(/\D/g, ""));
                    setOtpError("");
                  }}
                  placeholder="Enter 6-digit OTP"
                  className="h-[44px] w-full border border-[#dcdcdc] px-3.5 text-center text-[18px] font-semibold tracking-[0.25em] text-black outline-none focus:border-black"
                />
                {otpError && (
                  <p className="mt-2 text-[12px] font-medium text-[#F03333]">
                    {otpError}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={isSendingOtp || otpCooldown > 0}
                  onClick={() => void triggerOtpChallenge()}
                  className="cursor-pointer text-[12px] font-medium text-[#636363] underline hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSendingOtp
                    ? "Sending..."
                    : otpCooldown > 0
                      ? `Resend Code (${otpCooldown}s)`
                      : "Resend Code"}
                </button>
                <button
                  type="submit"
                  disabled={isVerifyingOtp || isPlacingOrder}
                  className="cursor-pointer bg-black px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
                >
                  {isVerifyingOtp || isPlacingOrder
                    ? "Verifying..."
                    : "Confirm & Place Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
