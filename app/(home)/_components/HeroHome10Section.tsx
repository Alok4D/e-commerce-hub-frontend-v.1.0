"use client";

import Link from "next/link";
import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: number;
  image: string;
  accentWord: string;
  accentColor: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  ctaBg: string;
  ctaText: string;
  cols: number;
  rows: number;
  transitionType: "boxfade" | "edges" | "center";
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero/slider10-1.jpg",
    accentWord: "Sale.",
    accentColor: "#ffe401",
    titleLine1: "Appliances",
    titleLine2: "Presidents\u2019 Day",
    subtitle: "Create comfort and style with new kitchen and laundry appliance",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#ffe401",
    ctaText: "#000000",
    cols: 7,
    rows: 4,
    transitionType: "boxfade",
  },
  {
    id: 2,
    image: "/images/hero/slider10-2.jpg",
    accentWord: "Hot.",
    accentColor: "#ff3c01",
    titleLine1: "Appliances",
    titleLine2: "Presidents\u2019 Day",
    subtitle: "Create comfort and style with new kitchen and laundry appliance",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#ff3c01",
    ctaText: "#ffffff",
    cols: 12,
    rows: 2,
    transitionType: "edges",
  },
  {
    id: 3,
    image: "/images/hero/slider10-3.jpg",
    accentWord: "Best.",
    accentColor: "#336adb",
    titleLine1: "Appliances",
    titleLine2: "Presidents\u2019 Day",
    subtitle: "Create comfort and style with new kitchen and laundry appliance",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    ctaBg: "#336adb",
    ctaText: "#ffffff",
    cols: 3,
    rows: 3,
    transitionType: "center",
  },
];

function buildTiles(cols: number, rows: number, type: HeroSlide["transitionType"]) {
  const total = cols * rows;
  const centerCol = (cols - 1) / 2;
  const centerRow = (rows - 1) / 2;

  return Array.from({ length: total }, (_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    let delayMs = 0;
    if (type === "boxfade") {
      // Deterministic pseudo-random mosaic stagger matching Digic Screenshot
      delayMs = ((col * 137 + row * 211 + (col ^ row) * 73) % 520);
    } else if (type === "edges") {
      // Animate from outer columns inward
      const distFromEdge = Math.min(col, cols - 1 - col);
      delayMs = distFromEdge * 55 + row * 80;
    } else {
      // Animate from center outward
      const dist = Math.abs(col - centerCol) + Math.abs(row - centerRow);
      delayMs = Math.round(dist * 120);
    }

    const tileY = row === 0 ? "-22px" : "22px";
    return { index, col, row, delayMs, tileY };
  });
}

