"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  AccountReviewItem,
  AccountShippingAddress,
  AccountUser,
  AccountWishlistItem,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_RECENTLY_VIEWED,
  INITIAL_REVIEWS,
  INITIAL_WISHLIST_ITEMS,
  RecentlyViewedItem,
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
  externalOrders?: AccountOrder[];
  externalAddresses?: AccountShippingAddress[];
  externalReviews?: AccountReviewItem[];
  externalWishlist?: AccountWishlistItem[];
  externalRecentlyViewed?: RecentlyViewedItem[];
  onCancelExternalOrder?: (rawId: string) => void | Promise<void>;
  onReorderExternalOrder?: (order: AccountOrder) => void | Promise<void>;
  onSyncAddresses?: (
    nextList: AccountShippingAddress[],
    added?: AccountShippingAddress,
    removedId?: string,
    edited?: AccountShippingAddress,
    defaultChangedId?: string
  ) => void | Promise<void>;
  onToggleExternalWishlist?: (rawProductId: string) => void | Promise<void>;
  onUpdateUser: (updated: AccountUser) => void | Promise<void>;
  onLogout: () => void | Promise<void>;
  onLogoutAllDevices?: () => void | Promise<void>;
  onDeleteAccount?: () => void | Promise<void>;
}

const NAV_ITEMS: {
  key: AccountNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
    { key: "overview", label: "Overview", icon: LayoutGrid },
    { key: "orders", label: "My Orders", icon: ShoppingBag },
    { key: "addresses", label: "My Addresses", icon: MapPin },
    { key: "personal-info", label: "Personal Information", icon: UserIcon },
    { key: "reviews", label: "My Reviews", icon: Star },
    { key: "wishlist", label: "Wishlist Items", icon: Heart },
    { key: "recently-viewed", label: "Recently Viewed", icon: Clock },
    { key: "security", label: "Security Settings", icon: Shield },
  ];

