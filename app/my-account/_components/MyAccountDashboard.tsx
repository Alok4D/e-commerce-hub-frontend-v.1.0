"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AccountAddress,
  AccountNavTab,
  AccountUser,
  INITIAL_BILLING_ADDRESS,
  INITIAL_DOWNLOADS,
  INITIAL_ORDERS,
  INITIAL_SHIPPING_ADDRESS,
} from "./myAccountData";
import AccountOverviewTab from "./AccountOverviewTab";
import AccountOrdersTab from "./AccountOrdersTab";
import AccountDownloadsTab from "./AccountDownloadsTab";
import AccountAddressesTab from "./AccountAddressesTab";
import AccountDetailsTab from "./AccountDetailsTab";

interface MyAccountDashboardProps {
  user: AccountUser;
  onUpdateUser: (updated: AccountUser) => void;
  onLogout: () => void;
}

const NAV_ITEMS: { key: AccountNavTab; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "orders", label: "Orders" },
  { key: "downloads", label: "Downloads" },
  { key: "addresses", label: "Addresses" },
  { key: "account-details", label: "Account details" },
  { key: "wishlist", label: "Wishlist" },
];

export default function MyAccountDashboard({
  user,
  onUpdateUser,
  onLogout,
}: MyAccountDashboardProps) {
  const [activeTab, setActiveTab] = useState<AccountNavTab>("dashboard");
  const [billing, setBilling] = useState<AccountAddress>({
    ...INITIAL_BILLING_ADDRESS,
    firstName: user.firstName || INITIAL_BILLING_ADDRESS.firstName,
    lastName: user.lastName || INITIAL_BILLING_ADDRESS.lastName,
    email: user.email,
  });
  const [shipping, setShipping] = useState<AccountAddress>({
    ...INITIAL_SHIPPING_ADDRESS,
    firstName: user.firstName || INITIAL_SHIPPING_ADDRESS.firstName,
    lastName: user.lastName || INITIAL_SHIPPING_ADDRESS.lastName,
    email: user.email,
  });

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
      {/* Left Navigation (.woocommerce-MyAccount-navigation: 30%, #f5f5f5, 20px 30px) */}
      <nav
        aria-label="Account navigation"
        className="w-full shrink-0 border border-[#f5f5f5] bg-[#f5f5f5] px-[30px] py-[20px] lg:w-[30%]"
      >
        <ul className="list-none p-0">
          {NAV_ITEMS.map((item) => {
            if (item.key === "wishlist") {
              return (
                <li
                  key={item.key}
                  className="border-b border-[#e5e5e5]/50 py-[10px]"
                >
                  <Link
                    href="/wishlist"
                    className="font-semibold text-[#636363] transition-colors duration-200 hover:text-[#f03333]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const isActive = activeTab === item.key;
            return (
              <li
                key={item.key}
                className="border-b border-[#e5e5e5]/50 py-[10px]"
              >
                <button
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`cursor-pointer font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-[#f03333]"
                      : "text-[#636363] hover:text-[#f03333]"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}

          <li className="py-[10px]">
            <button
              type="button"
              onClick={onLogout}
              className="cursor-pointer font-semibold text-[#636363] transition-colors duration-200 hover:text-[#f03333]"
            >
              Log out
            </button>
          </li>
        </ul>
      </nav>

      {/* Right Content (.woocommerce-MyAccount-content: 68%) */}
      <div className="w-full lg:w-[68%]">
        {activeTab === "dashboard" && (
          <AccountOverviewTab
            user={user}
            ordersCount={INITIAL_ORDERS.length}
            downloadsCount={INITIAL_DOWNLOADS.length}
            onNavigate={setActiveTab}
            onLogout={onLogout}
          />
        )}
        {activeTab === "orders" && <AccountOrdersTab orders={INITIAL_ORDERS} />}
        {activeTab === "downloads" && (
          <AccountDownloadsTab downloads={INITIAL_DOWNLOADS} />
        )}
        {activeTab === "addresses" && (
          <AccountAddressesTab
            billing={billing}
            shipping={shipping}
            onSaveBilling={setBilling}
            onSaveShipping={setShipping}
          />
        )}
        {activeTab === "account-details" && (
          <AccountDetailsTab user={user} onUpdateUser={onUpdateUser} />
        )}
      </div>
    </div>
  );
}
