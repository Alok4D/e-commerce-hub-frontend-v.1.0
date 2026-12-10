"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  Heart,
  Crown,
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
    <div className="space-y-6">
      {/* Greeting Header + Member Badge (matching Customer Command Centre reference) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-5">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-black sm:text-[26px]">
            Hello, {firstName}!
          </h1>
          <p className="mt-1 text-[13.5px] text-[#636363]">
            Manage your orders, shipping addresses, wishlist, and account
            security from one place.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-[12.5px] font-medium text-white">
          <Crown className="h-3.5 w-3.5 text-[#FED700]" />
          <span>{user.points.toLocaleString()} Points</span>
        </div>
      </div>

      {/* 4 Required KPI Cards: Total Orders, Pending Orders, Completed Orders, Wishlist Items */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer rounded-[6px] border border-[#ebebeb] bg-white p-5 text-left transition-all duration-200 hover:border-black"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[#636363]">
              Total Orders
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5] text-black transition-colors group-hover:bg-black group-hover:text-white">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-[24px] font-semibold leading-none text-black">
            {totalOrders}
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#888888]">
            All placed orders
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer rounded-[6px] border border-[#ebebeb] bg-white p-5 text-left transition-all duration-200 hover:border-amber-500"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[#636363]">
              Pending Orders
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-[24px] font-semibold leading-none text-black">
            {pendingOrders}
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#888888]">
            Awaiting delivery
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("orders")}
          className="group cursor-pointer rounded-[6px] border border-[#ebebeb] bg-white p-5 text-left transition-all duration-200 hover:border-emerald-500"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[#636363]">
              Completed Orders
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-[24px] font-semibold leading-none text-black">
            {completedOrders}
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#888888]">
            Delivered orders
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("wishlist")}
          className="group cursor-pointer rounded-[6px] border border-[#ebebeb] bg-white p-5 text-left transition-all duration-200 hover:border-[#F03333]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[#636363]">
              Wishlist Items
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F03333]/10 text-[#F03333]">
              <Heart className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-[24px] font-semibold leading-none text-black">
            {wishlist.length}
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#888888]">
            Saved for later
          </p>
        </button>
      </div>

      {/* Command Grid (inspired by Customer Command Centre screenshot) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 7 Columns: Recent Order + Recently Viewed */}
        <div className="space-y-6 xl:col-span-7">
          {/* Recent Order Card */}
          {recentOrder && (
            <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[14.5px] font-semibold text-black">
                  Recent Order {recentOrder.id}
                </h2>
                <Link
                  href="/track-order"
                  className="text-[12.5px] font-medium text-[#636363] transition-colors hover:text-[#F03333]"
                >
                  Track Package
                </Link>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Link
                    href={recentOrder.products[0].href}
                    className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-1.5"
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
                      className="line-clamp-1 text-[14px] font-medium text-black transition-colors hover:text-[#F03333]"
                    >
                      {recentOrder.products[0].title}
                    </Link>
                    <div className="mt-0.5 text-[12px] text-[#767676]">
                      Ordered on {recentOrder.date}
                    </div>
                    <div className="mt-0.5 text-[13.5px] font-semibold text-black">
                      {recentOrder.totalAmount}
                    </div>
                    <span
                      className={`mt-1.5 inline-flex items-center gap-1 rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
                        recentOrder.orderStatus === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : recentOrder.orderStatus === "Cancelled"
                            ? "bg-red-50 text-[#F03333]"
                            : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      <Truck className="h-3 w-3" />
                      <span>{recentOrder.orderStatus}</span>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate("orders")}
                    className="h-[34px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[12px] font-medium text-black transition-colors hover:border-black"
                  >
                    Invoice
                  </button>
                  <button
                    type="button"
                    onClick={() => onReorder(recentOrder)}
                    className="h-[34px] cursor-pointer rounded-[4px] bg-black px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#F03333]"
                  >
                    Re-order
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Recently Viewed Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[14.5px] font-semibold text-black">
                Recently Viewed
              </h2>
              <button
                type="button"
                onClick={() => onNavigate("recently-viewed")}
                className="cursor-pointer text-[12.5px] font-medium text-[#636363] transition-colors hover:text-[#F03333]"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {recentlyViewed.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-3"
                >
                  <Link
                    href={item.href}
                    className="mb-3 flex h-[130px] w-full items-center justify-center overflow-hidden rounded-[4px] bg-white p-2"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        className="line-clamp-1 text-[13px] font-medium text-black hover:text-[#F03333]"
                      >
                        {item.title}
                      </Link>
                      <div className="text-[12.5px] font-semibold text-[#F03333]">
                        {item.price}
                      </div>
                      <div className="text-[11px] text-[#888888]">
                        {item.viewedAt}
                      </div>
                    </div>
                    <Link
                      href={item.href}
                      className="shrink-0 rounded-[4px] bg-black px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#F03333]"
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
        <div className="space-y-6 xl:col-span-5">
          {/* Wishlist Preview Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[14.5px] font-semibold text-black">
                Wishlist
              </h2>
              <button
                type="button"
                onClick={() => onNavigate("wishlist")}
                className="cursor-pointer text-[12px] font-medium text-[#F03333] hover:underline"
              >
                See all
              </button>
            </div>

            <div className="space-y-3">
              {wishlist.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-[4px] border border-[#f0f0f0] p-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-11 w-11 shrink-0 rounded-[4px] border border-[#ebebeb] object-contain p-1"
                    />
                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        className="line-clamp-1 text-[13px] font-medium text-black hover:text-[#F03333]"
                      >
                        {item.title}
                      </Link>
                      <div className="text-[12px] font-medium text-[#636363]">
                        {item.price}
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/cart"
                    className="shrink-0 rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 py-1 text-[11.5px] font-medium text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                  >
                    Buy Now
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* My Reviews Preview Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[14.5px] font-semibold text-black">
                My Reviews
              </h2>
              <button
                type="button"
                onClick={() => onNavigate("reviews")}
                className="cursor-pointer text-[12px] font-medium text-[#636363] hover:text-[#F03333]"
              >
                All ({reviews.length})
              </button>
            </div>

            <div className="space-y-3">
              {reviews.slice(0, 2).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-[4px] border border-[#f0f0f0] bg-[#fafafa] p-3"
                >
                  <div className="mb-1 flex items-center gap-0.5 text-[#ffb800]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-3 w-3"
                        fill={star <= rev.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                  <p className="line-clamp-2 text-[12px] italic text-[#333e48]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="mt-1 text-[11px] font-medium text-[#888888]">
                    {rev.productTitle}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Quick Status Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5 text-[12.5px]">
            <div className="flex items-center justify-between py-1">
              <span className="text-[#636363]">Account Security</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-[#f2f2f2] pt-2.5">
              <span className="text-[#636363]">Password Protection</span>
              <button
                type="button"
                onClick={() => onNavigate("security")}
                className="cursor-pointer font-medium text-[#F03333] hover:underline"
              >
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
