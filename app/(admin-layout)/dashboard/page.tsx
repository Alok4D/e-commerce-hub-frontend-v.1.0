"use client";

import Link from "next/link";
import { DollarSign, ShoppingBag, Users, ArrowRight } from "lucide-react";
import { useAppSelector } from "@/lib/hooks/redux";

export default function DashboardOverview() {
  const user = useAppSelector((state) => state.auth.user);
  const adminUser = {
    name: user?.name || "Electro Admin",
    email: user?.email || "admin@electro.com",
    role: user?.role || "admin",
    status: user?.status === "blocked" ? "Blocked" : "Active",
  };

  return (
    <div className="w-full space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight text-black">
            Overview
          </h1>
          <p className="mt-1 text-[13.5px] text-[#636363]">
            Welcome back, {adminUser.name}. Here&apos;s what&apos;s happening in
            your store today.
          </p>
        </div>

        <Link
          href="/dashboard/profile"
          className="hidden items-center gap-2 rounded-[4px] bg-black px-5 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333] md:inline-flex"
        >
          <span>Manage Profile</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Top KPI Cards (3-column layout preserved) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
          <div className="flex items-center justify-between pb-2">
            <span className="text-[13.5px] font-medium text-[#636363]">
              Total Revenue
            </span>
            <DollarSign className="h-4 w-4 text-[#F03333]" />
          </div>
          <div className="text-2xl font-bold text-black">$0.00</div>
          <p className="mt-1 text-xs text-[#888888]">
            Connect orders API to view live revenue
          </p>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
          <div className="flex items-center justify-between pb-2">
            <span className="text-[13.5px] font-medium text-[#636363]">
              Total Orders
            </span>
            <ShoppingBag className="h-4 w-4 text-[#636363]" />
          </div>
          <div className="text-2xl font-bold text-black">0</div>
          <p className="mt-1 text-xs text-[#888888]">
            Pending and completed store orders
          </p>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
          <div className="flex items-center justify-between pb-2">
            <span className="text-[13.5px] font-medium text-[#636363]">
              Registered Customers
            </span>
            <Users className="h-4 w-4 text-[#636363]" />
          </div>
          <div className="text-2xl font-bold text-black">0</div>
          <p className="mt-1 text-xs text-[#888888]">
            Active users in your store
          </p>
        </div>
      </div>

      {/* Main Grid: Activity Placeholder (2 cols) + Profile Details (1 col) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6 lg:col-span-2">
          <h2 className="text-[17px] font-semibold text-black">
            Store Activity
          </h2>
          <p className="mt-1 text-[13px] text-[#636363]">
            Sales and order analytics over the last 7 days
          </p>
          <div className="mt-6 flex h-[280px] w-full items-center justify-center rounded-[4px] border border-dashed border-[#e4e4e4] bg-[#fafafa] text-[13px] text-[#888888]">
            Analytics chart will appear here once store modules are connected.
          </div>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
          <h2 className="text-[17px] font-semibold text-black">
            Profile Details
          </h2>
          <p className="mt-1 text-[13px] text-[#636363]">
            Your account information
          </p>

          <div className="mt-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F03333]/10 text-lg font-bold uppercase text-[#F03333]">
                {adminUser.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="truncate font-semibold text-black">
                  {adminUser.name}
                </div>
                <div className="truncate text-[13px] text-[#636363]">
                  {adminUser.email}
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#ebebeb] pt-4 text-[13.5px]">
              <div className="flex justify-between">
                <span className="text-[#636363]">Status:</span>
                <span className="font-medium text-emerald-600">
                  {adminUser.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#636363]">Role:</span>
                <span className="font-medium capitalize text-black">
                  {adminUser.role}
                </span>
              </div>
            </div>

            <Link
              href="/dashboard/profile"
              className="flex h-10 w-full items-center justify-center rounded-[4px] border border-black bg-white text-[13px] font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              Edit Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
