"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    router.push("/");
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        {/* Highlighted Heading */}
        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[28px]">
          <span className="relative z-10">LOGIN</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[26px] mt-1.5 text-[13.5px] leading-[1.6] text-[#636363]">
          How do i get access order, wishlist and recommendation ?
        </p>

        {/* Project-Consistent Form (4px Corners + Animated Buttons) */}
        <form onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Email <span className="text-[#F03333]">*</span>
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <div className="mt-[20px]">
            <label
              htmlFor="login-password"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              href="/login"
              className="text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Primary Signin Button (Project 4px Corner + Smooth Red Wipe Animation) */}
          <button
            type="submit"
            className="group/btn relative z-0 mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full"
          >
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>

          {/* Secondary Outline Home Button (Project 4px Corner + Smooth Black Wipe Animation) */}
          <Link
            href="/"
            className="group/home relative z-0 mt-3 flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[4px] border border-black bg-white px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-black transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-black before:transition-all before:duration-300 hover:text-white hover:before:h-full"
          >
            <span>Home</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/home:translate-x-1" />
          </Link>
        </form>

        {/* Switch to Register */}
        <p className="mt-5 text-center text-[13px] text-[#636363]">
          If you are new,{" "}
          <Link
            href="/register"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Create Now
          </Link>
        </p>

        {/* Or Divider */}
        <div className="relative my-[26px] text-center">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-[#e5e5e5]"
          />
          <span className="relative z-10 bg-white px-3 text-[12.5px] text-[#888888]">
            Or
          </span>
        </div>

        {/* Google Sign-in Button Only (Facebook removed, 4px Corner) */}
        <a
          href="https://www.google.com/"
          target="_blank"
          rel="noreferrer"
          className="flex h-[48px] w-full items-center justify-center gap-3 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-5 text-[13.5px] font-medium text-[#333333] transition-all duration-200 hover:border-black hover:bg-white"
        >
          <img
            src="/images/auth/google.png"
            alt="Google"
            className="h-[18px] w-[18px] object-contain"
          />
          <span>Continue with Google</span>
        </a>
      </div>
    </div>
  );
}
