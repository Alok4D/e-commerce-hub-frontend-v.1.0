"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";

interface Home2Slide {
  id: number;
  image: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  ctaBg: string;
  bgFallback: string;
}

const HOME2_SLIDES: Home2Slide[] = [
  {
    id: 486,
    image: "/images/home2-hero/slider2-1.jpg",
    eyebrow: "GO ON ADVENTURES YOU'VE ONLY DREAM OF",
    titleLine1: "Sony Playstation",
    titleLine2: "Vr Headset",
    description: "",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#5499ff",
    bgFallback: "#0b1026",
  },
  {
    id: 599,
    image: "/images/home2-hero/slider2-2.jpg",
    eyebrow: "IPHONE 12 AND IPHONE 12 MINI",
    titleLine1: "Blast past",
    titleLine2: "fast.",
    description: "Ceramic Shield with four times better drop performance.",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#000000",
    bgFallback: "#fc9200",
  },
  {
    id: 600,
    image: "/images/home2-hero/slider2-3.jpg",
    eyebrow: "APPLE WATCH IS RIGHT FOR YOU",
    titleLine1: "The future of health",
    titleLine2: "is on your wrist.",
    description: "Get up to $185 toward a new Apple Watch",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#f03333",
    bgFallback: "#000000",
  },
];

