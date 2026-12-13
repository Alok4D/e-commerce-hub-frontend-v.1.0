"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useAdminStore } from "./_lib/useAdminStore";
import AdminPageHeader from "./_components/AdminPageHeader";
import RevenueBarChart from "./_components/RevenueBarChart";
import OverviewStatsGrid from "./_components/overview/OverviewStatsGrid";
import CategorySalesCard from "./_components/overview/CategorySalesCard";
import RecentOrdersCard from "./_components/overview/RecentOrdersCard";
import LowStockAlertsCard from "./_components/overview/LowStockAlertsCard";

export default function DashboardOverview() {
  const { data, hydrated, resetDemoData } = useAdminStore();

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Dashboard Overview"
        subtitle="Electro store performance, multi-category product metrics, and order activity."
        onResetDemo={resetDemoData}
        actionButton={
          <Link
            href="/dashboard/products/new"
            className="inline-flex h-[40px] items-center gap-2 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </Link>
        }
      />

      {!hydrated ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-36 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white"
            />
          ))}
        </div>
      ) : (
        <>
          <OverviewStatsGrid data={data} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RevenueBarChart />
            </div>
            <div className="lg:col-span-1">
              <CategorySalesCard
                categories={data.categories}
                products={data.products}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RecentOrdersCard orders={data.orders} />
            </div>
            <div className="lg:col-span-1">
              <LowStockAlertsCard
                products={data.products}
                messages={data.messages}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
