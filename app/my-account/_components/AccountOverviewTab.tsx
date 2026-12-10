"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  Heart,
  Star,
  Truck,
} from "lucide-react";
import {
  AccountNavTab,
  AccountOrder,
  AccountReviewItem,
  AccountUser,
  AccountWishlistItem,
  RecentlyViewedItem,
} from "./myAccountData";

interface AccountOverviewTabProps {
  user: AccountUser;
  orders: AccountOrder[];
  wishlist: AccountWishlistItem[];
  reviews: AccountReviewItem[];
  recentlyViewed: RecentlyViewedItem[];
  onNavigate: (tab: AccountNavTab) => void;
  onReorder: (order: AccountOrder) => void;
}

export default function AccountOverviewTab({
  user,
  orders,
  wishlist,
  reviews,
  recentlyViewed,
  onNavigate,
  onReorder,
}: AccountOverviewTabProps) {
  const firstName = user.fullName.trim().split(" ")[0] || "Alok";
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (o) => o.orderStatus === "Pending" || o.orderStatus === "Processing"
  ).length;
  const completedOrders = orders.filter(
    (o) => o.orderStatus === "Completed"
  ).length;
  const recentOrder = orders[0];

  return (
    <div className="space-y-8">
      {/* Toolbar / Greeting Header matching /blog toolbar border */}
      <div className="border-b border-[#ebebeb] pb-5">
        <h2 className="text-[24px] font-semibold leading-[1.25] text-black sm:text-[28px]">
          Hello, {firstName}!
        </h2>
        <p className="mt-1.5 text-[14px] leading-[1.7] text-[#636363]">
          Manage your orders, shipping addresses, wishlist items, and account
          security from one place.
        </p>
      </div>

      {/* 4 Required KPI Cards matching /blog border-[#e9e9e9] + black & #F03333 accents */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer border border-[#e9e9e9] bg-white p-5 text-left transition-colors hover:border-[#F03333]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#888888]">
              Total Orders
            </span>
            <ShoppingBag className="h-4 w-4 text-black transition-colors group-hover:text-[#F03333]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold leading-none text-black">
            {totalOrders}
          </div>
          <div className="mt-2 text-[12px] text-[#888888]">
            All placed orders
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer border border-[#e9e9e9] bg-white p-5 text-left transition-colors hover:border-[#F03333]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#888888]">
              Pending Orders
            </span>
            <Clock className="h-4 w-4 text-[#F03333]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold leading-none text-black">
            {pendingOrders}
          </div>
          <div className="mt-2 text-[12px] text-[#888888]">
            Awaiting delivery
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer border border-[#e9e9e9] bg-white p-5 text-left transition-colors hover:border-[#F03333]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#888888]">
              Completed Orders
            </span>
            <CheckCircle2 className="h-4 w-4 text-black transition-colors group-hover:text-[#F03333]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold leading-none text-black">
            {completedOrders}
          </div>
          <div className="mt-2 text-[12px] text-[#888888]">
            Delivered orders
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("wishlist")}
          className="group cursor-pointer border border-[#e9e9e9] bg-white p-5 text-left transition-colors hover:border-[#F03333]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#888888]">
              Wishlist Items
            </span>
            <Heart className="h-4 w-4 text-[#F03333]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold leading-none text-black">
            {wishlist.length}
          </div>
          <div className="mt-2 text-[12px] text-[#888888]">
            Saved for later
          </div>
        </button>
      </div>

      {/* Main Content Grid (7 + 5 cols) */}
      <div className="grid grid-cols-1 gap-7 xl:grid-cols-12">
        {/* Left 7 Columns: Recent Order + Recently Viewed */}
        <div className="space-y-7 xl:col-span-7">
          {recentOrder && (
            <div className="border border-[#e9e9e9] bg-white p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[#e9e9e9] pb-3">
                <h3 className="text-[16px] font-semibold text-black">
                  Recent Order {recentOrder.id}
                </h3>
                <Link
                  href="/track-order"
                  className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#636363] transition-colors hover:text-[#F03333]"
                >
                  Track Package
                </Link>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Link
                    href={recentOrder.products[0].href}
                    className="flex h-[80px] w-[80px] shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f4] p-2"
                  >
                    <img
                      src={recentOrder.products[0].image}
                      alt={recentOrder.products[0].title}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={recentOrder.products[0].href}
                      className="line-clamp-1 text-[15px] font-semibold text-black transition-colors hover:text-[#F03333]"
                    >
                      {recentOrder.products[0].title}
                    </Link>
                    <div className="mt-1 text-[12px] text-[#999999]">
                      Ordered on {recentOrder.date}
                    </div>
                    <div className="mt-1 text-[14px] font-semibold text-black">
                      {recentOrder.totalAmount}
                    </div>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.04em] text-black">
                      <Truck className="h-3 w-3 text-[#F03333]" />
                      <span>{recentOrder.orderStatus}</span>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate("orders")}
                    className="h-[38px] cursor-pointer border border-[#e4e4e4] bg-white px-4 text-[11.5px] font-medium uppercase tracking-[0.05em] text-[#636363] transition-colors hover:border-black hover:text-black"
                  >
                    Invoice
                  </button>
                  <button
                    type="button"
                    onClick={() => onReorder(recentOrder)}
                    className="h-[38px] cursor-pointer bg-black px-5 text-[11.5px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333]"
                  >
                    Re-order
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Recently Viewed Card */}
          <div className="border border-[#e9e9e9] bg-white p-6">
            <div className="mb-5 flex items-center justify-between border-b border-[#e9e9e9] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                Recently Viewed
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("recently-viewed")}
                className="cursor-pointer text-[12px] font-medium uppercase tracking-[0.04em] text-[#636363] transition-colors hover:text-[#F03333]"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {recentlyViewed.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="group border border-[#e9e9e9] bg-white p-4 transition-colors hover:border-black"
                >
                  <Link
                    href={item.href}
                    className="mb-3.5 flex h-[145px] w-full items-center justify-center overflow-hidden bg-[#f4f4f4] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[11.5px] text-[#999999]">
                        {item.viewedAt}
                      </span>
                      <Link
                        href={item.href}
                        className="mt-0.5 line-clamp-1 block text-[14px] font-semibold text-black transition-colors hover:text-[#F03333]"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-1 text-[13.5px] font-semibold text-[#F03333]">
                        {item.price}
                      </div>
                    </div>
                    <Link
                      href={item.href}
                      className="shrink-0 bg-black px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333]"
                    >
                      Add
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Wishlist + My Reviews + Security Status */}
        <div className="space-y-7 xl:col-span-5">
          {/* Wishlist Preview Card */}
          <div className="border border-[#e9e9e9] bg-white p-6">
            <div className="mb-5 flex items-center justify-between border-b border-[#e9e9e9] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                Wishlist
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("wishlist")}
                className="cursor-pointer text-[12px] font-medium uppercase tracking-[0.04em] text-[#F03333] hover:underline"
              >
                See all
              </button>
            </div>

            <div className="divide-y divide-[#f2f2f2]">
              {wishlist.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Link
                      href={item.href}
                      className="flex h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f4] p-1.5"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        className="line-clamp-1 text-[13.5px] font-medium text-black transition-colors hover:text-[#F03333]"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-0.5 text-[12.5px] font-semibold text-[#F03333]">
                        {item.price}
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/cart"
                    className="shrink-0 border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.04em] text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                  >
                    Buy Now
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* My Reviews Preview Card */}
          <div className="border border-[#e9e9e9] bg-white p-6">
            <div className="mb-5 flex items-center justify-between border-b border-[#e9e9e9] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                My Reviews
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("reviews")}
                className="cursor-pointer text-[12px] font-medium uppercase tracking-[0.04em] text-[#636363] hover:text-[#F03333]"
              >
                All ({reviews.length})
              </button>
            </div>

            <div className="space-y-4">
              {reviews.slice(0, 2).map((rev) => (
                <div
                  key={rev.id}
                  className="border border-[#f2f2f2] bg-[#fafafa] p-3.5"
                >
                  <div className="mb-1.5 flex items-center gap-0.5 text-[#ffb800]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-3 w-3"
                        fill={star <= rev.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                  <p className="line-clamp-2 text-[12.5px] leading-[1.6] italic text-[#333e48]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="mt-1.5 text-[11.5px] font-medium text-[#888888]">
                    {rev.productTitle}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Account Security Status Card */}
          <div className="border border-[#e9e9e9] bg-white p-6">
            <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
              Security Status
            </h3>
            <ul className="divide-y divide-[#f2f2f2] text-[13px]">
              <li className="flex items-center justify-between py-2.5 pt-0">
                <span className="text-[#636363]">Account Status</span>
                <span className="font-medium text-black">Active</span>
              </li>
              <li className="flex items-center justify-between pt-2.5 pb-0">
                <span className="text-[#636363]">Password Protection</span>
                <button
                  type="button"
                  onClick={() => onNavigate("security")}
                  className="cursor-pointer font-medium text-[#F03333] hover:underline"
                >
                  Manage
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
