"use client";

import React, { useState, useMemo } from "react";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { mapBackendProductToHotAccessory } from "../_lib/storefrontMappers";
import {
  hotAccessoriesProducts,
  HotAccessoryTab,
  HotAccessoryProduct,
} from "./hot-accessories/hotAccessoriesData";
import HotAccessoriesHeader from "./hot-accessories/HotAccessoriesHeader";
import HotAccessoryCard from "./hot-accessories/HotAccessoryCard";

const ITEMS_PER_PAGE = 8; // 4 columns x 2 stacked items per slide matching Digic Home 2

export default function HotAccessoriesSection({
  products: apiProducts,
}: {
  products?: BackendProduct[];
}) {
  const [activeTab, setActiveTab] = useState<HotAccessoryTab>("Top 100");
  const [pageIndex, setPageIndex] = useState(0);

  const sourceList = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      return apiProducts.map((p, idx) => mapBackendProductToHotAccessory(p, idx));
    }
    return hotAccessoriesProducts;
  }, [apiProducts]);

  const filteredProducts = useMemo(() => {
    const tagged = sourceList.filter((item) => item.tabs.includes(activeTab));
    return tagged.length > 0 ? tagged : sourceList;
  }, [sourceList, activeTab]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePageIndex = pageIndex >= totalPages ? 0 : pageIndex;

  const visibleProducts = filteredProducts.slice(
    safePageIndex * ITEMS_PER_PAGE,
    safePageIndex * ITEMS_PER_PAGE + ITEMS_PER_PAGE,
  );

  // Group into 4 columns with 2 vertically stacked items each (matching .item-product > 2x .items)
  const columns: HotAccessoryProduct[][] = [];
  for (let i = 0; i < visibleProducts.length; i += 2) {
    columns.push(visibleProducts.slice(i, i + 2));
  }

  const handleTabChange = (tab: HotAccessoryTab) => {
    setActiveTab(tab);
    setPageIndex(0);
  };

  const handlePrev = () => {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  return (
    <section className="w-full bg-white py-10 font-poppins text-[#636363]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <HotAccessoriesHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onPrev={handlePrev}
          onNext={handleNext}
          canSlide={totalPages > 1}
        />

        <div className="-mx-[15px] grid grid-cols-1 divide-y divide-[#ebebeb] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {columns.map((colItems, colIdx) => (
            <div key={colIdx} className="space-y-5 px-[15px]">
              {colItems.map((product) => (
                <HotAccessoryCard key={product.id} product={product} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
