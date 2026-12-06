"use client";

import React from "react";
import { LayoutGrid, Grid3X3, List, SlidersHorizontal } from "lucide-react";

export type ViewMode = "grid-4" | "grid-3" | "list";
export type SortOption =
  | "default"
  | "popularity"
  | "rating"
  | "price-asc"
  | "price-desc";

interface ShopToolbarProps {
  totalResults: number;
  showingCount: number;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  sortBy: SortOption;
  onChangeSortBy: (sort: SortOption) => void;
  perPage: number;
  onChangePerPage: (count: number) => void;
  onToggleMobileFilters: () => void;
}

export default function ShopToolbar({
  totalResults,
  showingCount,
  viewMode,
  onChangeViewMode,
  sortBy,
  onChangeSortBy,
  perPage,
  onChangePerPage,
  onToggleMobileFilters,
}: ShopToolbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4 font-poppins text-[13px] text-[#636363]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobileFilters}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#dcdcdc] px-3 py-1.5 text-black lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Filter</span>
        </button>

        <span>
          Showing 1–{showingCount} of {totalResults} item(s)
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {/* View Mode Switcher */}
        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => onChangeViewMode("grid-4")}
            aria-label="4 columns grid"
            className={`cursor-pointer p-1.5 transition-colors ${
              viewMode === "grid-4"
                ? "text-[#F03333]"
                : "text-[#888888] hover:text-black"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode("grid-3")}
            aria-label="3 columns grid"
            className={`cursor-pointer p-1.5 transition-colors ${
              viewMode === "grid-3"
                ? "text-[#F03333]"
                : "text-[#888888] hover:text-black"
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode("list")}
            aria-label="List view"
            className={`cursor-pointer p-1.5 transition-colors ${
              viewMode === "list"
                ? "text-[#F03333]"
                : "text-[#888888] hover:text-black"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>

        {/* Sort Select */}
        <select
          value={sortBy}
          onChange={(e) => onChangeSortBy(e.target.value as SortOption)}
          aria-label="Sort products"
          className="h-9 cursor-pointer border border-[#e5e5e5] bg-white px-3 text-[13px] text-black focus:border-[#F03333] focus:outline-none"
        >
          <option value="default">Default sorting</option>
          <option value="popularity">Sort by popularity</option>
          <option value="rating">Sort by average rating</option>
          <option value="price-asc">Sort by price: low to high</option>
          <option value="price-desc">Sort by price: high to low</option>
        </select>

        {/* Show Per Page */}
        <div className="flex items-center gap-2">
          <span>Show</span>
          <select
            value={perPage}
            onChange={(e) => onChangePerPage(Number(e.target.value))}
            aria-label="Items per page"
            className="h-9 cursor-pointer border border-[#e5e5e5] bg-white px-2.5 text-[13px] text-black focus:border-[#F03333] focus:outline-none"
          >
            <option value={8}>8</option>
            <option value={12}>12</option>
            <option value={16}>16</option>
          </select>
        </div>
      </div>
    </div>
  );
}
