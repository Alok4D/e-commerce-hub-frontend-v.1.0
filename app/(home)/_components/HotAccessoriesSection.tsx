"use client";

import React, { useState, useMemo } from "react";
import {
  hotAccessoriesProducts,
  HotAccessoryTab,
} from "./hot-accessories/hotAccessoriesData";
import HotAccessoriesHeader from "./hot-accessories/HotAccessoriesHeader";
import HotAccessoryCard from "./hot-accessories/HotAccessoryCard";

const ITEMS_PER_PAGE = 8; // 4 columns x 2 rows per slide matching Digic Home 2

export default function HotAccessoriesSection() {
  const [activeTab, setActiveTab] = useState<HotAccessoryTab>("Top 100");
  const [pageIndex, setPageIndex] = useState(0);

  const filteredProducts = useMemo(
    () =>
      hotAccessoriesProducts.filter((item) => item.tabs.includes(activeTab)),
    [activeTab],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePageIndex = pageIndex >= totalPages ? 0 : pageIndex;

  const visibleProducts = filteredProducts.slice(
    safePageIndex * ITEMS_PER_PAGE,
    safePageIndex * ITEMS_PER_PAGE + ITEMS_PER_PAGE,
  );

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
    <section className="w-full bg-white py-10 font-poppins">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <HotAccessoriesHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onPrev={handlePrev}
          onNext={handleNext}
          canSlide={totalPages > 1}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            <HotAccessoryCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
