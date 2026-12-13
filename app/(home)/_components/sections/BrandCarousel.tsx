"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendBrand } from "@/lib/feature/catalog/catalogApi";
import { mapBrandsForCarousel } from "../../_lib/storefrontMappers";

interface BrandItem {
  id: string;
  name: string;
  image: string;
  href: string;
}

const DIGIC_HOME11_BRANDS: BrandItem[] = [
  {
    id: "dell",
    name: "Dell",
    image: "/images/digic-brands/brand-dell.png",
    href: "/shop?brand=dell",
  },
  {
    id: "iphone",
    name: "iPhone",
    image: "/images/digic-brands/brand-iphone.png",
    href: "/shop?brand=iphone",
  },
  {
    id: "nokia",
    name: "Nokia",
    image: "/images/digic-brands/brand-nokia.png",
    href: "/shop?brand=nokia",
  },
  {
    id: "realme",
    name: "Realme",
    image: "/images/digic-brands/brand-realme.png",
    href: "/shop?brand=realme",
  },
  {
    id: "samsung",
    name: "Samsung",
    image: "/images/digic-brands/brand-samsung.png",
    href: "/shop?brand=samsung",
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    image: "/images/digic-brands/brand-xiaomi.png",
    href: "/shop?brand=xiaomi",
  },
];

export default function BrandCarousel({
  brands,
}: {
  brands?: BackendBrand[];
}) {
  const mappedBrands = brands ? mapBrandsForCarousel(brands) : [];
  const items = mappedBrands.length > 0 ? mappedBrands : DIGIC_HOME11_BRANDS;

  const [slideIndex, setSlideIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(5);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w >= 1440) setSlidesToShow(5);
      else if (w >= 1024) setSlidesToShow(4);
      else if (w >= 768) setSlidesToShow(3);
      else if (w >= 480) setSlidesToShow(2);
      else setSlidesToShow(1);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  const maxSlide = Math.max(0, items.length - slidesToShow);
  const clampedIndex = Math.min(slideIndex, maxSlide);

  const handlePrev = () => {
    setSlideIndex((prev) => {
      const curr = Math.min(prev, maxSlide);
      return curr <= 0 ? maxSlide : curr - 1;
    });
  };

  const handleNext = () => {
    setSlideIndex((prev) => {
      const curr = Math.min(prev, maxSlide);
      return curr >= maxSlide ? 0 : curr + 1;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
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
    const colWidth = width / slidesToShow;
    const threshold = Math.min(55, colWidth * 0.22);

    if (Math.abs(dragOffsetPx) >= threshold) {
      if (dragOffsetPx < 0) {
        setSlideIndex((prev) =>
          Math.min(maxSlide, Math.min(prev, maxSlide) + 1)
        );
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
    <section className="mb-[80px] w-full bg-white font-poppins">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* .bwp-brand.default2 */}
        <div className="group/brand relative border border-[#dedede] bg-white">
          {/* Hover Prev / Next Arrows (.bwp-brand.default2 .slick-arrow) */}
          {maxSlide > 0 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous brands"
                className="invisible absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center bg-transparent text-[#a3a3a3] opacity-0 transition-all duration-200 hover:text-[#f03333] group-hover/brand:visible group-hover/brand:opacity-100 xl:-left-[30px]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next brands"
                className="invisible absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center bg-transparent text-[#a3a3a3] opacity-0 transition-all duration-200 hover:text-[#f03333] group-hover/brand:visible group-hover/brand:opacity-100 xl:-right-[30px]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </>
          )}

          {/* Horizontal Brand Carousel (.slider.slick-carousel -> .slick-list) */}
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
            {/* -mr-[1px] trims the rightmost divider so borders only sit between columns */}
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
                {items.map((brand) => (
                  <div
                    key={brand.id}
                    className="shrink-0"
                    style={{ width: `${100 / slidesToShow}%` }}
                  >
                    <div className="group/item flex items-center justify-center border-r border-[#dedede] py-[15px]">
                      <Link
                        href={brand.href}
                        aria-label={brand.name}
                        className="flex h-[120px] w-full items-center justify-center px-6"
                      >
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-h-[155px] w-auto object-contain transition-transform duration-500 ease-out group-hover/item:scale-110"
                        />
                      </Link>
                    </div>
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
