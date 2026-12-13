"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, X, RefreshCw, Loader2 } from "lucide-react";

interface CheckoutOtpModalProps {
  open: boolean;
  email: string;
  phone: string;
  isLiveOtp: boolean;
  demoOtp: string;
  onClose: () => void;
  onResendOtp: () => void | Promise<void>;
  onSubmitOtp: (otpCode: string) => Promise<void>;
}

export default function CheckoutOtpModal({
  open,
  email,
  phone,
  isLiveOtp,
  demoOtp,
  onClose,
  onResendOtp,
  onSubmitOtp,
}: CheckoutOtpModalProps) {
  const [otpInput, setOtpInput] = useState("");
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(30);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (!open) {
      setOtpInput("");
      setError("");
      setCooldown(30);
      setVerifying(false);
      return;
    }
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [open]);

  if (!open) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = otpInput.trim();
    if (cleaned.length !== 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    setError("");
    setVerifying(true);
    try {
      await onSubmitOtp(cleaned);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid or expired OTP code. Please check your inbox."
      );
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 font-poppins">
      <div className="w-full max-w-md rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#f0f0f0] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-[17px] font-semibold text-black">
                Order OTP Verification
              </h3>
              <p className="text-[12px] text-[#636363]">
                Confirm order authenticity before placement
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <form onSubmit={handleVerify} className="mt-5 space-y-4">
          <p className="text-[13px] leading-relaxed text-[#555555]">
            A 6-digit verification code has been emailed to{" "}
            <strong className="text-black">{email || phone}</strong> to confirm
            your order authenticity.
          </p>

          {!isLiveOtp && (
            <div className="rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-3.5 py-2 text-[12px] text-[#636363]">
              Static Preview Demo OTP:{" "}
              <strong className="tracking-widest text-[#F03333]">
                {demoOtp}
              </strong>
            </div>
          )}

          {error && (
            <p className="rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 px-3 py-2 text-[12px] text-[#F03333]">
              {error}
            </p>
          )}

          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
              Enter 6-Digit OTP *
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpInput}
              onChange={(e) =>
                setOtpInput(e.target.value.replace(/[^0-9]/g, ""))
              }
              placeholder="000000"
              className="h-[46px] w-full rounded-[4px] border border-[#dcdcdc] px-4 text-center text-[18px] font-semibold tracking-[0.4em] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => {
                onResendOtp();
                setCooldown(30);
              }}
              className="inline-flex cursor-pointer items-center gap-1 text-[#636363] hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
              </span>
            </button>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#f0f0f0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[42px] cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12px] font-medium text-[#636363] hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={verifying}
              className="inline-flex h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {verifying && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>
                {verifying ? "Verifying..." : "Verify & Confirm Order"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