export default function HeroHome10Section() {
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const changeSlide = useCallback((nextIdx: number) => {
    setActiveIndex((current) => {
      if (current === nextIdx) return current;
      setPrevIndex(current);
      setTransitionKey((k) => k + 1);
      return nextIdx;
    });
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => {
      const next = (current + 1) % HERO_SLIDES.length;
      setPrevIndex(current);
      setTransitionKey((k) => k + 1);
      return next;
    });
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((current) => {
      const next = (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      setPrevIndex(current);
      setTransitionKey((k) => k + 1);
      return next;
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goToNext, 6500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  useEffect(() => {
    if (prevIndex === null) return;
    const cleanup = setTimeout(() => setPrevIndex(null), 1300);
    return () => clearTimeout(cleanup);
  }, [prevIndex, transitionKey]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const previousSlide = prevIndex !== null ? HERO_SLIDES[prevIndex] : null;
  const tiles = buildTiles(
    activeSlide.cols,
    activeSlide.rows,
    activeSlide.transitionType,
  );

  return (
    <section
      className="group relative w-full overflow-hidden bg-[#0f172a] font-poppins"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Slider"
    >
      {/* Full-width responsive slider height matching Digic Home 10 (400px -> 500px -> 650px -> 762px) */}
      <div className="relative h-[400px] w-full sm:h-[500px] lg:h-[650px] xl:h-[762px]">
        {/* Base Layer: If transitioning, hold previous slide underneath; otherwise show active slide */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <img
            src={previousSlide ? previousSlide.image : activeSlide.image}
            alt={`${activeSlide.accentWord} ${activeSlide.titleLine1} ${activeSlide.titleLine2}`}
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent lg:from-black/10 lg:via-transparent" />
        </div>

        {/* Active Slide Crisp Tile Grid Entrance Overlay (boxfade / edges / center) */}
        {previousSlide && (
          <div
            key={`tiles-${transitionKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] grid overflow-hidden"
            style={{
              gridTemplateColumns: `repeat(${activeSlide.cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${activeSlide.rows}, minmax(0, 1fr))`,
            }}
          >
            {tiles.map((tile) => (
              <div
                key={tile.index}
                className={`h-full w-full overflow-hidden ${
                  activeSlide.transitionType === "edges"
                    ? "animate-digic-hero-tile-edge"
                    : "animate-digic-hero-tile-in"
                }`}
                style={
                  {
                    backgroundImage: `url('${activeSlide.image}')`,
                    backgroundSize: `${activeSlide.cols * 100}% ${activeSlide.rows * 100}%`,
                    backgroundPosition: `${
                      activeSlide.cols > 1
                        ? (tile.col / (activeSlide.cols - 1)) * 100
                        : 50
                    }% ${
                      activeSlide.rows > 1
                        ? (tile.row / (activeSlide.rows - 1)) * 100
                        : 50
                    }%`,
                    animationDelay: `${tile.delayMs}ms`,
                    "--tile-y": tile.tileY,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Animated Foreground Layers */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">
          <div
            key={`layers-${activeSlide.id}-${transitionKey}`}
            className="max-w-[620px]"
          >
            {/* Accent Big Word: Sale. / Hot. / Best. */}
            <div className="overflow-hidden">
              <div
                className="animate-digic-hero-accent text-[76px] font-medium leading-[0.95] tracking-[-0.02em] sm:text-[105px] lg:text-[135px] xl:text-[150px]"
                style={{ color: activeSlide.accentColor }}
              >
                {activeSlide.accentWord}
              </div>
            </div>

            {/* Main Heading: Appliances / Presidents' Day */}
            <div className="overflow-hidden">
              <h1 className="animate-digic-hero-title mt-1 text-[34px] font-medium leading-[1.12] text-white sm:text-[42px] lg:text-[50px] lg:leading-[60px]">
                {activeSlide.titleLine1}
                <br />
                {activeSlide.titleLine2}
              </h1>
            </div>

            {/* Subtitle */}
            <div className="overflow-hidden">
              <p className="animate-digic-hero-subtitle mt-3 hidden max-w-[540px] text-[15px] font-medium leading-[25px] text-white/95 md:block lg:text-[18px]">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* CTA Pill Button with White Circle Arrow */}
            <div className="animate-digic-hero-btn mt-6 lg:mt-7">
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex h-[40px] items-center gap-2.5 rounded-[30px] pl-5 pr-3 text-[12px] font-medium tracking-[0.02em] transition-all duration-300 hover:!bg-[#f03333] hover:!text-white"
                style={{
                  backgroundColor: activeSlide.ctaBg,
                  color: activeSlide.ctaText,
                }}
              >
                <span>{activeSlide.ctaLabel}</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
                  <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Circular Bordered Left / Right Navigation Arrows (exact 38x38 Digic style) */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-30 flex h-[38px] w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-transparent text-white transition-all duration-300 hover:border-[#f03333] hover:bg-[#f03333] sm:left-6"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-30 flex h-[38px] w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-transparent text-white transition-all duration-300 hover:border-[#f03333] hover:bg-[#f03333] sm:right-6"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        {/* Pagination Bullets */}
        <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 sm:bottom-7">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => changeSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={isCurrent ? "true" : undefined}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-8 bg-[#ffe401]"
                    : "w-2.5 bg-white/55 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
