"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { dealsProducts } from "./deals/dealsData";
import DealProductCard from "./deals/DealProductCard";

export default function DealsOfTheDay() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(7);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Responsive slidesToShow matching Electro home-v7 breakpoints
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

  // Countdown timer
  useEffect(() => {
    setSecondsLeft(12 * 3600 + 45 * 60 + 30);
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const maxIndex = Math.max(0, dealsProducts.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);
  const totalDots = maxIndex + 1;

  return (
    <section className="w-full bg-white py-6 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-center border-b border-[#ebebeb] pb-2 md:flex-nowrap">
          <h3 className="relative pb-2.5 text-[22px] font-normal text-[#333e48] after:absolute after:bottom-[-9px] after:left-0 after:h-[2px] after:w-full after:bg-[#FED700]">
            Deals of The Day
          </h3>

          {/* Countdown Pill */}
          <div className="mt-2 w-full border-t border-[#ebebeb] pt-2 md:ml-8 md:mt-0 md:w-auto md:border-t-0 md:pt-0">
            <div className="inline-flex h-[33px] items-center rounded-full bg-[#FED700] px-5 text-[14px] font-bold text-[#333e48]">
              <span className="mr-1.5">Ends in:</span>
              <span className="tabular-nums">
                {hours} : {minutes} : {seconds}
              </span>
            </div>
          </div>

          <Link
            href="/shop"
            className="mt-2 inline-flex items-center gap-1 text-[13.5px] text-[#555555] transition-colors hover:text-[#333e48] md:ml-auto md:mt-0"
          >
            <span>Go to Daily Deals Section</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Product Carousel */}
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

        {/* Pagination Dots */}
        {totalDots > 1 && (
          <div className="mt-2 flex items-center justify-center gap-2">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to deals slide ${idx + 1}`}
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
