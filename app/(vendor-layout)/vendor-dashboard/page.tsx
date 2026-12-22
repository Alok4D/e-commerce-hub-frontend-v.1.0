"use client";

import React from "react";
import Link from "next/link";
import {
  DollarSign,
  Wallet,
  ShoppingBag,
  Package,
  Plus,
  AlertTriangle,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useGetMyVendorAnalyticsQuery } from "@/lib/feature/vendor/vendorApi";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

export default function VendorDashboardOverview() {
  const { data: res, isLoading } = useGetMyVendorAnalyticsQuery();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-16 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white"
            />
          ))}
        </div>
      </div>
    );
  }

  const vendor = res?.data?.vendor;
  const stats = res?.data?.stats;
  const recentOrders = res?.data?.recentOrders || [];
  const lowStock = res?.data?.lowStockProducts || [];

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title={`Welcome, ${vendor?.shopName || "Vendor Store"}`}
        subtitle="Track your store sales, product approvals, order fulfillment, and payout wallet."
        actionButton={
          vendor?.status === "approved" ? (
            <Link
              href="/vendor-dashboard/products/new"
              className="inline-flex h-[40px] items-center gap-2 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </Link>
          ) : undefined
        }
      />

      {/* Store Approval Status Notice */}
      {vendor && vendor.status !== "approved" && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-[6px] border px-5 py-4 text-[13px] ${
            vendor.status === "pending"
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
          }`}
        >
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold uppercase tracking-wide">
                Store Status: {vendor.status}
              </p>
              <p className="mt-0.5 text-[12.5px]">
                {vendor.status === "pending"
                  ? "Your vendor application is under Admin review. You can complete your Shop Settings while waiting for approval."
                  : vendor.rejectionReason ||
                    "Your store is currently inactive. Please contact platform support."}
              </p>
            </div>
          </div>
          <Link
            href="/vendor-dashboard/settings"
            className="rounded-[4px] bg-black px-4 py-2 text-[11.5px] font-semibold uppercase tracking-wider text-white hover:bg-[#F03333]"
          >
            Edit Shop Profile
          </Link>
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              Available Balance
            </span>
            <Wallet className="h-4 w-4 text-[#16a34a]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold text-black">
            ${(stats?.availableBalance ?? 0).toFixed(2)}
          </div>
          <p className="mt-1 text-[12px] text-[#767676]">
            Total Earned: ${(stats?.totalEarned ?? 0).toFixed(2)}
          </p>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              Gross Store Sales
            </span>
            <DollarSign className="h-4 w-4 text-[#F03333]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold text-black">
            ${(stats?.grossSales ?? 0).toFixed(2)}
          </div>
          <p className="mt-1 text-[12px] text-[#767676]">
            Commission ({vendor?.commissionRate ?? 10}%): $
            {(stats?.totalCommission ?? 0).toFixed(2)}
          </p>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              My Orders
            </span>
            <ShoppingBag className="h-4 w-4 text-black" />
          </div>
          <div className="mt-3 text-[26px] font-semibold text-black">
            {stats?.totalOrders ?? 0}
          </div>
          <p className="mt-1 text-[12px] text-[#767676]">
            {stats?.pendingOrders ?? 0} awaiting fulfillment
          </p>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              My Catalog
            </span>
            <Package className="h-4 w-4 text-[#0066cc]" />
          </div>
          <div className="mt-3 text-[26px] font-semibold text-black">
            {stats?.totalProducts ?? 0}
          </div>
          <p className="mt-1 text-[12px] text-[#767676]">
            {stats?.publishedProducts ?? 0} live ·{" "}
            {stats?.pendingApprovalProducts ?? 0} pending approval
          </p>
        </div>
      </div>

      {/* Recent Orders + Low Stock */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white xl:col-span-7">
          <div className="flex items-center justify-between border-b border-[#f0f0f0] px-6 py-4">
            <h2 className="text-[15px] font-semibold text-black">
              Recent Store Orders
            </h2>
            <Link
              href="/vendor-dashboard/orders"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F03333] hover:underline"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-[13px] text-[#767676]">
              No customer orders for your products yet.
            </div>
          ) : (
            <div className="divide-y divide-[#f2f2f2]">
              {recentOrders.map((o) => (
                <div
                  key={o._id}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 text-[13px]"
                >
                  <div>
                    <p className="font-semibold text-black">#{o.orderNumber}</p>
                    <p className="text-[12px] text-[#767676]">
                      {o.customerName} · {o.itemsCount} item(s)
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge label={o.orderStatus} />
                    <span className="font-semibold text-black">
                      ${o.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white xl:col-span-5">
          <div className="flex items-center justify-between border-b border-[#f0f0f0] px-6 py-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#F03333]" />
              <h2 className="text-[15px] font-semibold text-black">
                Low Stock Alerts
              </h2>
            </div>
            <Link
              href="/vendor-dashboard/products"
              className="text-[12px] font-medium text-black underline hover:text-[#F03333]"
            >
              Manage Stock
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <div className="p-8 text-center text-[13px] text-[#767676]">
              All your products have healthy inventory levels.
            </div>
          ) : (
            <div className="divide-y divide-[#f2f2f2]">
              {lowStock.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between gap-3 px-6 py-3.5 text-[13px]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={p.frontImage}
                      alt={p.title}
                      className="h-10 w-10 shrink-0 rounded border border-[#ebebeb] object-contain p-0.5"
                    />
                    <Link
                      href={`/vendor-dashboard/products/${p._id}/edit`}
                      className="truncate font-medium text-black hover:text-[#F03333]"
                    >
                      {p.title}
                    </Link>
                  </div>
                  <span className="shrink-0 rounded bg-amber-50 px-2 py-0.5 text-[11.5px] font-semibold text-amber-800">
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
