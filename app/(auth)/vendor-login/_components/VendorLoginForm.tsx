"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, ArrowRight, Store } from "lucide-react";
import { useLoginMutation } from "@/lib/feature/auth/authApi";
import { setUser } from "@/lib/feature/auth/authSlice";
import { useAppDispatch } from "@/lib/hooks/redux";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { getPostLoginRedirect } from "@/lib/utils/getPostLoginRedirect";

export default function VendorLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg("Please enter your vendor email and password.");
      return;
    }

    setErrorMsg(null);
    try {
      const res = await login({ email: trimmedEmail, password }).unwrap();
      if (res.success && res.data?.accessToken && res.data?.user) {
        if (res.data.user.role === "user") {
          setErrorMsg(
            "This account is registered as a Customer. Please sign in on the Customer Login or apply for a Vendor Store."
          );
          return;
        }
        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          })
        );
        router.push(
          getPostLoginRedirect(res.data.user.role, searchParams.get("redirect"))
        );
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Invalid email or password. Please try again.")
      );
    }
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F03333]">
          <Store className="h-3.5 w-3.5" />
          <span>Seller Central</span>
        </div>

        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[28px]">
          <span className="relative z-10">VENDOR LOGIN</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[24px] mt-1.5 text-[13.5px] leading-[1.6] text-[#636363]">
          Manage your Electro store products, orders, customer reviews, and
          payouts.
        </p>

        {errorMsg && (
          <div className="mb-5 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-3 text-[13px] text-[#F03333]">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="vendor-login-email"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Vendor Email <span className="text-[#F03333]">*</span>
            </label>
            <input
              id="vendor-login-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="seller@yourshop.com"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <div className="mt-[20px]">
            <label
              htmlFor="vendor-login-password"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                id="vendor-login-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter your password"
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

          <div className="mt-2.5 flex justify-end">
            <Link
              href="/forgot-password"
              className="text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group/btn relative z-0 mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? "Signing In..." : "Sign In to Vendor Portal"}</span>
            {!isLoading && (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            )}
          </button>

          <Link
            href="/"
            className="group/home relative z-0 mt-3 flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-black bg-white px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-black transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-black before:transition-all before:duration-300 hover:text-white hover:before:h-full"
          >
            <span>Back to Storefront</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/home:translate-x-1" />
          </Link>
        </form>

        <p className="mt-5 text-center text-[13px] text-[#636363]">
          Want to sell on Electro?{" "}
          <Link
            href="/vendor-register"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Open a Vendor Store
          </Link>
        </p>
        <p className="mt-2 text-center text-[12px] text-[#888888]">
          Shopping as a customer?{" "}
          <Link
            href="/login"
            className="font-medium text-black underline underline-offset-2 hover:text-[#F03333]"
          >
            Customer Login
          </Link>
        </p>
      </div>
    </div>
  );
}
