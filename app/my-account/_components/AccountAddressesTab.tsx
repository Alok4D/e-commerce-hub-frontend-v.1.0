"use client";

import React, { useState } from "react";
import { AccountAddress } from "./myAccountData";

interface AccountAddressesTabProps {
  billing: AccountAddress;
  shipping: AccountAddress;
  onSaveBilling: (addr: AccountAddress) => void;
  onSaveShipping: (addr: AccountAddress) => void;
}

export default function AccountAddressesTab({
  billing,
  shipping,
  onSaveBilling,
  onSaveShipping,
}: AccountAddressesTabProps) {
  const [editingType, setEditingType] = useState<"billing" | "shipping" | null>(
    null
  );
  const [draft, setDraft] = useState<AccountAddress>(billing);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const startEdit = (type: "billing" | "shipping") => {
    setSavedNotice(null);
    setDraft(type === "billing" ? billing : shipping);
    setEditingType(type);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingType === "billing") {
      onSaveBilling(draft);
      setSavedNotice("Billing address updated successfully.");
    } else if (editingType === "shipping") {
      onSaveShipping(draft);
      setSavedNotice("Shipping address updated successfully.");
    }
    setEditingType(null);
  };

  if (editingType) {
    return (
      <form onSubmit={handleSave} className="space-y-4 border border-[#ebebeb] bg-white p-6">
        <div className="flex items-center justify-between border-b border-[#ebebeb] pb-3">
          <h3 className="text-[18px] font-semibold capitalize text-black">
            {editingType} address
          </h3>
          <button
            type="button"
            onClick={() => setEditingType(null)}
            className="cursor-pointer text-[13px] text-[#636363] hover:text-[#f03333]"
          >
            Cancel
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[13px] text-black">
              First name <span className="text-[#f03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.firstName}
              onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
              className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] text-black">
              Last name <span className="text-[#f03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.lastName}
              onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
              className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] text-black">
            Street address <span className="text-[#f03333]">*</span>
          </label>
          <input
            type="text"
            required
            value={draft.address1}
            onChange={(e) => setDraft({ ...draft, address1: e.target.value })}
            className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-[13px] text-black">
              Town / City <span className="text-[#f03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.city}
              onChange={(e) => setDraft({ ...draft, city: e.target.value })}
              className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] text-black">
              State <span className="text-[#f03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.state}
              onChange={(e) => setDraft({ ...draft, state: e.target.value })}
              className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] text-black">
              ZIP Code <span className="text-[#f03333]">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.postcode}
              onChange={(e) => setDraft({ ...draft, postcode: e.target.value })}
              className="h-[45px] w-full border border-[#e5e5e5] px-3.5 text-[13.5px] text-black outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="h-[44px] cursor-pointer bg-[#f03333] px-7 text-[12px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-black"
          >
            Save address
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-[14px] text-[#636363]">
        The following addresses will be used on the checkout page by default.
      </p>

      {savedNotice && (
        <div className="border-l-4 border-emerald-600 bg-[#f5f5f5] px-4 py-2.5 text-[13px] text-black">
          {savedNotice}
        </div>
      )}

      {/* .woocommerce-Addresses 2-column Digic layout */}
      <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-2">
        {/* Billing Address */}
        <div>
          <div className="flex flex-wrap items-center justify-between bg-[#f5f5f5] p-[15px]">
            <h3 className="m-0 text-[20px] font-semibold text-black">
              Billing address
            </h3>
            <button
              type="button"
              onClick={() => startEdit("billing")}
              className="cursor-pointer text-[13.5px] font-medium text-[#f03333] transition-colors hover:text-black"
            >
              Edit
            </button>
          </div>
          <address className="border border-[#f5f5f5] p-[15px] text-[13.5px] not-italic leading-[1.8] text-[#636363]">
            {billing.firstName} {billing.lastName}
            <br />
            {billing.company && (
              <>
                {billing.company}
                <br />
              </>
            )}
            {billing.address1}
            <br />
            {billing.city}, {billing.state} {billing.postcode}
            <br />
            {billing.country}
          </address>
        </div>

        {/* Shipping Address */}
        <div>
          <div className="flex flex-wrap items-center justify-between bg-[#f5f5f5] p-[15px]">
            <h3 className="m-0 text-[20px] font-semibold text-black">
              Shipping address
            </h3>
            <button
              type="button"
              onClick={() => startEdit("shipping")}
              className="cursor-pointer text-[13.5px] font-medium text-[#f03333] transition-colors hover:text-black"
            >
              Edit
            </button>
          </div>
          <address className="border border-[#f5f5f5] p-[15px] text-[13.5px] not-italic leading-[1.8] text-[#636363]">
            {shipping.firstName} {shipping.lastName}
            <br />
            {shipping.company && (
              <>
                {shipping.company}
                <br />
              </>
            )}
            {shipping.address1}
            <br />
            {shipping.city}, {shipping.state} {shipping.postcode}
            <br />
            {shipping.country}
          </address>
        </div>
      </div>
    </div>
  );
}
