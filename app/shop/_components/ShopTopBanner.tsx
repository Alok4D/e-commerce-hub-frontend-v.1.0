"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { topCategoryCards } from "./shopData";

interface ShopTopBannerProps {
  onSelectCategory: (category: string) => void;
}

export default function ShopTopBanner({
  onSelectCategory,
}: ShopTopBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w >= 1024) setSlidesToShow(3);
      else if (w >= 640) setSlidesToShow(2);
      else setSlidesToShow(1);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, topCategoryCards.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-8 font-poppins sm:px-6 lg:px-8">
      {/* Main Shop Promo Banner */}
      <div className="mb-8 overflow-hidden">
        <Link href="/shop" className="block overflow-hidden">
          <img
            src="/images/shop/shop-banner.jpg"
            alt="Shop banner"
            className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.01]"
          />
        </Link>
      </div>

      {/* Top Category Cards Carousel */}
      <div className="group/cat relative mb-10">
        <div className="-mx-3 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(clampedIndex * 100) / slidesToShow}%)`,
            }}
          >
            {topCategoryCards.map((card) => (
              <div
                key={card.title}
                className="shrink-0 px-3"
                style={{ width: `${100 / slidesToShow}%` }}
              >
                <div className="group flex h-full items-center gap-5 rounded-[8px] border border-[#ebebeb] bg-white p-5 transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
                  <div className="h-[110px] w-[110px] shrink-0 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="mb-2 text-[16px] font-medium text-black">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(card.title)}
                        className="cursor-pointer text-left transition-colors hover:text-[#F03333]"
                      >
                        {card.title}
                      </button>
                    </h2>

                    <ul className="mb-3 space-y-1 text-[12.5px] text-[#636363]">
                      {card.links.map((sub) => (
                        <li key={sub}>
                          <button
                            type="button"
                            onClick={() => onSelectCategory(card.title)}
                            className="cursor-pointer transition-colors hover:text-[#F03333]"
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectCategory(card.title)}
                      className="group/btn inline-flex h-[28px] cursor-pointer items-center rounded-full border border-[#ebebeb] bg-white pl-[12px] pr-[5px] text-[12px] font-medium text-black transition-all duration-200 hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                    >
                      <span>View more</span>
                      <span className="ml-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F03333] text-white transition-all duration-200 group-hover/btn:bg-white group-hover/btn:text-[#F03333]">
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
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hover Carousel Arrows */}
        <button
          type="button"
          onClick={() =>
            setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
          }
          aria-label="Previous categories"
          className="invisible absolute -left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-black opacity-0 shadow-md transition-all duration-200 hover:border-[#F03333] hover:bg-[#F03333] hover:text-white group-hover/cat:visible group-hover/cat:opacity-100"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() =>
            setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
          }
          aria-label="Next categories"
          className="invisible absolute -right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-black opacity-0 shadow-md transition-all duration-200 hover:border-[#F03333] hover:bg-[#F03333] hover:text-white group-hover/cat:visible group-hover/cat:opacity-100"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
