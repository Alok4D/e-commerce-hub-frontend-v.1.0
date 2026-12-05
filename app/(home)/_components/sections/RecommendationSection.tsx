"use client";

import React, { useState, useEffect } from "react";
import DealProductCard from "../deals/DealProductCard";
import { dealsProducts } from "../deals/dealsData";

export default function RecommendationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(7);

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w >= 1400) setSlidesToShow(7);
      else if (w >= 1200) setSlidesToShow(5);
      else if (w >= 992) setSlidesToShow(4);
      else if (w >= 554) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, dealsProducts.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);
  const totalDots = maxIndex + 1;

  return (
    <section className="w-full bg-white py-6 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#ebebeb]">
          <h3 className="relative inline-block pb-2.5 text-[22px] font-normal text-[#333e48] after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#FED700]">
            Recommendation For You
          </h3>
        </div>

        <div className="overflow-hidden px-1 pb-4 pt-4">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(clampedIndex * 100) / slidesToShow}%)`,
            }}
          >
            {dealsProducts.map((product) => (
              <div
                key={product.id}
                className="shrink-0"
                style={{ width: `${100 / slidesToShow}%` }}
              >
                <DealProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {totalDots > 1 && (
          <div className="mt-2 flex items-center justify-center gap-2">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to recommendation slide ${idx + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  clampedIndex === idx
                    ? "w-6 bg-[#FED700]"
                    : "w-2 bg-[#c8cdd2] hover:bg-[#9aa1a8]"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
