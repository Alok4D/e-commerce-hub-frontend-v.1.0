"use client";

import React, { useState } from "react";
import { AccountUser } from "./myAccountData";

interface AccountDetailsTabProps {
  user: AccountUser;
  onUpdateUser: (updated: AccountUser) => void;
}

export default function AccountDetailsTab({
  user,
  onUpdateUser,
}: AccountDetailsTabProps) {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [displayName, setDisplayName] = useState(user.displayName);
  const [email, setEmail] = useState(user.email);

  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !displayName.trim() || !email.trim()) {
      setNotice({
        type: "error",
        text: "Please complete all required account fields.",
      });
      return;
    }

    if (newPass || confirmPass) {
      if (!currentPass) {
        setNotice({
          type: "error",
          text: "Please enter your current password to set a new password.",
        });
        return;
      }
      if (newPass !== confirmPass) {
        setNotice({
          type: "error",
          text: "New passwords do not match.",
        });
        return;
      }
    }

    onUpdateUser({
      ...user,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      displayName: displayName.trim(),
      email: email.trim(),
    });
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    setNotice({
      type: "success",
      text: "Account details changed successfully.",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {notice && (
        <div
          className={`border-l-4 bg-[#f5f5f5] px-4 py-3 text-[13.5px] ${
            notice.type === "error"
              ? "border-[#f03333] text-[#f03333]"
              : "border-emerald-600 text-black"
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13.5px] text-black">
            First name <span className="text-[#f03333]">*</span>
          </label>
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13.5px] text-black">
            Last name <span className="text-[#f03333]">*</span>
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13.5px] text-black">
          Display name <span className="text-[#f03333]">*</span>
        </label>
        <input
          type="text"
          required
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
        />
        <span className="mt-1 block text-[12px] italic text-[#767676]">
          This will be how your name will be displayed in the account section
          and in reviews
        </span>
      </div>

      <div>
        <label className="mb-1.5 block text-[13.5px] text-black">
          Email address <span className="text-[#f03333]">*</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
        />
      </div>

      {/* Password Change Fieldset (.woocommerce-account fieldset { margin-top: 30px }) */}
      <fieldset className="mt-[30px] space-y-4 border border-[#ebebeb] p-5">
        <legend className="px-2 text-[15px] font-medium text-black">
          Password change
        </legend>

        <div>
          <label className="mb-1.5 block text-[13.5px] text-black">
            Current password (leave blank to leave unchanged)
          </label>
          <input
            type="password"
            value={currentPass}
            onChange={(e) => setCurrentPass(e.target.value)}
            className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13.5px] text-black">
            New password (leave blank to leave unchanged)
          </label>
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13.5px] text-black">
            Confirm new password
          </label>
          <input
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            className="h-[46px] w-full border border-[#e5e5e5] bg-white px-4 text-[13.5px] text-black outline-none focus:border-black"
          />
        </div>
      </fieldset>

      <div className="pt-2">
        <button
          type="submit"
          className="h-[44px] cursor-pointer bg-[#f03333] px-7 text-[12px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-black"
        >
          Save changes
        </button>
      </div>
    </form>
  );
}
