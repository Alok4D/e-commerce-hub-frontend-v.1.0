"use client";

import React from "react";
import Link from "next/link";
import { topCategoryCards } from "./shopData";

interface ShopTopBannerProps {
  onSelectCategory: (category: string) => void;
}

export default function ShopTopBanner({
  onSelectCategory,
}: ShopTopBannerProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-8 font-poppins sm:px-6 lg:px-8">
      {/* Main Shop Promo Banner */}
      <div className="mb-8 overflow-hidden">
        <Link href="/shop" className="block overflow-hidden">
          <img
            src="/images/shop/shop-banner.jpg"
            alt="Shop banner"
            className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.01]"
          />
        </Link>
      </div>

      {/* Top 3 Category Boxes */}
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {topCategoryCards.map((card) => (
          <div
            key={card.title}
            className="group flex items-center gap-5 border border-[#ebebeb] bg-white p-5 transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          >
            <div className="h-[110px] w-[110px] shrink-0 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="mb-2 text-[16px] font-medium text-black">
                <button
                  type="button"
                  onClick={() => onSelectCategory(card.title)}
                  className="cursor-pointer text-left transition-colors hover:text-[#F03333]"
                >
                  {card.title}
                </button>
              </h2>

              <ul className="mb-2.5 space-y-1 text-[12.5px] text-[#636363]">
                {card.links.map((sub) => (
                  <li key={sub}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(card.title)}
                      className="cursor-pointer transition-colors hover:text-[#F03333]"
                    >
                      {sub}
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectCategory(card.title)}
                className="cursor-pointer text-[12px] font-medium text-black underline transition-colors hover:text-[#F03333]"
              >
                View more
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
