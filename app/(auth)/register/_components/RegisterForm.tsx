"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) return;
    router.push("/");
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-12 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[420px]">
        {/* Oslo Signature Highlighted Heading */}
        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-[#262834] sm:text-[28px]">
          <span className="relative z-10">CREATE ACCOUNT</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[48%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[26px] mt-1.5 text-[14px] leading-[1.6] text-[#767676]">
          How do i get access order, wishlist and recommendation ?
        </p>

        {/* Pill Form */}
        <form onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="register-fullname"
              className="mb-2 block text-[14.5px] font-medium text-[#262834]"
            >
              Full Name
            </label>
            <input
              id="register-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="h-[46px] w-full rounded-full border border-[#dddddd] bg-white px-5 text-[14px] text-[#262834] outline-none transition-colors placeholder:text-[#a3a3a3] focus:border-[#F03333]"
            />
          </div>

          <div className="mt-[22px]">
            <label
              htmlFor="register-email"
              className="mb-2 block text-[14.5px] font-medium text-[#262834]"
            >
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-[46px] w-full rounded-full border border-[#dddddd] bg-white px-5 text-[14px] text-[#262834] outline-none transition-colors placeholder:text-[#a3a3a3] focus:border-[#F03333]"
            />
          </div>

          <div className="mt-[22px]">
            <label
              htmlFor="register-password"
              className="mb-2 block text-[14.5px] font-medium text-[#262834]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="h-[46px] w-full rounded-full border border-[#dddddd] bg-white pl-5 pr-12 text-[14px] text-[#262834] outline-none transition-colors placeholder:text-[#a3a3a3] focus:border-[#F03333]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] transition-colors hover:text-[#262834]"
              >
                {showPassword ? (
                  <EyeOff className="h-[17px] w-[17px]" />
                ) : (
                  <Eye className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
          </div>

          {/* Primary SignUp Pill Button */}
          <button
            type="submit"
            className="group/btn mt-7 flex h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-black px-8 text-[14.5px] font-medium text-white transition-all duration-300 hover:bg-[#F03333]"
          >
            <span>SignUp</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>

          {/* Secondary Outline Home Pill Button */}
          <Link
            href="/"
            className="group/home mt-3 flex h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-[#dddddd] bg-white px-8 text-[14.5px] font-medium text-[#262834] transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
          >
            <span>Home</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/home:translate-x-1" />
          </Link>
        </form>

        {/* Switch to Login */}
        <p className="mt-5 text-center text-[13.5px] text-[#767676]">
          Already have an Account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Sign In
          </Link>
        </p>

        {/* Or Divider */}
        <div className="relative my-[28px] text-center">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-[#dddddd]"
          />
          <span className="relative z-10 bg-white px-2.5 text-[13px] text-[#767676]">
            Or
          </span>
        </div>

        {/* Social Sign-up Pill Links */}
        <div className="space-y-4">
          <a
            href="https://www.google.com/"
            target="_blank"
            rel="noreferrer"
            className="flex h-[46px] w-full items-center justify-center gap-3 rounded-full bg-[#fafafa] px-5 text-[14px] text-[#767676] shadow-[0_0_8px_#eeeeee] transition-all duration-200 hover:bg-white hover:text-[#262834] hover:shadow-md"
          >
            <img
              src="/images/auth/google.png"
              alt="Google"
              className="h-[18px] w-[18px] object-contain"
            />
            <span>Sign up</span>
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            className="flex h-[46px] w-full items-center justify-center gap-3 rounded-full bg-[#fafafa] px-5 text-[14px] text-[#767676] shadow-[0_0_8px_#eeeeee] transition-all duration-200 hover:bg-white hover:text-[#262834] hover:shadow-md"
          >
            <img
              src="/images/auth/fb.png"
              alt="Facebook"
              className="h-[18px] w-[18px] object-contain"
            />
            <span>Sign up</span>
          </a>
        </div>
      </div>
    </div>
  );
}
