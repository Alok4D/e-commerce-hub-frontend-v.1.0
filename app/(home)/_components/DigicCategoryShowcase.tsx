"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendBanner, BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { buildOrderedShowcaseProducts } from "../_lib/storefrontMappers";
import DigicDealCard from "./digic-deals/DigicDealCard";
import { DigicDealProduct } from "./digic-deals/digicDealsData";

interface DigicCategoryShowcaseProps {
  title: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerImage: string;
  bannerHref?: string;
  banner?: BackendBanner;
  tabs: string[];
  products: DigicDealProduct[];
  apiProducts?: BackendProduct[];
}

export default function DigicCategoryShowcase({
  title,
  bannerTitle,
  bannerSubtitle,
  bannerImage,
  bannerHref = "/shop",
  banner,
  tabs,
  products,
  apiProducts,
}: DigicCategoryShowcaseProps) {
  const effectiveBannerTitle = banner?.title || bannerTitle;
  const effectiveBannerSubtitle = banner?.subtitle || bannerSubtitle;
  const effectiveBannerImage = banner?.image || bannerImage;
  const effectiveBannerHref = banner?.ctaHref || bannerHref;

  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(5);

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w >= 1700) setSlidesToShow(5);
      else if (w >= 1400) setSlidesToShow(4);
      else if (w >= 1024) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const orderedProducts = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      return buildOrderedShowcaseProducts(apiProducts, tabs, activeTab);
    }
    const tabIndex = tabs.indexOf(activeTab);
    return [
      ...products.slice(tabIndex % products.length),
      ...products.slice(0, tabIndex % products.length),
    ];
  }, [apiProducts, products, tabs, activeTab]);

  const maxIndex = Math.max(0, orderedProducts.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  return (
    <section className="mb-[30px] w-full bg-white font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1780px] px-[15px]">
        {/* Top Row: Section Title (.title-block-2: 24px Poppins #000000) + Brand Tabs + 21x21 Arrows */}
        <div className="mb-[25px] flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb]">
          <h2 className="relative inline-block pb-[10px] text-[24px] font-medium leading-[34px] text-black before:absolute before:bottom-[-1px] before:left-0 before:h-[3px] before:w-full before:bg-[#F03333]">
            {title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 pb-[6px] sm:gap-6">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] sm:gap-x-6">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <li key={tab}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(tab);
                        setActiveIndex(0);
                      }}
                      className={`cursor-pointer rounded-full px-3.5 py-0.5 transition-colors ${
                        isActive
                          ? "border border-dashed border-[#F03333] font-medium text-[#F03333]"
                          : "border border-transparent text-[#636363] hover:text-[#F03333]"
                      }`}
                    >
                      {tab}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* 21x21 Square Prev/Next Arrows */}
            <div className="flex items-center gap-[5px]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
                }
                aria-label={`Previous ${title}`}
                className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
                }
                aria-label={`Next ${title}`}
                className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Left Banner (264px) + Right Carousel matched to New Top Sales! card width (~270px) & 26px gap */}
        <div className="flex flex-col gap-[26px] lg:flex-row lg:items-stretch">
          {/* Left Vertical Banner (.bwp-widget-banner.layout-4: 264x387) */}
          <div className="group relative w-full shrink-0 overflow-hidden bg-[#f5f5f5] lg:w-[264px]">
            <Link href={effectiveBannerHref} className="block h-full">
              <img
                src={effectiveBannerImage}
                alt={effectiveBannerTitle}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>

            <div className="pointer-events-none absolute left-0 top-[50px] w-full px-[15px] text-center">
              <h3 className="mb-[2px] text-[20px] font-medium uppercase leading-[1.2] text-black">
                {effectiveBannerTitle}
              </h3>
              <div className="mb-[12px] text-[13px] text-[#636363]">
                {effectiveBannerSubtitle}
              </div>
              <Link
                href={effectiveBannerHref}
                className="group/btn pointer-events-auto inline-flex h-[28px] items-center rounded-[15px] bg-white px-[10px] text-[12px] font-medium text-black transition-all duration-200 hover:bg-[#F03333] hover:text-white"
              >
                <span>Shop now</span>
                <span className="ml-[5px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F03333] text-white transition-all duration-200 group-hover/btn:bg-white group-hover/btn:text-[#F03333]">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Product Cards Carousel using DigicDealCard */}
          <div className="min-w-0 flex-1">
            <div className="-mx-[13px] h-full overflow-hidden">
              <div
                className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  transform: `translate3d(-${(clampedIndex * 100) / slidesToShow}%, 0, 0)`,
                }}
              >
                {orderedProducts.map((product) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}
