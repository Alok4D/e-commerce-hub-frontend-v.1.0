"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { mapBackendProductToDealCard } from "../_lib/storefrontMappers";
import DigicDealCard from "./digic-deals/DigicDealCard";
import {
  digicDealsProducts,
  type DigicDealProduct,
} from "./digic-deals/digicDealsData";

type TopSalesTabKey = "audio-video" | "gaming" | "headphone";

const TOP_SALES_TABS: Array<{
  key: TopSalesTabKey;
  label: string;
  matchCategories: string[];
}> = [
  {
    key: "audio-video",
    label: "Audio & Video",
    matchCategories: ["audio & video", "audio", "tv", "speaker", "speakers"],
  },
  {
    key: "gaming",
    label: "Gaming",
    matchCategories: ["game & video", "gaming", "computer & laptop"],
  },
  {
    key: "headphone",
    label: "Headphone",
    matchCategories: ["headphone", "headphones", "accessories"],
  },
];

interface ElehausNewTopSalesSectionProps {
  sections?: {
    deals?: BackendProduct[];
    latest?: BackendProduct[];
    topRating?: BackendProduct[];
    bestSelling?: BackendProduct[];
    laptops?: BackendProduct[];
    mobiles?: BackendProduct[];
    tvTheater?: BackendProduct[];
    hotAccessories?: BackendProduct[];
  };
}

export default function ElehausNewTopSalesSection({
  sections,
}: ElehausNewTopSalesSectionProps) {
  const [activeTab, setActiveTab] = useState<TopSalesTabKey>("audio-video");
  const [slideIndex, setSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(5);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w >= 1700) setSlidesToShow(6);
      else if (w >= 1400) setSlidesToShow(5);
      else if (w >= 1200) setSlidesToShow(4);
      else if (w >= 768) setSlidesToShow(3);
      else if (w >= 480) setSlidesToShow(2);
      else setSlidesToShow(1);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  // Deduplicate all available storefront products so every tab stays populated from live DB
  const allCatalogCards = useMemo<DigicDealProduct[]>(() => {
    if (!sections) return digicDealsProducts;
    const rawPool = [
      ...(sections.bestSelling || []),
      ...(sections.latest || []),
      ...(sections.topRating || []),
      ...(sections.deals || []),
      ...(sections.hotAccessories || []),
      ...(sections.tvTheater || []),
      ...(sections.laptops || []),
      ...(sections.mobiles || []),
    ];
    if (rawPool.length === 0) return digicDealsProducts;

    const seen = new Set<string>();
    const unique: DigicDealProduct[] = [];
    for (const p of rawPool) {
      if (!p?._id || seen.has(p._id)) continue;
      seen.add(p._id);
      unique.push(mapBackendProductToDealCard(p));
    }
    return unique.length > 0 ? unique : digicDealsProducts;
  }, [sections]);

  const tabProducts = useMemo(() => {
    const tabMeta =
      TOP_SALES_TABS.find((t) => t.key === activeTab) ?? TOP_SALES_TABS[0];
    const matched = allCatalogCards.filter((item) => {
      const cat = (item.category || "").toLowerCase();
      const title = (item.title || "").toLowerCase();
      return tabMeta.matchCategories.some(
        (kw) => cat.includes(kw) || title.includes(kw)
      );
    });
    if (matched.length >= slidesToShow) return matched;
    // Pad with remaining catalog items so the row always fills cleanly
    const matchedIds = new Set(matched.map((m) => m.id));
    const filler = allCatalogCards.filter((p) => !matchedIds.has(p.id));
    return [...matched, ...filler].slice(0, Math.max(8, slidesToShow + 2));
  }, [allCatalogCards, activeTab, slidesToShow]);

  const maxIndex = Math.max(0, tabProducts.length - slidesToShow);
  const clampedIndex = Math.min(slideIndex, maxIndex);

  const handleTabChange = (key: TopSalesTabKey) => {
    if (key === activeTab) return;
    setActiveTab(key);
    setSlideIndex(0);
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-white py-[80px] font-work-sans text-[#3f3f3f] lg:py-[90px] xl:py-[110px]">
      <div className="mx-auto max-w-[1780px] px-[15px]">
        {/* Exact Elehaus Heading + Negative-Margin Right-Aligned Tabs (.product-tab-content) */}
        <h2 className="-mt-2 mb-[32px] text-center text-[24px] font-semibold leading-[1.2] text-[#222222] lg:text-left xl:text-[30px]">
          New Top Sales!
        </h2>

        <div className="product-tab-content">
          <ul
            role="tablist"
            aria-label="New Top Sales categories"
            className="mb-[45px] mt-0 flex flex-wrap items-center justify-center border-b-2 border-[#f0f2f5] md:mb-[60px] lg:-mt-[60px] lg:justify-end"
          >
            {TOP_SALES_TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <li
                  key={tab.key}
                  className="mx-[8px] first:ml-0 last:mr-0 sm:mx-[29px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab.key)}
                    className={`-mb-[2px] cursor-pointer border-b-2 pb-[10px] text-[15px] font-medium transition-all duration-300 md:pb-[15px] md:text-[18px] ${
                      isActive
                        ? "border-[#e73c17] text-black"
                        : "border-transparent text-[#646464] hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Carousel Track with Hover-Only Circular Controls (.swiper-button-style) */}
          <div
            key={activeTab}
            className="group/topsales relative animate-[electroFadeInUp_0.3s_ease-out_forwards]"
          >
            <div className="-mx-[13px] overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  transform: `translate3d(-${
                    (clampedIndex * 100) / slidesToShow
                  }%, 0, 0)`,
                }}
              >
                {tabProducts.map((product) => (
                  <div
                    key={`${activeTab}-${product.id}`}
                    className="shrink-0 px-[13px]"
                    style={{ width: `${100 / slidesToShow}%` }}
                  >
                    <DigicDealCard product={product} />
                  </div>
                ))}
              </div>
            </div>

            {maxIndex > 0 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous New Top Sales products"
                  className="invisible absolute left-[12px] top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cbcbcb] bg-white/85 text-[#888888] opacity-0 transition-all duration-300 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/topsales:visible group-hover/topsales:opacity-100"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next New Top Sales products"
                  className="invisible absolute right-[12px] top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cbcbcb] bg-white/85 text-[#888888] opacity-0 transition-all duration-300 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/topsales:visible group-hover/topsales:opacity-100"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
