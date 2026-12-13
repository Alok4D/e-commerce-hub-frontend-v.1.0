"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { BackendBanner, BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { buildTvSlidesFromBackend } from "../_lib/storefrontMappers";
import DigicDealCard from "./digic-deals/DigicDealCard";
import TvFeaturedProductCard from "./tv-home-theater/TvFeaturedProductCard";
import TvHomeTheaterHeader from "./tv-home-theater/TvHomeTheaterHeader";
import TvQledPromoBanner from "./tv-home-theater/TvQledPromoBanner";
import {
  getTvSlidesByBrand,
  TvBrandTab,
} from "./tv-home-theater/tvHomeTheaterData";

export default function DigicTvHomeTheaterSection({
  products: apiProducts,
  qledBanner,
}: {
  products?: BackendProduct[];
  qledBanner?: BackendBanner;
}) {
  const [activeBrand, setActiveBrand] = useState<TvBrandTab>("Apple");
  const [slideIndex, setSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(2);

  // Pointer drag / swipe support matching Slick Carousel
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateSlides = () => {
      // Matches Digic data-columns="2" data-columns1440="2" data-columns1="1"
      if (window.innerWidth >= 1200) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const slides = useMemo(
    () =>
      apiProducts && apiProducts.length > 0
        ? buildTvSlidesFromBackend(apiProducts, activeBrand)
        : getTvSlidesByBrand(activeBrand),
    [apiProducts, activeBrand]
  );

  const maxSlide = Math.max(0, slides.length - slidesToShow);
  const clampedIndex = Math.min(slideIndex, maxSlide);

  const handleBrandChange = (brand: TvBrandTab) => {
    if (brand === activeBrand) return;
    setActiveBrand(brand);
    setSlideIndex(0);
    setDragOffsetPx(0);
    setIsDragging(false);
  };

  const handlePrev = () => {
    setSlideIndex((prev) => {
      const current = Math.min(prev, maxSlide);
      return current <= 0 ? maxSlide : current - 1;
    });
  };

  const handleNext = () => {
    setSlideIndex((prev) => {
      const current = Math.min(prev, maxSlide);
      return current >= maxSlide ? 0 : current + 1;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    const slideWidth = width / slidesToShow;
    const threshold = Math.min(60, slideWidth * 0.2);

    if (Math.abs(dragOffsetPx) >= threshold) {
      if (dragOffsetPx < 0) {
        setSlideIndex((prev) => Math.min(maxSlide, Math.min(prev, maxSlide) + 1));
      } else {
        setSlideIndex((prev) => Math.max(0, Math.min(prev, maxSlide) - 1));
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

  return (
    <section className="mb-[80px] w-full bg-[#F6F6F6] pt-[50px] pb-[80px] font-poppins text-[13px] text-[#636363] xl:pt-[55px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-[30px] lg:flex-row lg:items-stretch lg:gap-[18px]">
          {/* Left 66.666% Column (.elementor-col-66 -> .bwp_product_list.list-link2) */}
          <div className="min-w-0 w-full lg:w-[66.666%]">
            <TvHomeTheaterHeader
              activeBrand={activeBrand}
              onBrandChange={handleBrandChange}
              onPrev={handlePrev}
              onNext={handleNext}
            />

            {/* Mosaic Product Carousel (item.four 2x2 + item.one tall featured + item.four 2x2) */}
            <div
              key={activeBrand}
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
                className="-mx-[3px] overflow-hidden select-none"
              >
                <div
                  className={`flex items-stretch ${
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
                  {slides.map((slide) => (
                    <div
                      key={slide.id}
                      className="shrink-0"
                      style={{ width: `${100 / slidesToShow}%` }}
                    >
                      {slide.type === "four" ? (
                        <div className="grid h-full grid-cols-2 gap-x-[6px] gap-y-[6px] px-[3px]">
                          {slide.products.map((product) => (
                            <div key={product.id} className="h-full">
                              <DigicDealCard product={product} variant="deals" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-full px-[3px]">
                          <TvFeaturedProductCard product={slide.products[0]} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 33.333% Column (.elementor-col-33 -> QLED 8K Promo Banner) */}
          <div className="w-full lg:w-[33.333%]">
            <TvQledPromoBanner banner={qledBanner} />
          </div>
        </div>
      </div>
    </section>
  );
}
