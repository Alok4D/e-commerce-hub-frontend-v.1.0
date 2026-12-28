"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { mapBackendProductToDealCard } from "../_lib/storefrontMappers";
import DigicDealCard from "./digic-deals/DigicDealCard";
import TabProductsHeader from "./tab-products/TabProductsHeader";
import {
  TabProductKey,
  tabProductsByKey,
} from "./tab-products/tabProductsData";

export default function DigicTabProductsSection({
  latest,
  topRating,
  bestSelling,
}: {
  latest?: BackendProduct[];
  topRating?: BackendProduct[];
  bestSelling?: BackendProduct[];
}) {
  const [activeTab, setActiveTab] = useState<TabProductKey>("latest");
  const [slideIndex, setSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(6);

  // Pointer drag / swipe support matching Slick Carousel
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateColumns = () => {
      const w = window.innerWidth;
      if (w >= 1400) setSlidesToShow(6);
      else if (w >= 1200) setSlidesToShow(5);
      else if (w >= 1024) setSlidesToShow(4);
      else if (w >= 768) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  const products = useMemo(() => {
    const map: Record<TabProductKey, BackendProduct[] | undefined> = {
      latest,
      rating: topRating,
      bestselling: bestSelling,
    };
    const raw = map[activeTab];
    if (raw && raw.length > 0) {
      return raw.map(mapBackendProductToDealCard);
    }
    return tabProductsByKey[activeTab];
  }, [activeTab, latest, topRating, bestSelling]);
  const maxSlide = Math.max(0, products.length - slidesToShow);
  const clampedIndex = Math.min(slideIndex, maxSlide);

  const handleTabChange = (nextTab: TabProductKey) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);
    setSlideIndex(0);
    setDragOffsetPx(0);
    setIsDragging(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore right-clicks or interactive buttons inside cards
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;

    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      didDragRef.current = true;
    }
    setDragOffsetPx(deltaX);
  };

  const finishDrag = () => {
    if (!isDragging || dragStartXRef.current === null) return;
    const width = viewportRef.current?.clientWidth || 1;
    const cardWidth = width / slidesToShow;
    const threshold = Math.min(60, cardWidth * 0.22);

    if (Math.abs(dragOffsetPx) >= threshold) {
      const movedCards = Math.max(
        1,
        Math.round(Math.abs(dragOffsetPx) / cardWidth)
      );
      if (dragOffsetPx < 0) {
        setSlideIndex((prev) => Math.min(maxSlide, Math.min(prev, maxSlide) + movedCards));
      } else {
        setSlideIndex((prev) => Math.max(0, Math.min(prev, maxSlide) - movedCards));
      }
    }

    dragStartXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
    }
  };

  const dotCount = maxSlide + 1;

  return (
    <section className="mb-[70px] w-full bg-white font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1780px] px-[15px]">
        {/* Centered Filter Tabs: Latest Products | Top Rating | Best Selling */}
        <TabProductsHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* Horizontal Product Slider (.content-product-list -> .slick-list) */}
        <div
          key={activeTab}
          className="animate-[electroFadeInUp_0.35s_ease-out_forwards]"
        >
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
            onClickCapture={handleClickCapture}
            onDragStart={(e) => e.preventDefault()}
            className="overflow-hidden select-none"
          >
            {/* -mr-[1px] hides the rightmost vertical border so dividers only sit between columns */}
            <div className="-mr-[1px]">
              <div
                className={`flex ${
                  isDragging
                    ? "cursor-grabbing transition-none"
                    : "transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                }`}
                style={{
                  transform: `translate3d(calc(-${
                    (clampedIndex * 100) / slidesToShow
                  }% + ${dragOffsetPx}px), 0, 0)`,
                }}
              >
                {products.map((product) => (
                  <div
                    key={`${activeTab}-${product.id}`}
                    className="shrink-0"
                    style={{ width: `${100 / slidesToShow}%` }}
                  >
                    <DigicDealCard product={product} variant="showcase" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exact Digic Slick Dots (ul.slick-dots) */}
          {dotCount > 1 && (
            <ul
              role="tablist"
              aria-label="Product slider pagination"
              className="mt-[28px] flex items-center justify-center gap-[10px]"
            >
              {Array.from({ length: dotCount }).map((_, idx) => {
                const isActive = idx === clampedIndex;
                return (
                  <li key={idx} className="flex items-center">
                    <button
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setSlideIndex(idx)}
                      className="flex cursor-pointer items-center justify-center py-1.5"
                    >
                      <span
                        className={`block h-[5px] transition-all duration-300 ${
                          isActive
                            ? "w-[20px] rounded-[20px] bg-[#f03333]"
                            : "w-[5px] rounded-full bg-[#d4d4d4] hover:bg-[#999999]"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
