import React from "react";
import {
  DollarSign,
  ShoppingBag,
  Layers,
  Users,
  TrendingUp,
} from "lucide-react";
import type { AdminStoreData } from "../../_lib/adminTypes";

interface OverviewStatsGridProps {
  data: AdminStoreData;
}

export default function OverviewStatsGrid({ data }: OverviewStatsGridProps) {
  const validOrders = data.orders.filter((o) => o.orderStatus !== "Cancelled");
  const totalRevenue = validOrders.reduce((acc, o) => acc + o.totalAmount, 0);
  const pendingOrdersCount = data.orders.filter(
    (o) => o.orderStatus === "Pending" || o.orderStatus === "Processing"
  ).length;
  const multiCatProductsCount = data.products.filter(
    (p) => p.categoryIds.length > 1
  ).length;
  const activeCustomersCount = data.users.filter(
    (u) => u.role === "user" && u.status === "active"
  ).length;

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      hint: `${validOrders.length} valid orders processed`,
      badge: "+18.4%",
      icon: DollarSign,
      accent: "text-[#F03333] bg-[#F03333]/10",
    },
    {
      label: "Total Orders",
      value: String(data.orders.length),
      hint: `${pendingOrdersCount} pending / processing`,
      badge: "Live",
      icon: ShoppingBag,
      accent: "text-black bg-[#f3f3f3]",
    },
    {
      label: "Store Products",
      value: String(data.products.length),
      hint: `${multiCatProductsCount} multi-category assigned`,
      badge: `${data.categories.length} Cats`,
      icon: Layers,
      accent: "text-[#F03333] bg-[#F03333]/10",
    },
    {
      label: "Registered Users",
      value: String(data.users.length),
      hint: `${activeCustomersCount} active store customers`,
      badge: `${data.reviews.length} Reviews`,
      icon: Users,
      accent: "text-black bg-[#f3f3f3]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-5 transition-colors hover:border-[#d4d4d4]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[12.5px] font-medium text-[#636363]">
                  {stat.label}
                </span>
                <p className="mt-2 text-[26px] font-semibold leading-none tracking-tight text-black">
                  {stat.value}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] ${stat.accent}`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f2f2f2] pt-3">
              <span className="text-[12px] text-[#767676]">{stat.hint}</span>
              <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#f8f9fa] px-2 py-0.5 text-[11px] font-medium text-black">
                <TrendingUp className="h-3 w-3 text-[#F03333]" />
                {stat.badge}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
