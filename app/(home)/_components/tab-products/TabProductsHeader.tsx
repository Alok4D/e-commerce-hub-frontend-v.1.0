"use client";

import React from "react";
import { TAB_PRODUCT_TABS, TabProductKey } from "./tabProductsData";

interface TabProductsHeaderProps {
  activeTab: TabProductKey;
  onTabChange: (tab: TabProductKey) => void;
}

export default function TabProductsHeader({
  activeTab,
  onTabChange,
}: TabProductsHeaderProps) {
  return (
    <div className="mb-[25px]">
      {/* Desktop & Tablet (.bwp-filter-homepage.tab_product_slider .bwp-filter-heading .filter-orderby) */}
      <ul
        role="tablist"
        aria-label="Product showcase tabs"
        className="hidden border-b border-[#e9e9e9] text-center md:block"
      >
        {TAB_PRODUCT_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <li
              key={tab.key}
              role="presentation"
              className="mx-[20px] inline-block"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.key)}
                className={`relative cursor-pointer pb-[10px] text-[18px] font-medium leading-[1.4] transition-colors duration-300 before:pointer-events-none before:absolute before:bottom-[-1px] before:left-1/2 before:h-[3px] before:-translate-x-1/2 before:bg-[#f03333] before:transition-all before:duration-300 ${
                  isActive
                    ? "text-black before:w-full"
                    : "text-[#636363] before:w-0 hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Mobile (<768px) stacked Digic responsive filter buttons */}
      <ul
        role="tablist"
        aria-label="Product showcase tabs"
        className="flex flex-col gap-1.5 md:hidden"
      >
        {TAB_PRODUCT_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <li key={tab.key} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.key)}
                className={`w-full cursor-pointer px-4 text-center text-[14px] font-medium uppercase leading-[34px] transition-colors duration-200 ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-[#f5f5f5] text-[#636363] hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
