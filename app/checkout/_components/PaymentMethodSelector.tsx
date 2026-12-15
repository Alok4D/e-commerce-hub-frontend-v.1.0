"use client";

import React from "react";
import { Lock, ShieldCheck, Banknote, Zap, Check } from "lucide-react";

export type CheckoutPaymentMethod = "stripe" | "cod";

interface PaymentMethodSelectorProps {
  value: CheckoutPaymentMethod;
  onChange: (method: CheckoutPaymentMethod) => void;
}

export default function PaymentMethodSelector({
  value,
  onChange,
}: PaymentMethodSelectorProps) {
  const isStripe = value === "stripe";
  const isCod = value === "cod";

  return (
    <div className="mt-5 border-b border-[#ebebeb] pb-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-semibold uppercase tracking-[0.05em] text-black">
          Payment Method
        </span>
      
      </div>

      <div className="space-y-3">
        {/* Stripe Card Option */}
        <div
          className={`overflow-hidden rounded-[4px] border transition-all duration-200 ${
            isStripe
              ? "border-black bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
              : "border-[#e4e4e4] bg-white/70 hover:border-[#b5b5b5]"
          }`}
        >
          <button
            type="button"
            onClick={() => onChange("stripe")}
            aria-pressed={isStripe}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isStripe
                    ? "border-[#635BFF] bg-[#635BFF]"
                    : "border-[#bbbbbb] bg-white"
                }`}
              >
                {isStripe && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13.5px] font-semibold text-black">
                    Credit / Debit Card
                  </span>
                  <span className="inline-flex items-center rounded-[3px] bg-[#635BFF] px-2 py-0.5 text-[10.5px] font-bold lowercase tracking-tight text-white">
                    stripe
                  </span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-[#767676]">
                  Fast, secure card checkout
                </p>
              </div>
            </div>

            {/* Card Network Badges */}
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="flex h-6 items-center rounded-[3px] border border-[#e5e5e5] bg-[#fafafa] px-1.5 text-[9.5px] font-black italic tracking-tight text-[#1a1f71]">
                VISA
              </span>
              <span className="flex h-6 items-center rounded-[3px] border border-[#e5e5e5] bg-[#fafafa] px-1.5">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 36 22"
                  fill="none"
                  aria-label="Mastercard"
                >
                  <circle cx="13" cy="11" r="8" fill="#EB001B" />
                  <circle
                    cx="23"
                    cy="11"
                    r="8"
                    fill="#F79E1B"
                    fillOpacity="0.9"
                  />
                </svg>
              </span>
              <span className="hidden h-6 items-center rounded-[3px] border border-[#e5e5e5] bg-[#fafafa] px-1.5 text-[8.5px] font-extrabold tracking-tight text-[#006fcf] sm:flex">
                AMEX
              </span>
            </div>
          </button>

          {isStripe && (
            <div className="border-t border-[#f0f0f0] bg-[#f8f9ff] px-4 py-3.5 text-[12px] text-[#4f566b]">
              <p className="leading-[1.6]">
                After clicking{" "}
                <strong className="font-semibold text-black">
                  Pay with Stripe
                </strong>
                , you&apos;ll be redirected to Stripe&apos;s encrypted checkout
                page to complete your card payment safely.
              </p>
       
            </div>
          )}
        </div>

        {/* Cash on Delivery Option */}
        <div
          className={`overflow-hidden rounded-[4px] border transition-all duration-200 ${
            isCod
              ? "border-black bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
              : "border-[#e4e4e4] bg-white/70 hover:border-[#b5b5b5]"
          }`}
        >
          <button
            type="button"
            onClick={() => onChange("cod")}
            aria-pressed={isCod}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isCod
                    ? "border-black bg-black"
                    : "border-[#bbbbbb] bg-white"
                }`}
              >
                {isCod && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </span>

              <div>
                <span className="text-[13.5px] font-semibold text-black">
                  Cash on delivery
                </span>
                <p className="mt-0.5 text-[11.5px] text-[#767676]">
                  Pay cash when package arrives
                </p>
              </div>
            </div>

            <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-[3px] border border-[#e5e5e5] bg-[#fafafa] px-2 text-[11px] font-medium text-[#333333]">
              <Banknote className="h-3.5 w-3.5 text-[#16a34a]" />
              <span>COD</span>
            </span>
          </button>

          {isCod && (
            <div className="border-t border-[#f0f0f0] bg-[#fafafa] px-4 py-3 text-[12px] leading-[1.6] text-[#636363]">
              Pay with cash upon delivery across all eligible locations. A quick{" "}
              <strong className="font-medium text-black">
                6-digit Email OTP
              </strong>{" "}
              check will verify your order before placement.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