function splitTitleLines(rawTitle: string): [string, string] {
  if (rawTitle.includes("\n")) {
    const [l1, ...rest] = rawTitle.split("\n");
    return [l1.trim(), rest.join(" ").trim()];
  }
  const words = rawTitle.trim().split(/\s+/);
  if (words.length <= 2) {
    return [words[0] || rawTitle, words.slice(1).join(" ")];
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function HeroHome2Section({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const slides = useMemo<Home2Slide[]>(() => {
    const apiSlides = (banners || []).filter((b) => b.slot === "home2-hero");
    if (apiSlides.length === 0) return HOME2_SLIDES;

    const defaultBgs = ["#5499ff", "#000000", "#f03333"];
    const fallbackCanvas = ["#0b1026", "#fc9200", "#000000"];

    return apiSlides.map((b, idx) => {
      const [titleLine1, titleLine2] = splitTitleLines(
        b.title || "Sony Playstation\nVr Headset"
      );
      return {
        id: idx + 1,
        image: b.image,
        eyebrow: b.accentWord || "NEW ARRIVALS",
        titleLine1,
        titleLine2,
        description: b.subtitle || "",
        ctaLabel: b.ctaLabel || "Learn more",
        ctaHref: b.ctaHref || "/shop",
        ctaBg: b.accentColor || defaultBgs[idx % defaultBgs.length],
        bgFallback: fallbackCanvas[idx % fallbackCanvas.length],
      };
    });
  }, [banners]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);

  const safeIdx = activeIndex % slides.length;

  const goToSlide = useCallback(
    (targetIdx: number) => {
      setActiveIndex((current) => {
        const normalizedCurrent = current % slides.length;
        const normalizedTarget =
          ((targetIdx % slides.length) + slides.length) % slides.length;
        if (normalizedTarget === normalizedCurrent) return current;
        setPrevIndex(normalizedCurrent);
        setTransitionKey((k) => k + 1);
        return normalizedTarget;
      });
    },
    [slides.length]
  );

  // Digic Home 2 Revolution Slider exact 9000ms autoplay
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => {
        const normalizedCurrent = current % slides.length;
        const next = (normalizedCurrent + 1) % slides.length;
        setPrevIndex(normalizedCurrent);
        setTransitionKey((k) => k + 1);
        return next;
      });
    }, 9000);
    return () => clearInterval(timer);
  }, [slides.length, transitionKey]);

  const activeSlide = slides[safeIdx];

  return (
    <section
      className="relative z-10 w-full overflow-hidden font-poppins"
      aria-label="Home 2 Featured Hero Slider"
    >
      {/* Digic Home 2 Slider (#rev_slider_120_1): 1920x506 desktop -> 450px tablet -> 300px mobile */}
      <div
        className="relative h-[300px] w-full overflow-hidden sm:h-[450px] lg:h-[506px]"
        style={{ backgroundColor: activeSlide.bgFallback }}
      >
        {/* Permanently Mounted GPU-Composited Slide Backgrounds — zero remount, zero shake */}
        {slides.map((slide, idx) => {
          const isActive = idx === safeIdx;
          const isPrevious = idx === prevIndex && !isActive;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              style={{
                opacity: isActive || isPrevious ? 1 : 0,
                transition: isActive
                  ? "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                willChange: "opacity",
              }}
              className={`pointer-events-none absolute inset-0 overflow-hidden ${
                isActive ? "z-[12]" : isPrevious ? "z-[10]" : "z-[5]"
              }`}
            >
              <img
                src={slide.image}
                alt={`${slide.titleLine1} ${slide.titleLine2}`.trim()}
                draggable={false}
                style={{
                  transform:
                    isActive || isPrevious
                      ? "translate3d(0, 0, 0) scale3d(1, 1, 1)"
                      : "translate3d(0, 0, 0) scale3d(1.03, 1.03, 1)",
                  transition: isActive
                    ? "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)"
                    : "none",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  willChange: "transform",
                }}
                className="h-full w-full object-cover object-center select-none"
              />
            </div>
          );
        })}

        {/* Foreground Animated Layers (aligned at x:610px on 1920px grid => 355px offset inside 1440px container) */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1780px] items-center px-[15px] sm:pl-12 lg:pl-[300px] xl:pl-[360px]">
          <div
            key={`h2-layers-${activeSlide.id}-${transitionKey}`}
            className="max-w-[560px] pb-4"
          >
            {/* Layer 0: Eyebrow */}
            {activeSlide.eyebrow && (
              <div className="mb-2.5 hidden overflow-hidden min-[480px]:block">
                <p className="animate-rs-h2-eyebrow text-[12px] font-medium uppercase leading-[20px] tracking-normal text-white sm:text-[14px] lg:leading-[25px]">
                  {activeSlide.eyebrow}
                </p>
              </div>
            )}

            {/* Layer 1: Main 2-Line Heading */}
            <div className="overflow-hidden">
              <h2 className="animate-rs-h2-title-inner text-[28px] font-medium leading-[34px] tracking-normal text-white sm:text-[40px] sm:leading-[50px] xl:text-[50px] xl:leading-[60px]">
                {activeSlide.titleLine1}
                {activeSlide.titleLine2 && (
                  <>
                    <br />
                    {activeSlide.titleLine2}
                  </>
                )}
              </h2>
            </div>

            {/* Layer 12: Optional Description on Slides 2 & 3 */}
            {activeSlide.description && (
              <div className="mt-3 hidden overflow-hidden min-[480px]:block">
                <p className="animate-rs-h2-desc-inner text-[14px] font-medium leading-[22px] text-white sm:text-[16px] lg:leading-[25px]">
                  {activeSlide.description}
                </p>
              </div>
            )}

            {/* Layer 11: CTA Pill Button */}
            <div className={activeSlide.description ? "mt-5" : "mt-7"}>
              <div className="animate-rs-h2-btn inline-block">
                <Link
                  href={activeSlide.ctaHref}
                  style={{ backgroundColor: activeSlide.ctaBg }}
                  className="group/btn inline-flex h-[35px] items-center whitespace-nowrap rounded-[25px] pl-[14px] pr-[9px] text-[12px] font-medium leading-[35px] text-white transition-colors duration-200 hover:!bg-[#f03333] hover:brightness-110"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <span className="ml-[7px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover/btn:translate-x-0.5">
                    <svg
                      width="7"
                      height="10"
                      viewBox="0 0 7 10"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1.5 1.25L5.25 5L1.5 8.75"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Digic Home 2 Exact Pagination Dots (.bullet-2: 5x5 white circle -> 22x5 white pill at bottom 30px, aligned with text X) */}
        {slides.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-[20px] z-30 md:bottom-[30px]">
            <div className="mx-auto max-w-[1780px] px-[15px] sm:pl-12 lg:pl-[300px] xl:pl-[360px]">
              <div className="pointer-events-auto inline-flex items-center">
                {slides.map((slide, idx) => {
                  const isSelected = idx === safeIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isSelected ? "true" : undefined}
                      className={`mx-[4px] h-[5px] cursor-pointer rounded-[15px] bg-white transition-all duration-200 ease-out ${
                        isSelected ? "w-[22px]" : "w-[5px] hover:opacity-80"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
