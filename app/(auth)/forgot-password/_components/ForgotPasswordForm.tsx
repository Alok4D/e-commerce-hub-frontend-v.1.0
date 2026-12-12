"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    setErrorMsg(null);
    try {
      const res = await forgotPassword({ email: trimmed }).unwrap();
      if (res.success) {
        router.push(`/verify-otp?email=${encodeURIComponent(trimmed)}`);
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Failed to send verification code. Please try again.")
      );
    }
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        {/* Highlighted Heading */}
        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[28px]">
          <span className="relative z-10">FORGOT PASSWORD</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[26px] mt-1.5 text-[13.5px] leading-[1.6] text-[#636363]">
          Enter your registered email address and we will send you a 6-digit
          verification code to reset your password.
        </p>

        {errorMsg && (
          <div className="mb-5 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-3 text-[13px] text-[#F03333]">
            {errorMsg}
          </div>
        )}

        {/* Project-Consistent Form (4px Corners + Animated Buttons) */}
        <form onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="forgot-email"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Email Address <span className="text-[#F03333]">*</span>
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Enter your email"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          {/* Primary Submit Button (4px Corner + Smooth Red Wipe Animation) */}
          <button
            type="submit"
            disabled={isLoading}
            className="group/btn relative z-0 mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? "Sending Code..." : "Send Reset Code"}</span>
            {!isLoading && (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            )}
          </button>

          {/* Secondary Outline Back to Login Button (4px Corner + Smooth Black Wipe Animation) */}
          <Link
            href="/login"
            className="group/back relative z-0 mt-3 flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-black bg-white px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-black transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-black before:transition-all before:duration-300 hover:text-white hover:before:h-full"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/back:-translate-x-1" />
            <span>Back to Sign In</span>
          </Link>
        </form>

        {/* Bottom Switch */}
        <p className="mt-6 text-center text-[13px] text-[#636363]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Create Now
          </Link>
        </p>
      </div>
    </div>
  );
}
