"use client";

import React, { useEffect, useState } from "react";
import type { BackendBrand } from "@/lib/feature/catalog/catalogApi";

const FALLBACK_BRAND_LOGOS = [
  { id: "brand-1", image: "/images/elehaus-brands/1.png", alt: "Prestige" },
  { id: "brand-2", image: "/images/elehaus-brands/2.png", alt: "Oceandor" },
  { id: "brand-3", image: "/images/elehaus-brands/3.png", alt: "Prestiges" },
  { id: "brand-4", image: "/images/elehaus-brands/4.png", alt: "Shopname" },
  { id: "brand-5", image: "/images/elehaus-brands/5.png", alt: "Retrobrand" },
  { id: "brand-6", image: "/images/elehaus-brands/6.png", alt: "Prestige" },
  { id: "brand-7", image: "/images/elehaus-brands/7.png", alt: "Oceandor" },
];

function ElehausArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 1024 1024"
      fill="currentColor"
      aria-hidden="true"
      className="h-[14px] w-[14px]"
    >
      <g transform="translate(0, 960) scale(1, -1)">
        <path d="M752.145 960c8.68457 0 17.5723 -3.43359 24.2373 -10.0986c13.3301 -13.3301 13.3301 -35.1436 0 -48.4736l-456.256 -456.458l449.591 -449.591c13.3301 -13.3301 13.3301 -35.1436 0 -48.4736c-13.3301 -13.33 -35.1426 -13.3301 -48.4727 0l-473.827 473.827 c-13.3301 13.3301 -13.3301 35.1436 0 48.4736l480.492 480.694c6.66504 6.66504 15.5518 10.0986 24.2363 10.0986z" />
      </g>
    </svg>
  );
}

function ElehausArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 1024 1024"
      fill="currentColor"
      aria-hidden="true"
      className="h-[14px] w-[14px]"
    >
      <g transform="translate(0, 960) scale(1, -1)">
        <path d="M271.653 -63.1924c-8.68457 0 -17.5732 3.43262 -24.2383 10.0977c-13.3301 13.3301 -13.3301 35.1436 0 48.4736l456.256 456.458l-449.591 449.591c-13.3301 13.3301 -13.3301 35.1436 0 48.4736c13.3301 13.33 35.1436 13.3301 48.4736 0l473.827 -473.827 c13.3301 -13.3301 13.3301 -35.1426 0 -48.4727l-480.492 -480.694c-6.66504 -6.66504 -15.5518 -10.0986 -24.2363 -10.0986z" />
      </g>
    </svg>
  );
}

export default function ElehausBrandLogosSection({
  brands,
}: {
  brands?: BackendBrand[];
}) {
  const items =
    brands && brands.length > 0
      ? brands.map((b) => ({ id: b._id, image: b.logo, alt: b.name }))
      : FALLBACK_BRAND_LOGOS;

  const [slidesToShow, setSlidesToShow] = useState(7);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w >= 1200) setSlidesToShow(7);
      else if (w >= 992) setSlidesToShow(5);
      else if (w >= 768) setSlidesToShow(4);
      else if (w >= 576) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  const maxSlide = Math.max(0, items.length - slidesToShow);
  const clampedIndex = Math.min(slideIndex, maxSlide);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  return (
    <section
      aria-label="Brand Logos"
      className="w-full bg-white py-[80px] lg:py-[90px] xl:py-[110px]"
    >
      <div className="mx-auto max-w-[1780px] px-[15px]">
        <div className="group/brands relative border border-[#e1e1e1] bg-white">
          <div className="overflow-hidden">
            {/* -mr-[1px] trims the rightmost cell border so it never doubles up */}
            <div className="-mr-[1px]">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  transform: `translate3d(-${
                    (clampedIndex * 100) / slidesToShow
                  }%, 0, 0)`,
                }}
              >
                {items.map((brand) => (
                  <div
                    key={brand.id}
                    className="flex min-h-[134px] shrink-0 items-center justify-center border-r border-[#e1e1e1] px-4"
                    style={{ width: `${100 / slidesToShow}%` }}
                  >
                    <img
                      src={brand.image}
                      width={124}
                      height={79}
                      alt={brand.alt}
                      className="h-auto w-[124px] max-w-full select-none object-contain transition-opacity duration-300 hover:opacity-75"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hover-only Elehaus circular arrows (.swiper-button-style) */}
          {maxSlide > 0 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous brand"
                className="invisible absolute left-[12px] top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cbcbcb] bg-transparent text-[#cbcbcb] opacity-0 transition-all duration-300 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/brands:visible group-hover/brands:opacity-100"
              >
                <ElehausArrowLeftIcon />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next brand"
                className="invisible absolute right-[12px] top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cbcbcb] bg-transparent text-[#cbcbcb] opacity-0 transition-all duration-300 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/brands:visible group-hover/brands:opacity-100"
              >
                <ElehausArrowRightIcon />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
