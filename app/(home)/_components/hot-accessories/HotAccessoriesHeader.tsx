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
    <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#ebebeb] pb-3 sm:flex-row sm:items-center">
      {/* Left: Exact 22px Poppins Heading with Red Bottom Border */}
      <h2 className="relative inline-block w-fit text-[22px] font-medium leading-[26px] text-black after:absolute after:-bottom-[13px] after:left-0 after:h-[2px] after:w-full after:bg-[#F03333]">
        Hot Accesories
      </h2>

      {/* Right: Filter Tabs (Active Red Pill) + Square Prev/Next Arrows */}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
          {HOT_ACCESSORIES_TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => onTabChange(tab)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 transition-colors ${
                    isActive
                      ? "border border-[#F03333] font-medium text-[#F03333]"
                      : "border border-transparent text-[#636363] hover:text-[#F03333]"
                  }`}
                >
                  {tab}
                </button>
              </li>
            );
          })}
        </ul>

        {canSlide && (
          <div className="flex items-center gap-1 pl-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous accessories"
              className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[2px] border border-[#cccccc] bg-white text-[#636363] transition-colors hover:border-black hover:text-black"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next accessories"
              className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[2px] border border-[#cccccc] bg-white text-[#636363] transition-colors hover:border-black hover:text-black"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
