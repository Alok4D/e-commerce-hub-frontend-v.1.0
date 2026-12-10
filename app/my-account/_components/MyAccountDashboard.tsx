"use client";

import React, { useState } from "react";
import {
  LayoutGrid,
  ShoppingBag,
  MapPin,
  User as UserIcon,
  Star,
  Heart,
  Clock,
  Shield,
  LogOut,
} from "lucide-react";
import {
  AccountNavTab,
  AccountOrder,
  AccountShippingAddress,
  AccountUser,
  AccountWishlistItem,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_RECENTLY_VIEWED,
  INITIAL_REVIEWS,
  INITIAL_WISHLIST_ITEMS,
} from "./myAccountData";
import AccountOverviewTab from "./AccountOverviewTab";
import PersonalInfoTab from "./PersonalInfoTab";
import AccountOrdersTab from "./AccountOrdersTab";
import AccountAddressesTab from "./AccountAddressesTab";
import AccountReviewsTab from "./AccountReviewsTab";
import AccountWishlistTab from "./AccountWishlistTab";
import RecentlyViewedTab from "./RecentlyViewedTab";
import SecuritySettingsTab from "./SecuritySettingsTab";

interface MyAccountDashboardProps {
  user: AccountUser;
  onUpdateUser: (updated: AccountUser) => void;
  onLogout: () => void;
}

const NAV_ITEMS: {
  key: AccountNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "orders", label: "My Orders", icon: ShoppingBag },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "personal-info", label: "Personal Info", icon: UserIcon },
  { key: "reviews", label: "Reviews", icon: Star },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "recently-viewed", label: "Recently Viewed", icon: Clock },
  { key: "security", label: "Security", icon: Shield },
];

export default function MyAccountDashboard({
  user,
  onUpdateUser,
  onLogout,
}: MyAccountDashboardProps) {
  const [activeTab, setActiveTab] = useState<AccountNavTab>("overview");
  const [orders, setOrders] = useState<AccountOrder[]>(INITIAL_ORDERS);
  const [addresses, setAddresses] =
    useState<AccountShippingAddress[]>(INITIAL_ADDRESSES);
  const [wishlist, setWishlist] = useState<AccountWishlistItem[]>(
    INITIAL_WISHLIST_ITEMS
  );

  const handleCancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, orderStatus: "Cancelled" } : order
      )
    );
  };

  const handleReorder = (order: AccountOrder) => {
    const newId = `#ELC-${Math.floor(5000 + Math.random() * 4999)}`;
    const today = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });
    const cloned: AccountOrder = {
      ...order,
      id: newId,
      date: today,
      orderStatus: "Pending",
      paymentStatus: "Unpaid (COD)",
    };
    setOrders((prev) => [cloned, ...prev]);
    setActiveTab("orders");
  };

  const handleRemoveWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#ebebeb] bg-white shadow-[0_2px_18px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col lg:flex-row">
        {/* Left Sidebar Navigation (matching Customer Command Centre reference) */}
        <aside className="w-full shrink-0 border-b border-[#ebebeb] bg-[#fcfcfc] p-5 lg:w-[250px] lg:border-b-0 lg:border-r">
          {/* Top Customer Profile Card */}
          <div className="mb-5 flex items-center gap-3 border-b border-[#ebebeb] pb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F03333]/10 text-[15px] font-semibold uppercase text-[#F03333]">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.fullName}
                  className="h-full w-full object-cover"
                />
              ) : (
                user.fullName.charAt(0) || "A"
              )}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[14px] font-semibold text-black">
                {user.fullName}
              </div>
              <div className="text-[11.5px] text-[#767676]">
                {user.memberTier}
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav aria-label="Account sections">
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:flex lg:flex-col lg:gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;

                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#f2f2f2] font-semibold text-black"
                          : "text-[#636363] hover:bg-[#f5f5f5] hover:text-black"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-[#F03333]" : "text-[#767676]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}

              <li className="col-span-2 mt-1 border-t border-[#ebebeb] pt-2 sm:col-span-4 lg:mt-2 lg:pt-2.5">
                <button
                  type="button"
                  onClick={onLogout}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-3 py-2.5 text-left text-[13px] font-medium text-[#636363] transition-colors hover:bg-[#F03333]/10 hover:text-[#F03333]"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>Log out</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Right Workspace Content */}
        <div className="min-w-0 flex-1 bg-white p-5 sm:p-8">
          {activeTab === "overview" && (
            <AccountOverviewTab
              user={user}
              orders={orders}
              wishlist={wishlist}
              reviews={INITIAL_REVIEWS}
              recentlyViewed={INITIAL_RECENTLY_VIEWED}
              onNavigate={setActiveTab}
              onReorder={handleReorder}
            />
          )}

          {activeTab === "personal-info" && (
            <PersonalInfoTab user={user} onUpdateUser={onUpdateUser} />
          )}

          {activeTab === "orders" && (
            <AccountOrdersTab
              orders={orders}
              onCancelOrder={handleCancelOrder}
            />
          )}

          {activeTab === "addresses" && (
            <AccountAddressesTab
              addresses={addresses}
              onSaveAddresses={setAddresses}
            />
          )}

          {activeTab === "reviews" && (
            <AccountReviewsTab reviews={INITIAL_REVIEWS} />
          )}

          {activeTab === "wishlist" && (
            <AccountWishlistTab
              items={wishlist}
              onRemoveItem={handleRemoveWishlist}
            />
          )}

          {activeTab === "recently-viewed" && (
            <RecentlyViewedTab items={INITIAL_RECENTLY_VIEWED} />
          )}

          {activeTab === "security" && (
            <SecuritySettingsTab
              onLogoutAllDevices={onLogout}
              onDeleteAccount={onLogout}
            />
          )}
        </div>
      </div>
    </div>
  );
}
