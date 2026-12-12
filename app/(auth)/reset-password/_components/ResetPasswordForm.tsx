"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import { useResetPasswordMutation } from "@/lib/feature/auth/authApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const otp = searchParams.get("otp") || "";

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !otp) {
      setErrorMsg(
        "Invalid or expired verification session. Please request a new code."
      );
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please check and try again.");
      return;
    }

    setErrorMsg(null);
    try {
      const res = await resetPassword({
        email,
        otp,
        newPassword: password,
      }).unwrap();

      if (res.success) {
        router.push("/login?reset=success");
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Failed to reset password. Please try again.")
      );
    }
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        {/* Highlighted Heading */}
        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[28px]">
          <span className="relative z-10">RESET PASSWORD</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[26px] mt-1.5 text-[13.5px] leading-[1.6] text-[#636363]">
          Create a strong new password for your account below.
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
              htmlFor="reset-new-password"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              New Password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                id="reset-new-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter new password"
                className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] transition-colors hover:text-black"
              >
                {showPassword ? (
                  <EyeOff className="h-[17px] w-[17px]" />
                ) : (
                  <Eye className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-[20px]">
            <label
              htmlFor="reset-confirm-password"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Confirm Password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                id="reset-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Confirm new password"
                className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] transition-colors hover:text-black"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-[17px] w-[17px]" />
                ) : (
                  <Eye className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
          </div>

          {/* Primary Reset Password Button (4px Corner + Smooth Red Wipe Animation) */}
          <button
            type="submit"
            disabled={isLoading}
            className="group/btn relative z-0 mt-7 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? "Resetting..." : "Reset Password"}</span>
            {!isLoading && (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            )}
          </button>

          {/* Secondary Outline Back to Sign In Button (4px Corner + Smooth Black Wipe Animation) */}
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
