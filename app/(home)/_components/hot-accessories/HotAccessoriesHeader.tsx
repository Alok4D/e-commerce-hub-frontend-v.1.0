"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  HOT_ACCESSORIES_TABS,
  HotAccessoryTab,
} from "./hotAccessoriesData";

interface HotAccessoriesHeaderProps {
  activeTab: HotAccessoryTab;
  onTabChange: (tab: HotAccessoryTab) => void;
  onPrev: () => void;
  onNext: () => void;
  canSlide: boolean;
}

export default function HotAccessoriesHeader({
  activeTab,
  onTabChange,
  onPrev,
  onNext,
  canSlide,
}: HotAccessoriesHeaderProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#ebebeb] pb-3.5 sm:flex-row sm:items-center">
      {/* Left: Section Heading */}
      <h2 className="relative text-[22px] font-medium leading-[1.2] text-black after:absolute after:-bottom-[15px] after:left-0 after:h-[2px] after:w-[110px] after:bg-[#F03333] sm:text-[24px]">
        Hot Accesories
      </h2>

      {/* Right: Filter Tabs + Carousel Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
          {HOT_ACCESSORIES_TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => onTabChange(tab)}
                  className={`cursor-pointer transition-colors ${
                    isActive
                      ? "font-medium text-[#F03333]"
                      : "text-[#636363] hover:text-[#F03333]"
                  }`}
                >
                  {tab}
                </button>
              </li>
            );
          })}
        </ul>

        {canSlide && (
          <div className="flex items-center gap-1.5 pl-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous accessories"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#636363] transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next accessories"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#636363] transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
