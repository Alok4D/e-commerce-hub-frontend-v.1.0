"use client";

import React from "react";
import { AccountNavTab, AccountUser } from "./myAccountData";

interface AccountOverviewTabProps {
  user: AccountUser;
  ordersCount: number;
  downloadsCount: number;
  onNavigate: (tab: AccountNavTab) => void;
  onLogout: () => void;
}

export default function AccountOverviewTab({
  user,
  ordersCount,
  downloadsCount,
  onNavigate,
  onLogout,
}: AccountOverviewTabProps) {
  return (
    <div className="space-y-6 text-[14px] leading-[1.8] text-[#636363]">
      <p>
        Hello{" "}
        <strong className="font-semibold text-black">{user.displayName}</strong>{" "}
        (not{" "}
        <strong className="font-semibold text-black">{user.displayName}</strong>
        ?{" "}
        <button
          type="button"
          onClick={onLogout}
          className="cursor-pointer font-medium text-[#f03333] underline-offset-2 hover:underline"
        >
          Log out
        </button>
        )
      </p>

      <p>
        From your account dashboard you can view your{" "}
        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="cursor-pointer font-medium text-[#f03333] hover:underline"
        >
          recent orders
        </button>
        , manage your{" "}
        <button
          type="button"
          onClick={() => onNavigate("addresses")}
          className="cursor-pointer font-medium text-[#f03333] hover:underline"
        >
          shipping and billing addresses
        </button>
        , and{" "}
        <button
          type="button"
          onClick={() => onNavigate("account-details")}
          className="cursor-pointer font-medium text-[#f03333] hover:underline"
        >
          edit your password and account details
        </button>
        .
      </p>

      {user.role === "vendor" && user.shopName && (
        <div className="border-l-4 border-[#f03333] bg-[#f5f5f5] px-4 py-3 text-[13.5px] text-black">
          Vendor Store Active: <strong>{user.shopName}</strong> (
          <span className="text-[#636363]">
            https://electro.com/store/{user.shopUrl}
          </span>
          )
        </div>
      )}

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="cursor-pointer border border-[#ebebeb] bg-[#fafafa] p-5 text-left transition-colors hover:border-[#f03333]"
        >
          <div className="text-[22px] font-semibold text-black">
            {ordersCount}
          </div>
          <div className="mt-1 text-[13px] text-[#636363]">Total Orders</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("downloads")}
          className="cursor-pointer border border-[#ebebeb] bg-[#fafafa] p-5 text-left transition-colors hover:border-[#f03333]"
        >
          <div className="text-[22px] font-semibold text-black">
            {downloadsCount}
          </div>
          <div className="mt-1 text-[13px] text-[#636363]">Downloads</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("addresses")}
          className="cursor-pointer border border-[#ebebeb] bg-[#fafafa] p-5 text-left transition-colors hover:border-[#f03333]"
        >
          <div className="text-[22px] font-semibold text-black">2</div>
          <div className="mt-1 text-[13px] text-[#636363]">
            Saved Addresses
          </div>
        </button>
      </div>
    </div>
  );
}
