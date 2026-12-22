"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Save, ExternalLink, CheckCircle2 } from "lucide-react";
import {
  type PayoutMethodType,
  useGetMyVendorProfileQuery,
  useUpdateMyVendorProfileMutation,
} from "@/lib/feature/vendor/vendorApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import ImageUploadField from "@/app/(admin-layout)/dashboard/_components/ImageUploadField";

export default function VendorShopSettingsPage() {
  const { data: res, isLoading } = useGetMyVendorProfileQuery();
  const [updateProfile, { isLoading: saving }] =
    useUpdateMyVendorProfileMutation();

  const vendor = res?.data;

  const [shopName, setShopName] = useState("");
  const [shopLogo, setShopLogo] = useState("");
  const [shopBanner, setShopBanner] = useState("");
  const [description, setDescription] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [payoutMethod, setPayoutMethod] = useState<PayoutMethodType>("bKash");
  const [payoutAccount, setPayoutAccount] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!vendor) return;
    setShopName(vendor.shopName || "");
    setShopLogo(vendor.shopLogo || "");
    setShopBanner(vendor.shopBanner || "");
    setDescription(vendor.description || "");
    setBusinessPhone(vendor.businessPhone || "");
    setBusinessAddress(vendor.businessAddress || "");
    setPayoutMethod(vendor.payoutMethod || "bKash");
    setPayoutAccount(vendor.payoutAccount || "");
  }, [vendor]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    try {
      await updateProfile({
        shopName: shopName.trim(),
        shopLogo: shopLogo.trim(),
        shopBanner: shopBanner.trim(),
        description: description.trim(),
        businessPhone: businessPhone.trim(),
        businessAddress: businessAddress.trim(),
        payoutMethod,
        payoutAccount: payoutAccount.trim(),
      }).unwrap();
      setMsg({ type: "ok", text: "Store profile updated successfully." });
    } catch (err) {
      setMsg({
        type: "err",
        text: getErrorMessage(err, "Failed to update store profile."),
      });
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-[6px] border border-[#ebebeb] bg-white p-8 text-center text-[13px] text-[#767676]">
        Loading shop settings...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Shop Settings"
        subtitle="Customize your public storefront branding, contact details, and default payout account."
        actionButton={
          vendor?.status === "approved" ? (
            <Link
              href={`/store/${vendor.shopSlug}`}
              target="_blank"
              className="inline-flex h-[40px] items-center gap-2 rounded-[4px] border border-black bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-black hover:bg-black hover:text-white"
            >
              <span>Visit Storefront</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          ) : undefined
        }
      />

      {msg && (
        <div
          className={`flex items-center gap-2 rounded-[6px] border px-4 py-3 text-[13px] ${
            msg.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
          }`}
        >
          {msg.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{msg.text}</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-[6px] border border-[#ebebeb] bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Shop / Store Name *
            </label>
            <input
              type="text"
              required
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Store URL Slug
            </label>
            <input
              type="text"
              disabled
              value={`/store/${vendor?.shopSlug || ""}`}
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-3 text-[13px] text-[#767676]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Business Phone
            </label>
            <input
              type="tel"
              value={businessPhone}
              onChange={(e) => setBusinessPhone(e.target.value)}
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Business Address
            </label>
            <input
              type="text"
              value={businessAddress}
              onChange={(e) => setBusinessAddress(e.target.value)}
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
            Store Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell customers about your store, specialties, and warranty standards..."
            className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ImageUploadField
            label="Shop Logo"
            value={shopLogo}
            onChange={setShopLogo}
          />
          <ImageUploadField
            label="Shop Cover Banner"
            value={shopBanner}
            onChange={setShopBanner}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-[#f0f0f0] pt-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Default Payout Method
            </label>
            <select
              value={payoutMethod}
              onChange={(e) =>
                setPayoutMethod(e.target.value as PayoutMethodType)
              }
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
            >
              <option value="bKash">bKash</option>
              <option value="Nagad">Nagad</option>
              <option value="Bank">Bank Transfer</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold uppercase text-black">
              Default Payout Account
            </label>
            <input
              type="text"
              value={payoutAccount}
              onChange={(e) => setPayoutAccount(e.target.value)}
              placeholder="e.g. +880 17XX-XXXXXX"
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-[4px] bg-black px-7 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save Store Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