export default function MyAccountDashboard({
  user,
  externalOrders,
  externalAddresses,
  externalReviews,
  externalWishlist,
  externalRecentlyViewed,
  onCancelExternalOrder,
  onReorderExternalOrder,
  onSyncAddresses,
  onToggleExternalWishlist,
  onUpdateUser,
  onLogout,
  onLogoutAllDevices,
  onDeleteAccount,
}: MyAccountDashboardProps) {
  const [activeTab, setActiveTab] = useState<AccountNavTab>("overview");
  const [localOrders, setLocalOrders] = useState<AccountOrder[]>(INITIAL_ORDERS);
  const [localAddresses, setLocalAddresses] =
    useState<AccountShippingAddress[]>(INITIAL_ADDRESSES);
  const [localWishlist, setLocalWishlist] = useState<AccountWishlistItem[]>(
    INITIAL_WISHLIST_ITEMS
  );

  const orders = externalOrders ?? localOrders;
  const addresses = externalAddresses ?? localAddresses;
  const reviews = externalReviews ?? INITIAL_REVIEWS;
  const wishlist = externalWishlist ?? localWishlist;
  const recentlyViewed = externalRecentlyViewed ?? INITIAL_RECENTLY_VIEWED;

  const handleCancelOrder = async (orderId: string) => {
    const matched = orders.find((o) => o.id === orderId) as
      | (AccountOrder & { rawId?: string })
      | undefined;
    if (onCancelExternalOrder && matched?.rawId) {
      await onCancelExternalOrder(matched.rawId);
      return;
    }
    setLocalOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, orderStatus: "Cancelled" } : order
      )
    );
  };

  const handleReorder = (order: AccountOrder) => {
    if (onReorderExternalOrder) {
      void onReorderExternalOrder(order);
      return;
    }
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
    setLocalOrders((prev) => [cloned, ...prev]);
    setActiveTab("orders");
  };

  const handleRemoveWishlist = async (id: number) => {
    const target = wishlist.find((item) => item.id === id) as
      | (AccountWishlistItem & { rawId?: string })
      | undefined;
    if (onToggleExternalWishlist && target?.rawId) {
      await onToggleExternalWishlist(target.rawId);
      return;
    }
    setLocalWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const getCountForTab = (key: AccountNavTab): number | null => {
    if (key === "orders") return orders.length;
    if (key === "addresses") return addresses.length;
    if (key === "wishlist") return wishlist.length;
    if (key === "reviews") return reviews.length;
    if (key === "recently-viewed") return recentlyViewed.length;
    return null;
  };

  return (
    <div className="grid grid-cols-1 gap-9 font-poppins text-[13px] text-[#636363] lg:grid-cols-12 lg:items-start">
      {/* Sticky Left Sidebar (matching /blog BlogSidebar widget style) */}
      <div className="space-y-7 lg:sticky lg:top-6 lg:col-span-3 lg:self-start">
        <aside className="border border-[#e9e9e9] bg-white p-6">
          <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
            Account Menu
          </h3>

          <nav aria-label="Account sections">
            <ul className="divide-y divide-[#f2f2f2]">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                const count = getCountForTab(item.key);

                return (
                  <li key={item.key} className="py-2.5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`flex w-full cursor-pointer items-center justify-between text-left text-[13.5px] transition-colors hover:text-[#F03333] ${isActive
                          ? "font-medium text-[#F03333]"
                          : "text-[#636363]"
                        }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${isActive ? "text-[#F03333]" : "text-black"
                            }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {count !== null && (
                        <span className="text-[12px] text-[#999999]">
                          ({count})
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}

              <li className="pt-6 pb-0">
                <button
                  type="button"
                  onClick={onLogout}
                  className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border border-neutral-300 px-4 py-2.5 text-[13.5px] font-medium text-[#636363] transition-colors hover:border-[#F03333] hover:bg-[#F03333]/5 hover:text-[#F03333]"
                >
                  <LogOut className="h-4 w-4 shrink-0 text-black transition-colors group-hover:text-[#F03333]" />
                  <span>Log out</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>


      </div>

      {/* Right Main Content Area (matching BlogListingClient col-span-9) */}
      <div className="min-w-0 lg:col-span-9 lg:pl-2">
        {activeTab === "overview" && (
          <AccountOverviewTab
            user={user}
            orders={orders}
            wishlist={wishlist}
            reviews={reviews}
            recentlyViewed={recentlyViewed}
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
            customerEmail={user.email}
            onCancelOrder={handleCancelOrder}
            onReorder={handleReorder}
          />
        )}

        {activeTab === "addresses" && (
          <AccountAddressesTab
            addresses={addresses}
            onSaveAddresses={async (nextList) => {
              if (onSyncAddresses) {
                const added = nextList.find(
                  (a) => !addresses.some((old) => old.id === a.id)
                );
                const removed = addresses.find(
                  (old) => !nextList.some((a) => a.id === old.id)
                );
                const edited = nextList.find((next) => {
                  const prev = addresses.find((old) => old.id === next.id);
                  if (!prev) return false;
                  return (
                    prev.label !== next.label ||
                    prev.fullName !== next.fullName ||
                    prev.phone !== next.phone ||
                    prev.division !== next.division ||
                    prev.district !== next.district ||
                    prev.upazila !== next.upazila ||
                    prev.streetAddress !== next.streetAddress
                  );
                });
                const defaultChanged = nextList.find((next) => {
                  const prev = addresses.find((old) => old.id === next.id);
                  return Boolean(prev && !prev.isDefault && next.isDefault);
                });
                await onSyncAddresses(
                  nextList,
                  added,
                  removed?.id,
                  edited,
                  defaultChanged?.id
                );
                return;
              }
              setLocalAddresses(nextList);
            }}
          />
        )}

        {activeTab === "reviews" && (
          <AccountReviewsTab reviews={reviews} />
        )}

        {activeTab === "wishlist" && (
          <AccountWishlistTab
            items={wishlist}
            onRemoveItem={handleRemoveWishlist}
          />
        )}

        {activeTab === "recently-viewed" && (
          <RecentlyViewedTab items={recentlyViewed} />
        )}

        {activeTab === "security" && (
          <SecuritySettingsTab
            onLogoutAllDevices={onLogoutAllDevices ?? onLogout}
            onDeleteAccount={onDeleteAccount ?? onLogout}
          />
        )}
      </div>
    </div>
  );
}
