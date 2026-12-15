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
        <h2 className="text-[22px] font-semibold text-black">
          Recently Viewed
        </h2>
        <p className="mt-1 text-[13.5px] text-[#636363]">
          Products you explored recently across Electro.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e9e9e9] bg-[#fafafa] p-6 text-[14px]">
          <span>You haven&apos;t viewed any products yet.</span>
          <Link
            href="/shop"
            className="bg-black px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between border border-[#e9e9e9] bg-white p-4 transition-colors hover:border-black"
          >
            <Link
              href={item.href}
              className="mb-4 flex h-[180px] w-full items-center justify-center overflow-hidden bg-[#f4f4f4]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div>
              <span className="block text-[11.5px] text-[#999999]">
                {item.viewedAt}
              </span>
              <Link
                href={item.href}
                className="mt-1 line-clamp-1 block text-[15px] font-semibold text-black transition-colors hover:text-[#F03333]"
              >
                {item.title}
              </Link>
              <div className="mt-1 text-[14px] font-semibold text-[#F03333]">
                {item.price}
              </div>
              <Link
                href={item.href}
                className="mt-4 flex h-[40px] w-full items-center justify-center bg-black text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
              >
                View Product
              </Link>
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  );
}
