"use client";

import React, { useState, useEffect } from "react";
import { heroSlides } from "./heroData";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="relative flex min-h-[300px] items-center overflow-hidden bg-gradient-to-r from-[#eff4f7] via-[#edf4f8] to-[#e6f2f7] xl:h-[348px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {heroSlides.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              className="grid h-full w-full shrink-0 grid-cols-1 items-center gap-4 px-6 py-6 sm:grid-cols-2 sm:px-10 md:px-12 xl:py-0"
            >
              {/* Slide Text */}
              <div className="z-10">
                <h1
                  key={`title-${slide.id}-${isActive ? activeSlide : "idle"}`}
                  className={`text-[38px] font-light leading-[1.02] tracking-[-0.02em] text-[#333e48] sm:text-[48px] lg:text-[56px] ${
                    isActive ? slide.textAnim : "opacity-0"
                  }`}
                >
                  {slide.titleTop}
                  <span className="block">{slide.titleBottom}</span>
                </h1>
                <p
                  key={`sub-${slide.id}-${isActive ? activeSlide : "idle"}`}
                  style={{ animationDelay: "200ms" }}
                  className={`mt-2.5 text-[13px] font-bold tracking-[0.01em] text-[#333e48] sm:text-[15px] ${
                    isActive ? slide.textAnim : "opacity-0"
                  }`}
                >
                  {slide.subtitle}
                </p>
                <div
                  key={`price-${slide.id}-${isActive ? activeSlide : "idle"}`}
                  style={{ animationDelay: "300ms" }}
                  className={`mt-4 ${isActive ? slide.textAnim : "opacity-0"}`}
                >
                  <span className="block text-[12px] uppercase text-[#333e48]">
                    {slide.priceLabel}
                  </span>
                  <div className="text-[40px] font-bold leading-none text-[#333e48] sm:text-[50px]">
                    {slide.price}
                  </div>
                </div>
              </div>

              {/* Slide Image */}
              <div className="flex h-full items-end justify-center">
                <img
                  key={`img-${slide.id}-${isActive ? activeSlide : "idle"}`}
                  style={{ animationDelay: "400ms" }}
                  src={slide.image}
                  alt={slide.alt}
                  className={`max-h-[260px] w-auto object-contain sm:max-h-[300px] xl:max-h-[340px] ${
                    isActive ? slide.imageAnim : "opacity-0"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-5 left-6 z-20 flex items-center gap-2 sm:left-10 md:left-12">
        {heroSlides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
              activeSlide === idx
                ? "w-6 bg-[#FED700]"
                : "w-2 bg-[#c8cdd2] hover:bg-[#9aa1a8]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
