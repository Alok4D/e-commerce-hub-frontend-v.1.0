import React from "react";
import Link from "next/link";
import { AlertTriangle, Flame, ArrowUpRight } from "lucide-react";
import type { AdminProduct, AdminContactMessage } from "../../_lib/adminTypes";
import StatusBadge from "../StatusBadge";

interface LowStockAlertsCardProps {
  products: AdminProduct[];
  messages: AdminContactMessage[];
}

export default function LowStockAlertsCard({
  products,
  messages,
}: LowStockAlertsCardProps) {
  const lowOrOut = products
    .filter((p) => p.stock <= 8)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 4);

  const hotCount = products.filter((p) => p.isHot).length;
  const unreadMsgs = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="flex h-full flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-6">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] pb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4.5 w-4.5 text-[#F03333]" />
            <h2 className="text-[16px] font-semibold text-black">
              Inventory &amp; Store Alerts
            </h2>
          </div>
          <Link
            href="/dashboard/products"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F03333] hover:underline"
          >
            <span>Restock</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {lowOrOut.length === 0 ? (
            <p className="rounded-[4px] bg-[#fafafa] p-4 text-[13px] text-[#636363]">
              All catalog products currently have healthy stock levels.
            </p>
          ) : (
            lowOrOut.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-[4px] border border-[#f0f0f0] p-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={item.frontImage}
                    alt={item.title}
                    className="h-10 w-10 shrink-0 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-contain p-1"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-black">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#767676]">
                      SKU: {item.sku} &middot; {item.stock} left
                    </p>
                  </div>
                </div>
                <StatusBadge
                  label={item.stock === 0 ? "Out Of Stock" : "Low Stock"}
                />
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#f0f0f0] pt-4">
        <div className="rounded-[4px] border border-[#ebebeb] bg-[#fafafa] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#636363]">
            <Flame className="h-3.5 w-3.5 text-[#F03333]" />
            <span>Hot Badges</span>
          </div>
          <p className="mt-1 text-[18px] font-semibold text-black">
            {hotCount}
          </p>
        </div>
        <Link
          href="/dashboard/reviews"
          className="rounded-[4px] border border-[#ebebeb] bg-[#fafafa] px-3 py-2.5 transition-colors hover:border-black"
        >
          <span className="text-[11.5px] font-medium text-[#636363]">
            Unread Inbox
          </span>
          <p className="mt-1 text-[18px] font-semibold text-[#F03333]">
            {unreadMsgs}
          </p>
        </Link>
      </div>
    </div>
  );
}
