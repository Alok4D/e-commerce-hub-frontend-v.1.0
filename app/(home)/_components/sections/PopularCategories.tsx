"use client";

import React, { useState } from "react";
import DealProductCard from "../deals/DealProductCard";
import { dealsProducts } from "../deals/dealsData";

const popularTabs = [
  "Earbuds and In-ear",
  "Headphones",
  "Kids' Headphones",
  "Over-Ear and On-Ear",
  "PC Gaming Headsets",
  "Pro & DJ Headset",
  "Refurbished Headset",
  "Waterproof Headset",
  "Wireless and Bluetooth",
];

export default function PopularCategories() {
  const [activeTab, setActiveTab] = useState(popularTabs[0]);
  const tabIndex = popularTabs.indexOf(activeTab);

  // Rotate product order per tab so switching tabs updates the grid smoothly
  const visibleProducts = [
    ...dealsProducts.slice(tabIndex % dealsProducts.length),
    ...dealsProducts.slice(0, tabIndex % dealsProducts.length),
  ].slice(0, 8);

  return (
    <section className="w-full bg-white py-6 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#ebebeb]">
          <h3 className="relative inline-block pb-2.5 text-[22px] font-normal text-[#333e48] after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#FED700]">
            Popular Categories this Week
          </h3>
        </div>

        <div className="mt-4 flex flex-col gap-4 xl:flex-row">
          {/* Left Vertical Category List */}
          <ul className="flex shrink-0 flex-row gap-1 overflow-x-auto pb-2 xl:w-[210px] xl:flex-col xl:divide-y xl:divide-[#ebebeb] xl:overflow-visible xl:pb-0">
            {popularTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <li key={tab} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`w-full cursor-pointer whitespace-nowrap px-3 py-2 text-left text-[13.5px] transition-all hover:font-bold xl:whitespace-normal ${
                      isActive
                        ? "font-bold text-[#333e48]"
                        : "text-[#4f5962] hover:text-[#333e48]"
                    }`}
                  >
                    {tab}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right 4x2 Product Grid */}
          <div className="grid flex-1 grid-cols-2 md:grid-cols-4">
            {visibleProducts.map((product) => (
              <div
                key={`${activeTab}-${product.id}`}
                className="border-b border-[#ebebeb] animate-electro-fade-in-up"
                style={{ animationDuration: "280ms" }}
              >
                <DealProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
