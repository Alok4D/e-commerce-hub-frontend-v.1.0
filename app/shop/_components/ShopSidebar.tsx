"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  shopCategories,
  shopBrands,
  shopColors,
  shopRatings,
  shopWarranties,
  shopMoqOptions,
  shopProducts,
  type ShopCategoryGroup,
  type ShopProduct,
} from "./shopData";

interface ShopSidebarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  selectedColor: string;
  onSelectColor: (color: string) => void;
  selectedRating: number | null;
  onSelectRating: (rating: number | null) => void;
  selectedWarranty: string;
  onSelectWarranty: (w: string) => void;
  selectedMoq: "all" | "1" | "5+" | "10+";
  onSelectMoq: (moq: "all" | "1" | "5+" | "10+") => void;
  maxPrice: number;
  onChangeMaxPrice: (price: number) => void;
  onResetFilters: () => void;
  categories?: ShopCategoryGroup[];
  brands?: Array<{ name: string; count: number }>;
  ratingCounts?: Array<{ stars: number; count: number }>;
  featuredProducts?: ShopProduct[];
  showFeaturedProducts?: boolean;
}

export default function ShopSidebar({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  selectedColor,
  onSelectColor,
  selectedRating,
  onSelectRating,
  selectedWarranty,
  onSelectWarranty,
  selectedMoq,
  onSelectMoq,
  maxPrice,
  onChangeMaxPrice,
  onResetFilters,
  categories: propCategories,
  brands: propBrands,
  ratingCounts: propRatings,
  featuredProducts: propFeatured,
  showFeaturedProducts = true,
}: ShopSidebarProps) {
  const [expandedCat, setExpandedCat] = useState<string | null>(null);

  const categoriesList =
    propCategories && propCategories.length > 0 ? propCategories : shopCategories;
  const brandsList = propBrands && propBrands.length > 0 ? propBrands : shopBrands;
  const ratingsList = propRatings && propRatings.length > 0 ? propRatings : shopRatings;
  const featuredProducts =
    propFeatured && propFeatured.length > 0
      ? propFeatured.slice(0, 3)
      : shopProducts.slice(0, 3);

  return (
    <aside className="w-full shrink-0 space-y-8 font-poppins text-[13px] text-[#636363] lg:w-[328px]">
      {/* Categories Widget (all 9 categories, collapsed by default with smooth accordion) */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <div className="flex items-center justify-between border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px]">
          <h3 className="text-[14px] font-medium uppercase text-black">
            Categories
          </h3>
          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() => onSelectCategory("All")}
              className="cursor-pointer text-[11px] font-medium text-[#F03333] hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <ul className="divide-y divide-[#ebebeb]">
          {categoriesList.map((cat) => {
            const isExpanded = expandedCat === cat.name;
            const isSelected = selectedCategory === cat.name;
            return (
              <li key={cat.name}>
                <div className="flex items-center justify-between px-[20px] py-[11px]">
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`transition-colors hover:text-[#F03333] ${
                      isSelected ? "font-medium text-[#F03333]" : "text-[#636363]"
                    }`}
                  >
                    {cat.name}{" "}
                    <span className="text-[#999999]">({cat.count})</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCat(isExpanded ? null : cat.name)
                    }
                    aria-label={`Toggle ${cat.name}`}
                    className="cursor-pointer p-1 text-[#636363] transition-colors hover:text-black"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-2 border-t border-[#ebebeb] px-[20px] py-[12px] text-[13px]">
                      {cat.children.map((child) => (
                        <li key={child}>
                          <Link
                            href={`/category/${cat.slug}`}
                            className="flex items-center gap-2 text-[#868686] transition-colors hover:text-[#F03333]"
                          >
                            <span className="text-[10px]">▸</span>
                            <span>{child} (0)</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Filter ($30 - $350) */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Price
        </h3>
        <div className="p-[20px]">
          <input
            type="range"
            min={30}
            max={350}
            step={10}
            value={maxPrice}
            onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#F03333]"
          />
          <div className="mt-2.5 flex items-center justify-between text-[13px]">
            <span>
              Range : <strong className="text-black">$30 - ${maxPrice}</strong>
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer text-[12px] font-medium text-[#F03333] hover:underline"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Color Swatches */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Color
        </h3>
        <div className="flex flex-wrap gap-3 p-[20px]">
          {shopColors.map((c) => {
            const isActive = selectedColor === c.name;
            return (
              <div key={c.name} className="group/color relative">
                <button
                  type="button"
                  onClick={() => onSelectColor(isActive ? "" : c.name)}
                  className={`h-7 w-7 cursor-pointer rounded-full border transition-transform hover:scale-110 ${
                    isActive
                      ? "ring-2 ring-[#F03333] ring-offset-2"
                      : "border-[#dcdcdc]"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={`Filter by ${c.name}`}
                />
                <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2 py-0.5 text-[11px] text-white opacity-0 transition-opacity duration-150 group-hover/color:visible group-hover/color:opacity-100">
                  {c.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Brands
        </h3>
        <ul className="space-y-2.5 p-[20px]">
          <li>
            <button
              type="button"
              onClick={() => onSelectBrand("All")}
              className={`cursor-pointer transition-colors hover:text-[#F03333] ${
                selectedBrand === "All"
                  ? "font-medium text-[#F03333]"
                  : "text-[#636363]"
              }`}
            >
              All Brands
            </button>
          </li>
          {brandsList.map((brand) => {
            const isSelected = selectedBrand === brand.name;
            return (
              <li key={brand.name}>
                <button
                  type="button"
                  onClick={() =>
                    onSelectBrand(isSelected ? "All" : brand.name)
                  }
                  className={`flex w-full cursor-pointer items-center justify-between text-left transition-colors hover:text-[#F03333] ${
                    isSelected
                      ? "font-medium text-[#F03333]"
                      : "text-[#636363]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-3.5 w-3.5 items-center justify-center border ${
                        isSelected
                          ? "border-[#F03333] bg-[#F03333] text-white"
                          : "border-[#cccccc] bg-white"
                      }`}
                    >
                      {isSelected && <span className="text-[9px]">✓</span>}
                    </span>
                    <span>{brand.name}</span>
                  </span>
                  <span className="text-[#999999]">({brand.count})</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Warranty Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Warranty
        </h3>
        <ul className="space-y-2 p-[20px]">
          <li>
            <button
              type="button"
              onClick={() => onSelectWarranty("All")}
              className={`cursor-pointer transition-colors hover:text-[#F03333] ${
                selectedWarranty === "All"
                  ? "font-medium text-[#F03333]"
                  : "text-[#636363]"
              }`}
            >
              All Warranties
            </button>
          </li>
          {shopWarranties.map((w) => {
            const active = selectedWarranty === w;
            return (
              <li key={w}>
                <button
                  type="button"
                  onClick={() => onSelectWarranty(active ? "All" : w)}
                  className={`flex w-full cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#F03333] ${
                    active ? "font-medium text-[#F03333]" : "text-[#636363]"
                  }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center border ${
                      active
                        ? "border-[#F03333] bg-[#F03333] text-white"
                        : "border-[#cccccc] bg-white"
                    }`}
                  >
                    {active && <span className="text-[9px]">✓</span>}
                  </span>
                  <span>{w}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* B2B Minimum Order Quantity (MOQ) Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          B2B Order Qty (MOQ)
        </h3>
        <ul className="space-y-2 p-[20px]">
          {shopMoqOptions.map((opt) => {
            const active = selectedMoq === opt.value;
            return (
              <li key={opt.value}>
                <button
                  type="button"
                  onClick={() => onSelectMoq(opt.value)}
                  className={`flex w-full cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#F03333] ${
                    active ? "font-medium text-[#F03333]" : "text-[#636363]"
                  }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                      active ? "border-[#F03333]" : "border-[#cccccc]"
                    }`}
                  >
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#F03333]" />
                    )}
                  </span>
                  <span>{opt.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Ratings Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Ratings
        </h3>
        <ul className="space-y-2.5 p-[20px]">
          {ratingsList.map((r) => {
            const isSelected = selectedRating === r.stars;
            return (
              <li key={r.stars}>
                <button
                  type="button"
                  onClick={() =>
                    onSelectRating(isSelected ? null : r.stars)
                  }
                  className="flex w-full cursor-pointer items-center justify-between text-left transition-colors hover:text-[#F03333]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-3.5 w-3.5 items-center justify-center border ${
                        isSelected
                          ? "border-[#F03333] bg-[#F03333] text-white"
                          : "border-[#cccccc] bg-white"
                      }`}
                    >
                      {isSelected && <span className="text-[9px]">✓</span>}
                    </span>
                    <span className="flex items-center text-[#ffb800]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill={star <= r.stars ? "currentColor" : "#e5e5e5"}
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </span>
                  </span>
                  <span className="text-[#999999]">({r.count})</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Feature Products */}
      {showFeaturedProducts && (
        <div className="rounded-[4px] border border-[#ebebeb] bg-white">
          <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
            Feature Product
          </h3>
          <ul className="space-y-4 p-[20px]">
            {featuredProducts.map((p) => (
              <li key={p.id}>
                <Link href={p.href} className="group flex items-center gap-3">
                  <img
                    src={p.frontImage}
                    alt={p.title}
                    className="h-16 w-16 shrink-0 border border-[#ebebeb] object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium text-[#0066cc] transition-colors group-hover:text-[#F03333]">
                      {p.title}
                    </p>
                    <div className="mt-0.5 text-[13px]">
                      {p.originalPrice ? (
                        <span className="font-medium text-[#FF0404]">
                          {p.price}
                        </span>
                      ) : (
                        <span className="font-medium text-black">{p.price}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
