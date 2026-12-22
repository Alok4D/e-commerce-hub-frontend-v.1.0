"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight, Store } from "lucide-react";
import { useVendorRegisterMutation } from "@/lib/feature/auth/authApi";
import { setUser } from "@/lib/feature/auth/authSlice";
import { useAppDispatch } from "@/lib/hooks/redux";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export default function VendorRegisterForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [vendorRegister, { isLoading }] = useVendorRegisterMutation();

  const [fullName, setFullName] = useState("");
  const [shopName, setShopName] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setErrorMsg("Owner full name must be at least 2 characters.");
      return;
    }
    if (shopName.trim().length < 2) {
      setErrorMsg("Shop name must be at least 2 characters.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setErrorMsg(null);
    try {
      const res = await vendorRegister({
        fullName: fullName.trim(),
        shopName: shopName.trim(),
        businessPhone: businessPhone.trim(),
        businessAddress: businessAddress.trim(),
        email: email.trim(),
        password,
      }).unwrap();

      if (res.success && res.data?.accessToken && res.data?.user) {
        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          })
        );
        router.push("/vendor-dashboard");
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Vendor registration failed. Please try again.")
      );
    }
  };

  return (
    <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white px-6 py-10 font-poppins sm:px-14 lg:order-1 lg:col-span-5 lg:min-h-screen lg:px-12 xl:px-20">
      <div className="w-full max-w-[440px]">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F03333]">
          <Store className="h-3.5 w-3.5" />
          <span>Become a Seller</span>
        </div>

        <h1 className="group/title relative inline-block text-[24px] font-semibold leading-[1.2] tracking-[0.02em] text-black sm:text-[27px]">
          <span className="relative z-10">OPEN VENDOR STORE</span>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-0 h-[45%] w-full bg-[#F03333]/15 transition-all duration-500 group-hover/title:h-full"
          />
        </h1>

        <p className="mb-[20px] mt-1.5 text-[13px] leading-[1.6] text-[#636363]">
          Apply to sell on Electro Marketplace. Your store will go live once
          approved by Admin.
        </p>

        {errorMsg && (
          <div className="mb-4 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-3 text-[13px] text-[#F03333]">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Owner Name <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Arif Hasan"
                className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Shop / Store Name <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="e.g. TechZone BD"
                className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Business Phone
              </label>
              <input
                type="tel"
                value={businessPhone}
                onChange={(e) => setBusinessPhone(e.target.value)}
                placeholder="+880 17..."
                className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Email Address <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="store@example.com"
                className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-black">
              Business Address
            </label>
            <input
              type="text"
              value={businessAddress}
              onChange={(e) => setBusinessAddress(e.target.value)}
              placeholder="Shop no, Market, City"
              className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-black">
              Password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="h-[44px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-3.5 pr-11 text-[13px] text-black outline-none focus:border-black"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] hover:text-black"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group/btn relative z-0 mt-2 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoading ? "Submitting..." : "Submit Vendor Application"}</span>
            {!isLoading && (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-[13px] text-[#636363]">
          Already registered as a seller?{" "}
          <Link
            href="/vendor-login"
            className="font-medium text-[#F03333] underline underline-offset-2 transition-colors hover:text-black"
          >
            Vendor Login
          </Link>
        </p>
      </div>
    </div>
  );
}
