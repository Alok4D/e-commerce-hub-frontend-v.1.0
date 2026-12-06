"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  shopCategories,
  shopBrands,
  shopColors,
  shopProducts,
} from "./shopData";

interface ShopSidebarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  selectedColor: string;
  onSelectColor: (color: string) => void;
  maxPrice: number;
  onChangeMaxPrice: (price: number) => void;
  onResetFilters: () => void;
}

export default function ShopSidebar({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  selectedColor,
  onSelectColor,
  maxPrice,
  onChangeMaxPrice,
  onResetFilters,
}: ShopSidebarProps) {
  const [expandedCat, setExpandedCat] = useState<string | null>("Accessories");

  const featuredProducts = shopProducts.slice(0, 3);

  return (
    <aside className="w-full shrink-0 space-y-8 font-poppins text-[13px] text-[#636363] lg:w-[328px]">
      {/* Categories Widget (exact 328x41 header, 14px uppercase #000000, padding 10px 20px) */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Categories
        </h3>
        <ul className="divide-y divide-[#ebebeb]">
          <li>
            <button
              type="button"
              onClick={() => onSelectCategory("All")}
              className={`flex w-full cursor-pointer items-center justify-between px-[20px] py-[11px] text-left transition-colors hover:text-[#F03333] ${
                selectedCategory === "All"
                  ? "font-medium text-[#F03333]"
                  : "text-[#636363]"
              }`}
            >
              <span>All Categories</span>
              <span className="text-[#999999]">({shopProducts.length})</span>
            </button>
          </li>
          {shopCategories.map((cat) => {
            const isExpanded = expandedCat === cat.name;
            const isSelected = selectedCategory === cat.name;
            return (
              <li key={cat.name}>
                <div className="flex items-center justify-between px-[20px] py-[11px]">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className={`cursor-pointer text-left transition-colors hover:text-[#F03333] ${
                      isSelected ? "font-medium text-[#F03333]" : "text-[#636363]"
                    }`}
                  >
                    {cat.name}{" "}
                    <span className="text-[#999999]">({cat.count})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCat(isExpanded ? null : cat.name)
                    }
                    aria-label={`Toggle ${cat.name}`}
                    className="cursor-pointer p-1 text-[#636363] hover:text-black"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <ul className="space-y-2 border-t border-[#ebebeb] px-[20px] py-[12px] text-[13px]">
                    {cat.children.map((child) => (
                      <li key={child}>
                        <button
                          type="button"
                          onClick={() => onSelectCategory(cat.name)}
                          className="flex cursor-pointer items-center gap-2 text-[#868686] transition-colors hover:text-[#F03333]"
                        >
                          <span className="text-[10px]">▸</span>
                          <span>{child} (0)</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Price
        </h3>
        <div className="p-[20px]">
        <input
          type="range"
          min={50}
          max={400}
          step={10}
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          className="w-full cursor-pointer accent-[#F03333]"
        />
        <div className="mt-2.5 flex items-center justify-between text-[13px]">
          <span>
            Range: <strong className="text-black">$50 — ${maxPrice}</strong>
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
        <div className="flex flex-wrap gap-2.5 p-[20px]">
          {shopColors.map((c) => {
            const isActive = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() => onSelectColor(isActive ? "" : c.name)}
                className={`h-7 w-7 cursor-pointer rounded-full border transition-transform hover:scale-110 ${
                  isActive
                    ? "ring-2 ring-[#F03333] ring-offset-2"
                    : "border-[#dcdcdc]"
                }`}
                style={{ backgroundColor: c.hex }}
                aria-label={`Filter by ${c.name}`}
              />
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Brands
        </h3>
        <ul className="space-y-2 p-[20px]">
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
          {shopBrands.map((brand) => (
            <li key={brand}>
              <button
                type="button"
                onClick={() => onSelectBrand(brand)}
                className={`cursor-pointer transition-colors hover:text-[#F03333] ${
                  selectedBrand === brand
                    ? "font-medium text-[#F03333]"
                    : "text-[#636363]"
                }`}
              >
                {brand}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Feature Products */}
      <div className="rounded-[4px] border border-[#ebebeb] bg-white">
        <h3 className="border-b border-[#ebebeb] bg-[#f7f7f7] px-[20px] py-[10px] text-[14px] font-medium uppercase text-black">
          Feature Product
        </h3>
        <ul className="space-y-4 p-[20px]">
          {featuredProducts.map((p) => (
            <li key={p.id} className="flex items-center gap-3">
              <img
                src={p.frontImage}
                alt={p.title}
                className="h-16 w-16 shrink-0 border border-[#ebebeb] object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-[#0066cc]">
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
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
