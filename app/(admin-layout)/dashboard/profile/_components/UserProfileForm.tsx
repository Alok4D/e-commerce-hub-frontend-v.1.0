"use client";

import React, { useState } from "react";

export function UserProfileForm() {
  const [name, setName] = useState("Electro Admin");
  const [email] = useState("admin@electro.com");
  const [phone, setPhone] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("Profile changes saved locally.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl rounded-[6px] border border-[#ebebeb] bg-white p-6"
    >
      <h2 className="text-[17px] font-semibold text-black">
        Profile Information
      </h2>
      <p className="mt-1 text-[13px] text-[#636363]">
        Update your display name and contact phone number.
      </p>

      {statusMessage && (
        <div className="mt-4 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-700">
          {statusMessage}
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="admin-profile-name"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Full Name
          </label>
          <input
            id="admin-profile-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (statusMessage) setStatusMessage(null);
            }}
            className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors focus:border-black"
          />
        </div>

        <div>
          <label
            htmlFor="admin-profile-email"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Email Address
          </label>
          <input
            id="admin-profile-email"
            type="email"
            disabled
            value={email}
            className="h-[46px] w-full cursor-not-allowed rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-4 text-[13.5px] text-[#767676] outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-profile-phone"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Phone Number
          </label>
          <input
            id="admin-profile-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (statusMessage) setStatusMessage(null);
            }}
            placeholder="Enter your phone number"
            className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-[#ebebeb] pt-5">
        <button
          type="submit"
          className="h-[44px] cursor-pointer rounded-[4px] bg-black px-7 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333]"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
