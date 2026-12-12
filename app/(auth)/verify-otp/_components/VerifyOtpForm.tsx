"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import {
  useResendOtpMutation,
  useVerifyOtpMutation,
} from "@/lib/feature/auth/authApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

const OTP_LENGTH = 6;

export default function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [cooldown, setCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const otpCode = digits.join("");

  const handleDigitChange = (index: number, rawValue: string) => {
    if (errorMsg) setErrorMsg(null);
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < cleaned.length && index + i < OTP_LENGTH; i++) {
        next[index + i] = cleaned[i];
      }
      setDigits(next);
      const focusIdx = Math.min(index + cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (errorMsg) setErrorMsg(null);
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Missing email address. Please request a new code.");
      return;
    }
    if (otpCode.length < OTP_LENGTH) {
      setErrorMsg("Please enter the complete 6-digit verification code.");
      return;
    }

    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await verifyOtp({ email, otp: otpCode }).unwrap();
      if (res.success && res.data?.verified) {
        router.push(
          `/reset-password?email=${encodeURIComponent(
            email
          )}&otp=${encodeURIComponent(otpCode)}`
        );
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Invalid or expired verification code.")
      );
    }
  };

  const handleResend = async () => {
    if (!email) {
      setErrorMsg("Missing email address. Please go back and enter your email.");
      return;
    }
    if (cooldown > 0) return;

    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await resendOtp({ email }).unwrap();
      if (res.success) {
        setStatusMsg(`A new 6-digit verification code has been sent to ${email}.`);
        setCooldown(60);
      }
    } catch (err) {
      setErrorMsg(getErrorMessage(err, "Failed to resend verification code."));
    }
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        {/* Highlighted Heading */}
        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[28px]">
          <span className="relative z-10">VERIFY OTP</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[26px] mt-1.5 text-[13.5px] leading-[1.6] text-[#636363]">
          Enter the 6-digit verification code sent to{" "}
          <span className="font-medium text-black">
            {email || "your email address"}
          </span>
          .
        </p>

        {errorMsg && (
          <div className="mb-5 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-3 text-[13px] text-[#F03333]">
            {errorMsg}
          </div>
        )}

        {statusMsg && (
          <div className="mb-5 flex items-start gap-2 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Project-Consistent OTP Form (4px Corners + Animated Buttons) */}
        <form onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="otp-digit-0"
              className="mb-2.5 block text-[13.5px] font-medium text-black"
            >
              Verification Code <span className="text-[#F03333]">*</span>
            </label>

            <div className="grid grid-cols-6 gap-2.5">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-digit-${idx}`}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={idx === 0 ? "one-time-code" : "off"}
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  aria-label={`Digit ${idx + 1}`}
                  className="h-[52px] w-full rounded-[4px] border border-[#e4e4e4] bg-white text-center text-[18px] font-semibold text-black outline-none transition-colors focus:border-black"
                />
              ))}
            </div>
          </div>

          {/* Resend Code Row */}
          <div className="mt-3.5 flex items-center justify-between text-[12.5px] text-[#636363]">
            <span>Didn&apos;t receive the code?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending || cooldown > 0}
              className="cursor-pointer font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isResending
                ? "Resending..."
                : cooldown > 0
                  ? `Resend in ${cooldown}s`
                  : "Resend Code"}
            </button>
          </div>

          {/* Primary Verify Button (4px Corner + Smooth Red Wipe Animation) */}
          <button
            type="submit"
            disabled={isLoading}
            className="group/btn relative z-0 mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? "Verifying..." : "Verify Code"}</span>
            {!isLoading && (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            )}
          </button>

          {/* Secondary Outline Go Back Button (4px Corner + Smooth Black Wipe Animation) */}
          <Link
            href="/forgot-password"
            className="group/back relative z-0 mt-3 flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-black bg-white px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-black transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-black before:transition-all before:duration-300 hover:text-white hover:before:h-full"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/back:-translate-x-1" />
            <span>Go Back</span>
          </Link>
        </form>

        {/* Bottom Switch */}
        <p className="mt-6 text-center text-[13px] text-[#636363]">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
