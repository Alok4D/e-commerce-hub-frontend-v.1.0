"use client";

import React, { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Check } from "lucide-react";
import { AccountShippingAddress, BD_DIVISIONS } from "./myAccountData";

interface AccountAddressesTabProps {
  addresses: AccountShippingAddress[];
  onSaveAddresses: (next: AccountShippingAddress[]) => void;
}

const EMPTY_ADDRESS: Omit<AccountShippingAddress, "id"> = {
  label: "Home",
  fullName: "",
  phone: "",
  division: "Dhaka",
  district: "",
  upazila: "",
  streetAddress: "",
  isDefault: false,
};

export default function AccountAddressesTab({
  addresses,
  onSaveAddresses,
}: AccountAddressesTabProps) {
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [draft, setDraft] =
    useState<Omit<AccountShippingAddress, "id">>(EMPTY_ADDRESS);

  const openAdd = () => {
    setDraft({
      ...EMPTY_ADDRESS,
      isDefault: addresses.length === 0,
    });
    setEditingId("new");
  };

  const openEdit = (addr: AccountShippingAddress) => {
    setDraft({
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      division: addr.division,
      district: addr.district,
      upazila: addr.upazila,
      streetAddress: addr.streetAddress,
      isDefault: addr.isDefault,
    });
    setEditingId(addr.id);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullName.trim() || !draft.streetAddress.trim()) return;

    let updated: AccountShippingAddress[];
    if (editingId === "new") {
      const newAddr: AccountShippingAddress = {
        ...draft,
        id: `addr-${Date.now()}`,
      };
      updated = draft.isDefault
        ? [...addresses.map((a) => ({ ...a, isDefault: false })), newAddr]
        : [...addresses, newAddr];
    } else {
      updated = addresses.map((a) => {
        if (a.id === editingId) {
          return { ...draft, id: a.id };
        }
        return draft.isDefault ? { ...a, isDefault: false } : a;
      });
    }

    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0] = { ...updated[0], isDefault: true };
    }

    onSaveAddresses(updated);
    setEditingId(null);
  };

  const handleSetDefault = (id: string) => {
    onSaveAddresses(
      addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    );
  };

  const handleDelete = (id: string) => {
    const filtered = addresses.filter((a) => a.id !== id);
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0] = { ...filtered[0], isDefault: true };
    }
    onSaveAddresses(filtered);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4">
        <div>
          <h2 className="text-[22px] font-semibold text-black">My Addresses</h2>
          <p className="mt-1 text-[13.5px] text-[#636363]">
            Manage your shipping addresses and choose your default checkout
            address.
          </p>
        </div>

        {!editingId && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 bg-black px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Address</span>
          </button>
        )}
      </div>

      {editingId ? (
        <form
          onSubmit={handleSave}
          className="border border-[#e9e9e9] bg-white p-6"
        >
          <h3 className="mb-5 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
            {editingId === "new" ? "Add Shipping Address" : "Edit Address"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Full name <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={draft.fullName}
                onChange={(e) =>
                  setDraft({ ...draft, fullName: e.target.value })
                }
                placeholder="Enter recipient full name"
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Phone number <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="tel"
                required
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                placeholder="+880 1XXX-XXXXXX"
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Division <span className="text-[#F03333]">*</span>
              </label>
              <select
                value={draft.division}
                onChange={(e) =>
                  setDraft({ ...draft, division: e.target.value })
                }
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-3.5 text-[13px] text-black outline-none focus:border-black"
              >
                {BD_DIVISIONS.map((div) => (
                  <option key={div} value={div}>
                    {div}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                District <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={draft.district}
                onChange={(e) =>
                  setDraft({ ...draft, district: e.target.value })
                }
                placeholder="e.g., Dhaka"
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Upazila / Thana <span className="text-[#F03333]">*</span>
              </label>
              <input
                type="text"
                required
                value={draft.upazila}
                onChange={(e) =>
                  setDraft({ ...draft, upazila: e.target.value })
                }
                placeholder="e.g., Dhanmondi"
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-black">
                Address Label
              </label>
              <input
                type="text"
                value={draft.label}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                placeholder="Home / Office"
                className="h-[44px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-[13px] font-medium text-black">
              Full street address <span className="text-[#F03333]">*</span>
            </label>
            <textarea
              rows={3}
              required
              value={draft.streetAddress}
              onChange={(e) =>
                setDraft({ ...draft, streetAddress: e.target.value })
              }
              placeholder="House no, road, sector/block, area..."
              className="w-full border border-[#e4e4e4] bg-white p-3.5 text-[13px] text-black outline-none focus:border-black"
            />
          </div>

          <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-[13px] font-medium text-black select-none">
            <input
              type="checkbox"
              checked={draft.isDefault}
              onChange={(e) =>
                setDraft({ ...draft, isDefault: e.target.checked })
              }
              className="h-4 w-4 accent-[#F03333]"
            />
            <span>Set as default shipping address</span>
          </label>

          <div className="mt-6 flex justify-end gap-3 border-t border-[#e9e9e9] pt-5">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="h-[42px] cursor-pointer border border-[#e4e4e4] bg-white px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-[#636363] hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[42px] cursor-pointer bg-black px-7 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              Save Address
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`flex flex-col justify-between border bg-white p-6 ${
                addr.isDefault ? "border-black" : "border-[#e9e9e9]"
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#e9e9e9] pb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#F03333]" />
                    <span className="text-[15px] font-semibold text-black">
                      {addr.label || "Shipping Address"}
                    </span>
                  </div>
                  {addr.isDefault && (
                    <span className="inline-flex items-center gap-1 bg-black px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.04em] text-white">
                      <Check className="h-3 w-3" />
                      <span>Default Shipping</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1 text-[13.5px] leading-[1.7] text-[#636363]">
                  <div className="font-semibold text-black">
                    {addr.fullName}
                  </div>
                  <div>{addr.phone}</div>
                  <div>{addr.streetAddress}</div>
                  <div>
                    {addr.upazila}, {addr.district} — {addr.division}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f2f2f2] pt-4 text-[12px]">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(addr.id)}
                    className="cursor-pointer font-medium text-[#636363] hover:text-[#F03333]"
                  >
                    Set as default
                  </button>
                ) : (
                  <span className="font-medium text-black">
                    Default checkout address
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(addr)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.04em] text-black transition-colors hover:border-black"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(addr.id)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#F03333] transition-colors hover:border-[#F03333]"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
