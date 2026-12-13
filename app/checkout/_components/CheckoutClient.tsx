"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { cartItems } from "@/app/(home)/_components/header/headerData";
import { useGetProductsQuery } from "@/lib/feature/catalog/catalogApi";
import {
  useValidateCouponMutation,
  useSendCheckoutOtpMutation,
  useVerifyCheckoutOtpMutation,
  useCreateOrderMutation,
} from "@/lib/feature/commerce/commerceApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import CheckoutOtpModal from "./CheckoutOtpModal";

function parsePrice(price: string): number {
  const num = parseFloat(price.replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

function formatMoney(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const PAYMENT_OPTIONS = [
  {
    id: "bacs",
    label: "Direct bank transfer",
    description:
      "Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.",
  },
  {
    id: "cheque",
    label: "Check payments",
    description:
      "Please send a check to Store Name, Store Street, Store Town, Store State / County, Store Postcode.",
  },
  {
    id: "cod",
    label: "Cash on delivery",
    description: "Pay with cash upon delivery.",
  },
  {
    id: "paypal",
    label: "PayPal",
    description:
      "Pay via PayPal; you can pay with your credit card if you don't have a PayPal account.",
    hasPaypalLogo: true,
  },
] as const;

function PayPalLogo() {
  return (
    <svg
      width="84"
      height="21"
      viewBox="0 0 100 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PayPal acceptance mark"
      className="mx-[10px] inline-block h-[20px] w-[84px] shrink-0 align-middle"
    >
      {/* Back P */}
      <path
        d="M9.6 3.5H16.3C19.8 3.5 21.8 5.2 21.2 8.7C20.5 12.8 17.8 14.8 14.1 14.8H11.5L10.3 21.5H6.2L9.6 3.5Z"
        fill="#003087"
      />
      {/* Front overlapping P */}
      <path
        d="M12.9 7.2H18.4C21.3 7.2 23 8.6 22.5 11.6C21.9 15 19.6 16.7 16.6 16.7H14.5L13.5 22.2H10.1L12.9 7.2Z"
        fill="#009CDE"
        fillOpacity="0.9"
      />
      {/* PayPal Wordmark */}
      <text
        x="29"
        y="19"
        fontFamily="Poppins, Arial, sans-serif"
        fontWeight="700"
        fontStyle="italic"
        fontSize="16"
        letterSpacing="-0.4"
      >
        <tspan fill="#003087">Pay</tspan>
        <tspan fill="#009CDE">Pal</tspan>
      </text>
    </svg>
  );
}

type PaymentId = (typeof PAYMENT_OPTIONS)[number]["id"];

export default function CheckoutClient() {
  const [validateCouponApi] = useValidateCouponMutation();
  const [sendCheckoutOtpApi] = useSendCheckoutOtpMutation();
  const [verifyCheckoutOtpApi] = useVerifyCheckoutOtpMutation();
  const [createOrderApi] = useCreateOrderMutation();
  const { data: liveProductsRes } = useGetProductsQuery({ limit: 20 });

  const [showLogin, setShowLogin] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscountAmount, setCouponDiscountAmount] = useState<number | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const [shipDifferent, setShipDifferent] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<
    "free" | "flat" | "pickup"
  >("free");
  const [paymentMethod, setPaymentMethod] = useState<PaymentId>("cod");
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [isLiveOtp, setIsLiveOtp] = useState(false);
  const [demoOtp, setDemoOtp] = useState("482910");
  const [otpVerified, setOtpVerified] = useState(false);
  const [placedOrderNumber, setPlacedOrderNumber] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    country: "United States (US)",
    street1: "",
    street2: "",
    city: "",
    state: "California",
    postcode: "",
    phone: "",
    email: "",
    orderNotes: "",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.qty,
    0,
  );
  const discount =
    couponDiscountAmount !== null
      ? couponDiscountAmount
      : appliedCoupon
        ? subtotal * 0.1
        : 0;
  const shippingCost = shippingMethod === "flat" ? 15 : 0;
  const total = Math.max(0, subtotal - discount + shippingCost);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    try {
      const res = await validateCouponApi({ code, subtotal }).unwrap();
      if (res.success && res.data) {
        setAppliedCoupon(res.data.code);
        setCouponDiscountAmount(res.data.discountAmount);
        setCouponMsg(res.message || `Coupon "${res.data.code}" applied!`);
        return;
      }
    } catch {
      // Fallback to static preview codes if backend unreachable
    }

    if (code === "DIGIC10" || code === "SAVE10") {
      setAppliedCoupon(code);
      setCouponDiscountAmount(subtotal * 0.1);
      setCouponMsg(`Coupon "${code}" applied (10% off).`);
    } else {
      setCouponMsg(`Coupon "${code || "..."}" is invalid. Try DIGIC10.`);
    }
  };

  const generateDemoOtp = () =>
    String(Math.floor(100000 + Math.random() * 900000));

  const triggerOtpChallenge = async () => {
    try {
      await sendCheckoutOtpApi({
        email: form.email.trim(),
        customerName: `${form.firstName} ${form.lastName}`.trim(),
      }).unwrap();
      setIsLiveOtp(true);
    } catch {
      setIsLiveOtp(false);
      setDemoOtp(generateDemoOtp());
    }
    setOtpModalOpen(true);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.street1.trim() ||
      !form.city.trim() ||
      !form.postcode.trim() ||
      !form.phone.trim() ||
      !form.email.trim()
    ) {
      setFormError("Please fill in all required billing fields marked with *.");
      return;
    }
    setFormError(null);
    await triggerOtpChallenge();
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
            <strong className="font-medium text-black">{form.email}</strong>.
          </p>
          <div className="mt-6 inline-flex flex-wrap justify-center gap-6 border border-[#ebebeb] bg-white px-6 py-4 text-left text-[13px]">
            <div>
              <span className="block text-[11px] uppercase text-[#999999]">
                Order Total
              </span>
              <strong className="font-semibold text-black">
                {formatMoney(total)}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase text-[#999999]">
                Payment Method
              </span>
              <strong className="font-semibold text-black">
                {
                  PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod)
                    ?.label
                }
              </strong>
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-block bg-black px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      {/* Top Notices: Returning Customer & Coupon (Optimized 2-Column Layout) */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:items-start">
        {/* Returning Customer */}
        <div>
          <div className="flex items-center gap-2.5 border border-[#ebebeb] border-l-2 border-l-black bg-[#fafafa] px-5 py-3.5 text-[13px] text-[#636363]">
            <Info className="h-4 w-4 shrink-0 text-black" />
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
            <div className="mt-2 border border-[#ebebeb] bg-white p-5">
              <p className="mb-4 text-[12.5px] leading-[1.6] text-[#636363]">
                If you have shopped with us before, please enter your details
                below.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[12.5px] font-medium text-black">
                    Username or email <span className="text-[#F03333]">*</span>
                  </label>
                  <input
                    type="text"
                    className="h-[38px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[12.5px] font-medium text-black">
                    Password <span className="text-[#F03333]">*</span>
                  </label>
                  <input
                    type="password"
                    className="h-[38px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="mt-4 cursor-pointer bg-black px-6 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
              >
                Login
              </button>
            </div>
          )}
        </div>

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
                Enter your coupon code below (try{" "}
                <strong className="text-black">DIGIC10</strong>).
              </p>
              <div className="flex flex-wrap items-end gap-3">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code"
                  className="h-[38px] min-w-[180px] flex-1 border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
                />
                <button
                  type="submit"
                  className="h-[38px] cursor-pointer bg-black px-5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
                >
                  Apply coupon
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
        <div className="lg:col-span-7">
          <h2 className="mb-7 border-b border-[#ebebeb] pb-3 text-[22px] font-medium text-black">
            Billing details
          </h2>

          <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            <div className="mb-[30px]">
              <label className="mb-[10px] block text-[13px] font-medium text-black">
                First name <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
                className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
              />
            </div>

            <div className="mb-[30px]">
              <label className="mb-[10px] block text-[13px] font-medium text-black">
                Last name <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
              />
            </div>
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Company name (optional)
            </label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
            />
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Country / Region <span className="text-[#F03333]">*</span>
            </label>
            <select
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
            >
              <option>United States (US)</option>
              <option>United Kingdom (UK)</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Bangladesh</option>
            </select>
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Street address <span className="text-[#F03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.street1}
              onChange={(e) => setForm({ ...form, street1: e.target.value })}
              placeholder="House number and street name"
              className="mb-3 h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
            <input
              type="text"
              value={form.street2}
              onChange={(e) => setForm({ ...form, street2: e.target.value })}
              placeholder="Apartment, suite, unit, etc. (optional)"
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Town / City <span className="text-[#F03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
            />
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              State / County <span className="text-[#F03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
            />
          </div>

          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Postcode / ZIP <span className="text-[#F03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.postcode}
              onChange={(e) => setForm({ ...form, postcode: e.target.value })}
              className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
            />
          </div>

          <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            <div className="mb-[30px]">
              <label className="mb-[10px] block text-[13px] font-medium text-black">
                Phone <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
              />
            </div>

            <div className="mb-[30px]">
              <label className="mb-[10px] block text-[13px] font-medium text-black">
                Email address <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors focus:border-black"
              />
            </div>
          </div>

          {/* Ship to a different address */}
          <div className="mb-[24px]">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-medium text-black">
              <input
                type="checkbox"
                checked={shipDifferent}
                onChange={(e) => setShipDifferent(e.target.checked)}
                className="h-4 w-4 accent-black"
              />
              <span>Ship to a different address?</span>
            </label>

            {shipDifferent && (
              <div className="mt-5 grid grid-cols-1 gap-x-6 border-l-2 border-[#ebebeb] pl-5 sm:grid-cols-2">
                <div className="mb-[24px]">
                  <label className="mb-[10px] block text-[13px] font-medium text-black">
                    Recipient First name
                  </label>
                  <input
                    type="text"
                    className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none focus:border-black"
                  />
                </div>
                <div className="mb-[24px]">
                  <label className="mb-[10px] block text-[13px] font-medium text-black">
                    Recipient Street address
                  </label>
                  <input
                    type="text"
                    className="h-[40px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none focus:border-black"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Order notes */}
          <div className="mb-[30px]">
            <label className="mb-[10px] block text-[13px] font-medium text-black">
              Order notes (optional)
            </label>
            <textarea
              rows={3}
              value={form.orderNotes}
              onChange={(e) => setForm({ ...form, orderNotes: e.target.value })}
              placeholder="Notes about your order, e.g. special notes for delivery."
              className="w-full resize-y border-b-2 border-[#e9e9e9] bg-transparent py-2 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>
        </div>

        {/* Right: Unified Order Review + Payment Methods + Place Order Card (exact Digic wrapper) */}
        <div className="lg:col-span-5">
          <div className="rounded-[4px] border border-black bg-white px-6 py-[30px] sm:px-[40px]">
            {/* PRODUCT Header */}
            <div className="pb-4 text-[15px] font-semibold uppercase tracking-[0.03em] text-black">
              Product
            </div>

            {/* Product Rows with Thumbnail + QTY */}
            <div className="divide-y divide-[#ebebeb] border-b border-[#ebebeb]">
              {cartItems.map((item) => {
                const lineTotal = parsePrice(item.price) * item.qty;
                return (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 py-4 text-[13px]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-[58px] w-[58px] shrink-0 border border-[#ebebeb] bg-white p-1">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] uppercase leading-[1.45] text-[#636363]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[12px] font-semibold uppercase text-black">
                          QTY : {item.qty}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[13px] font-medium text-[#636363]">
                      {formatMoney(lineTotal)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between border-b border-[#ebebeb] py-5 text-[13px]">
              <span className="font-medium text-black">Subtotal</span>
              <span className="font-medium text-[#636363]">
                {formatMoney(subtotal)}
              </span>
            </div>

            {appliedCoupon && (
              <div className="flex items-center justify-between border-b border-[#ebebeb] py-4 text-[13px]">
                <span className="text-[#16a34a]">Coupon ({appliedCoupon})</span>
                <span className="font-medium text-[#16a34a]">
                  -{formatMoney(discount)}
                </span>
              </div>
            )}

            {/* Shipping */}
            <div className="flex items-center justify-between gap-4 border-b border-[#ebebeb] py-6 text-[13px]">
              <span className="font-medium text-black">Shipping</span>
              <div className="space-y-2.5 text-right">
                {(
                  [
                    { id: "free", label: "Free shipping" },
                    { id: "flat", label: "Flat rate" },
                  ] as const
                ).map((opt) => {
                  const selected = shippingMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      onClick={() => setShippingMethod(opt.id)}
                      className="flex cursor-pointer items-center justify-end gap-2 text-[#636363]"
                    >
                      <span
                        className={`inline-block h-3 w-3 rounded-full border ${
                          selected
                            ? "border-black bg-black"
                            : "border-[#636363] bg-transparent"
                        }`}
                      />
                      <span className={selected ? "text-black" : ""}>
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between py-6">
              <span className="text-[14px] font-medium text-black">Total</span>
              <span className="text-[22px] font-bold text-black">
                {formatMoney(total)}
              </span>
            </div>

            {/* Payment Methods (exact Digic .payment_methods box with PayPal logo) */}
            <ul className="mb-[30px] list-none border border-[#d9d9d9] p-5">
              {PAYMENT_OPTIONS.map((opt, idx) => {
                const selected = paymentMethod === opt.id;
                return (
                  <li
                    key={opt.id}
                    className={idx === 0 ? "pt-0" : "pt-[17px]"}
                  >
                    <button
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className="mb-3 flex w-full cursor-pointer flex-wrap items-center gap-3 text-left text-[13px] font-normal text-black"
                    >
                      <span
                        className={`inline-block h-3 w-3 shrink-0 rounded-full border ${
                          selected
                            ? "border-black bg-black"
                            : "border-[#636363] bg-transparent"
                        }`}
                      />
                      <span>{opt.label}</span>
                      {"hasPaypalLogo" in opt && opt.hasPaypalLogo && (
                        <PayPalLogo />
                      )}
                    </button>

                    {selected && (
                      <div className="pb-[14px] text-[13px] leading-[1.55] text-[#636363]">
                        <p>{opt.description}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {formError && (
              <p className="mb-4 text-[12.5px] font-medium text-[#F03333]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[64px] w-full cursor-pointer items-center justify-center rounded-[3px] border-0 bg-black px-8 py-5 text-[14px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              Place order
            </button>
          </div>
        </div>
      </form>

      <CheckoutOtpModal
        open={otpModalOpen}
        email={form.email}
        phone={form.phone}
        isLiveOtp={isLiveOtp}
        demoOtp={demoOtp}
        onClose={() => setOtpModalOpen(false)}
        onResendOtp={async () => {
          await triggerOtpChallenge();
        }}
        onSubmitOtp={async (otpCode) => {
          if (isLiveOtp) {
            let otpToken = "";
            try {
              const verifyRes = await verifyCheckoutOtpApi({
                email: form.email.trim(),
                otp: otpCode,
              }).unwrap();
              otpToken = verifyRes.data?.otpVerificationToken || "";
            } catch (err) {
              throw new Error(getErrorMessage(err, "Invalid or expired OTP."));
            }

            const dbProds = liveProductsRes?.data || [];
            const orderItemsPayload = cartItems
              .map((ci, idx) => {
                const matched = dbProds[idx % Math.max(1, dbProds.length)];
                if (!matched) return null;
                return { productId: matched._id, qty: Math.max(matched.moq || 1, ci.qty) };
              })
              .filter(Boolean);

            if (orderItemsPayload.length > 0 && otpToken) {
              try {
                const created = await createOrderApi({
                  otpVerificationToken: otpToken,
                  customerName: `${form.firstName} ${form.lastName}`.trim(),
                  customerEmail: form.email.trim(),
                  customerPhone: form.phone.trim(),
                  shippingAddress: {
                    country: form.country,
                    division: form.state || "Dhaka",
                    district: form.city || "Dhaka",
                    upazila: form.city || "Central",
                    streetAddress: form.street1,
                    postcode: form.postcode,
                  },
                  shippingMethod:
                    shippingMethod === "flat"
                      ? "Flat rate ($15)"
                      : shippingMethod === "pickup"
                        ? "Local pickup"
                        : "Free shipping",
                  paymentMethod:
                    PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.label ||
                    "Cash on delivery",
                  couponCode: appliedCoupon || "",
                  orderNotes: form.orderNotes || "",
                  items: orderItemsPayload,
                }).unwrap();
                if (created.data?.orderNumber) {
                  setPlacedOrderNumber(created.data.orderNumber);
                }
              } catch (err) {
                throw new Error(getErrorMessage(err, "Order creation failed."));
              }
            }
          } else if (otpCode !== demoOtp) {
            throw new Error("Invalid OTP code. Please check your verification code.");
          }

          setOtpVerified(true);
          setOtpModalOpen(false);
          setOrderPlaced(true);
        }}
      />
    </main>
  );
}
