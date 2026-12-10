"use client";

import React from "react";
import Link from "next/link";
import { RecentlyViewedItem } from "./myAccountData";

interface RecentlyViewedTabProps {
  items: RecentlyViewedItem[];
}

export default function RecentlyViewedTab({ items }: RecentlyViewedTabProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-[#ebebeb] pb-4">
        <h2 className="text-[20px] font-semibold text-black">
          Recently Viewed
        </h2>
        <p className="mt-0.5 text-[13px] text-[#636363]">
          Products you explored recently across Electro.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-4"
          >
            <Link
              href={item.href}
              className="mb-3 flex h-[160px] w-full items-center justify-center rounded-[4px] bg-[#fafafa] p-3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>
            <div>
              <Link
                href={item.href}
                className="line-clamp-1 text-[14px] font-medium text-black hover:text-[#F03333]"
              >
                {item.title}
              </Link>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[#F03333]">
                  {item.price}
                </span>
                <span className="text-[11.5px] text-[#888888]">
                  {item.viewedAt}
                </span>
              </div>
              <Link
                href={item.href}
                className="mt-3 flex h-[38px] w-full items-center justify-center rounded-[4px] bg-black text-[12px] font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#F03333]"
              >
                View Product
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
