"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TV_BRAND_TABS, TvBrandTab } from "./tvHomeTheaterData";

interface TvHomeTheaterHeaderProps {
  activeBrand: TvBrandTab;
  onBrandChange: (brand: TvBrandTab) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function TvHomeTheaterHeader({
  activeBrand,
  onBrandChange,
  onPrev,
  onNext,
}: TvHomeTheaterHeaderProps) {
  return (
    <div className="mb-[25px]">
      {/* Desktop & Tablet Heading (.bwp_product_list.list-link2 .content-heading) */}
      <div className="relative flex flex-wrap items-center justify-between gap-y-3 border-b border-[#e9e9e9] pb-[6px] pr-[58px]">
        <div className="title-block">
          <h2 className="relative m-0 inline-block text-[18px] font-medium leading-[1.35] text-black before:absolute before:bottom-[-7px] before:left-0 before:h-[3px] before:w-full before:bg-[#f03333] xl:text-[22px]">
            TV &amp; Home Theater
          </h2>
        </div>

        {/* Brand Pills (.list-link ul li) */}
        <ul className="hidden flex-wrap items-center pl-[20px] lg:flex xl:pl-[30px]">
          {TV_BRAND_TABS.map((brand, idx) => {
            const isActive = activeBrand === brand;
            return (
              <li
                key={brand}
                className={idx === TV_BRAND_TABS.length - 1 ? "mr-0" : "mr-[10px]"}
              >
                <button
                  type="button"
                  onClick={() => onBrandChange(brand)}
                  className={`cursor-pointer rounded-[20px] border border-dashed px-[15px] text-[13px] font-medium leading-[23px] transition-colors duration-200 ${
                    isActive
                      ? "border-[#f03333] text-[#f03333]"
                      : "border-transparent text-[#636363] hover:text-[#f03333]"
                  }`}
                >
                  {brand}
                </button>
              </li>
            );
          })}
        </ul>

        {/* 21x21 Square Prev/Next Arrows (.bwp_product_list.list-link2 .slick-arrow) */}
        <div className="absolute right-0 top-[4px] flex items-center gap-[5px]">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous TV & Home Theater products"
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors duration-200 hover:border-[#f03333] hover:bg-[#f03333] hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next TV & Home Theater products"
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors duration-200 hover:border-[#f03333] hover:bg-[#f03333] hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Responsive Brand Pills Row (<1024px) */}
      <ul className="flex flex-wrap items-center gap-1.5 border-b border-[#e9e9e9] py-[10px] lg:hidden">
        {TV_BRAND_TABS.map((brand) => {
          const isActive = activeBrand === brand;
          return (
            <li key={brand}>
              <button
                type="button"
                onClick={() => onBrandChange(brand)}
                className={`cursor-pointer rounded-[20px] border border-dashed px-[14px] text-[13px] font-medium leading-[23px] transition-colors duration-200 ${
                  isActive
                    ? "border-[#f03333] text-[#f03333]"
                    : "border-transparent text-[#636363] hover:text-[#f03333]"
                }`}
              >
                {brand}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
