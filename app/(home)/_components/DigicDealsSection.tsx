"use client";

import { useState, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import { mapBackendProductToDealCard } from "../_lib/storefrontMappers";
import { digicDealsProducts } from "./digic-deals/digicDealsData";
import DigicDealCard from "./digic-deals/DigicDealCard";

export default function DigicDealsSection({
  products: apiProducts,
}: {
  products?: BackendProduct[];
}) {
  const dealsList = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      return apiProducts.map(mapBackendProductToDealCard);
    }
    return digicDealsProducts;
  }, [apiProducts]);

  const initialSeconds = useMemo(() => {
    const dealExpiry = apiProducts?.find((p) => p.dealEndsAt)?.dealEndsAt;
    if (dealExpiry) {
      const diff = Math.floor((new Date(dealExpiry).getTime() - Date.now()) / 1000);
      if (diff > 60) return diff;
    }
    return 2 * 86400 + 14 * 3600 + 35 * 60 + 20;
  }, [apiProducts]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w >= 1200) setSlidesToShow(4);
      else if (w >= 992) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [initialSeconds]);

  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, "0");
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const maxIndex = Math.max(0, dealsList.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const countdownUnits = [
    { value: days, label: "DAYS" },
    { value: hours, label: "HOURS" },
    { value: mins, label: "MINS" },
    { value: secs, label: "SECS" },
  ];

  return (
    <section
      className="mb-[75px] w-full bg-cover bg-center bg-no-repeat pb-[80px] pl-[30px] pr-[23px] pt-[80px] font-poppins text-[13px] text-[#636363]"
      style={{ backgroundImage: "url('/images/digic-deals/bg-deals.jpg')" }}
    >
      <div className="mx-auto max-w-[1417px]">
        <div className="flex flex-col items-stretch gap-[7px] lg:flex-row">
          {/* Left Red Countdown Card (23% width on desktop, inner max-w-[210px] centered) */}
          <div className="flex w-full shrink-0 flex-col justify-center bg-[#F03333] px-6 py-12 text-white lg:w-[23%]">
            <div className="mx-auto w-full max-w-[210px]">
              <h2 className="text-[36px] font-semibold leading-[1.0] tracking-[-0.01em] text-white">
                Deal of the days.
              </h2>

              <p className="mt-6 text-[13px] font-normal text-white">
                Hurry up! Offer ends in:
              </p>

              {/* 4 White Circular Countdown Badges (45x45, 16px Poppins #000000) */}
              <div className="mt-5 grid grid-cols-4 gap-2">
                {countdownUnits.map((unit) => (
                  <div key={unit.label} className="flex flex-col items-center">
                    <div className="mb-[5px] flex h-[45px] w-[45px] items-center justify-center rounded-full bg-white text-[16px] font-normal tabular-nums text-black shadow-sm">
                      {unit.value}
                    </div>
                    <span className="text-[10px] font-medium tracking-wider text-white">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Product Carousel (77% width on desktop) */}
          <div className="group/carousel relative min-w-0 flex-1">
            <div className="-mx-[3.5px] h-full overflow-hidden">
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${(clampedIndex * 100) / slidesToShow}%)`,
                }}
              >
                {dealsList.map((product) => (
                  <div
                    key={product.id}
                    className="shrink-0 px-[3.5px]"
                    style={{ width: `${100 / slidesToShow}%` }}
                  >
                    <DigicDealCard product={product} />
                  </div>
                ))}
              </div>
            </div>

            {/* Hover-Only Left & Right Chevron Arrows (exact template.css .bwp_product_list.slider2 .slick-arrow) */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous deals"
              className="invisible absolute left-[-54px] top-[calc(50%-24px)] z-20 hidden cursor-pointer p-1 text-white opacity-0 transition-all duration-300 ease-in-out hover:text-[#F03333] group-hover/carousel:visible group-hover/carousel:opacity-100 lg:block"
            >
              <ChevronLeft strokeWidth={0.75} className="h-12 w-12" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next deals"
              className="invisible absolute right-[-46px] top-[calc(50%-24px)] z-20 hidden cursor-pointer p-1 text-white opacity-0 transition-all duration-300 ease-in-out hover:text-[#F03333] group-hover/carousel:visible group-hover/carousel:opacity-100 lg:block"
            >
              <ChevronRight strokeWidth={0.75} className="h-12 w-12" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
