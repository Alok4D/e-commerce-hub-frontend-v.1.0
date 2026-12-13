"use client";

import React, { useMemo, useState } from "react";
import type { AdminOrder } from "../_lib/adminTypes";

interface RevenuePoint {
  label: string;
  revenue: number;
  orders: number;
}

const DEFAULT_7D: RevenuePoint[] = [
  { label: "Mon", revenue: 620, orders: 4 },
  { label: "Tue", revenue: 940, orders: 6 },
  { label: "Wed", revenue: 780, orders: 5 },
  { label: "Thu", revenue: 1320, orders: 9 },
  { label: "Fri", revenue: 1680, orders: 11 },
  { label: "Sat", revenue: 1490, orders: 10 },
  { label: "Sun", revenue: 1940, orders: 13 },
];

const DEFAULT_30D: RevenuePoint[] = [
  { label: "Wk 1", revenue: 4250, orders: 29 },
  { label: "Wk 2", revenue: 5890, orders: 41 },
  { label: "Wk 3", revenue: 5120, orders: 36 },
  { label: "Wk 4", revenue: 7640, orders: 52 },
];

export default function RevenueBarChart({
  orders,
}: {
  orders?: AdminOrder[];
}) {
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { series7d, series30d } = useMemo(() => {
    const valid = (orders || []).filter((o) => o.orderStatus !== "Cancelled");
    if (valid.length === 0) {
      return { series7d: DEFAULT_7D, series30d: DEFAULT_30D };
    }

    const now = new Date();
    const dayPoints: RevenuePoint[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-US", { weekday: "short" });
      const dayOrders = valid.filter((o) => o.createdAt === iso);
      dayPoints.push({
        label,
        revenue: Math.round(
          dayOrders.reduce((sum, o) => sum + o.totalAmount, 0)
        ),
        orders: dayOrders.length,
      });
    }

    const weekPoints: RevenuePoint[] = [0, 1, 2, 3].map((wkIdx) => {
      const endOffset = (3 - wkIdx) * 7;
      const startOffset = endOffset + 6;
      const wkOrders = valid.filter((o) => {
        const diffDays = Math.floor(
          (now.getTime() - new Date(o.createdAt).getTime()) / 86400000
        );
        return diffDays >= endOffset && diffDays <= startOffset;
      });
      return {
        label: `Wk ${wkIdx + 1}`,
        revenue: Math.round(
          wkOrders.reduce((sum, o) => sum + o.totalAmount, 0)
        ),
        orders: wkOrders.length,
      };
    });

    return { series7d: dayPoints, series30d: weekPoints };
  }, [orders]);

  const series = range === "7d" ? series7d : series30d;
  const maxRevenue = Math.max(...series.map((d) => d.revenue), 1);
  const totalRevenue = series.reduce((acc, item) => acc + item.revenue, 0);
  const totalOrders = series.reduce((acc, item) => acc + item.orders, 0);

  return (
    <div className="flex h-full flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#f0f0f0] pb-4">
        <div>
          <h2 className="text-[16px] font-semibold text-black">
            Revenue &amp; Orders Analytics
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#636363]">
            Period total:{" "}
            <strong className="font-semibold text-black">
              ${totalRevenue.toLocaleString()}
            </strong>{" "}
            across{" "}
            <strong className="font-semibold text-black">
              {totalOrders} orders
            </strong>
          </p>
        </div>

        <div className="inline-flex rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] p-0.5">
          <button
            type="button"
            onClick={() => {
              setRange("7d");
              setHoveredIdx(null);
            }}
            className={`cursor-pointer rounded-[3px] px-3 py-1 text-[11.5px] font-medium transition-colors ${
              range === "7d"
                ? "bg-black text-white"
                : "text-[#636363] hover:text-black"
            }`}
          >
            Last 7 Days
          </button>
          <button
            type="button"
            onClick={() => {
              setRange("30d");
              setHoveredIdx(null);
            }}
            className={`cursor-pointer rounded-[3px] px-3 py-1 text-[11.5px] font-medium transition-colors ${
              range === "30d"
                ? "bg-black text-white"
                : "text-[#636363] hover:text-black"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Custom Responsive SVG / CSS Bar Chart */}
      <div className="relative mt-6 flex h-[230px] items-end justify-between gap-3 border-b border-[#ebebeb] px-2 pb-2 pt-8">
        {/* Horizontal reference guidelines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-8 bottom-2 flex flex-col justify-between"
        >
          {[0, 1, 2, 3].map((line) => (
            <div key={line} className="w-full border-t border-dashed border-[#efefef]" />
          ))}
        </div>

        {series.map((point, idx) => {
          const heightPct = Math.max(
            10,
            Math.round((point.revenue / maxRevenue) * 100)
          );
          const isHovered = hoveredIdx === idx;
          const isPeak = point.revenue === maxRevenue;

          return (
            <div
              key={point.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative z-10 flex h-full flex-1 cursor-pointer flex-col items-center justify-end"
            >
              {/* Hover Tooltip */}
              {isHovered && (
                <div className="absolute -top-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
                  ${point.revenue.toLocaleString()} • {point.orders} orders
                </div>
              )}

              <div className="flex h-full w-full max-w-[44px] items-end">
                <div
                  className={`w-full rounded-t-[4px] transition-all duration-300 ${
                    isHovered
                      ? "bg-[#F03333]"
                      : isPeak
                        ? "bg-black"
                        : "bg-[#1f2937]/85"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* X-Axis Labels + Legend */}
      <div className="mt-2.5 flex items-center justify-between gap-3 px-2">
        {series.map((point, idx) => (
          <div
            key={point.label}
            className={`flex-1 text-center text-[11.5px] font-medium ${
              hoveredIdx === idx ? "text-[#F03333]" : "text-[#767676]"
            }`}
          >
            {point.label}
          </div>
        ))}
      </div>
    </div>
  );
}
