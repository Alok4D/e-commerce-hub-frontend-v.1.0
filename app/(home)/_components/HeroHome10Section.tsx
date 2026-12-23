"use client";

import Link from "next/link";
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";
import { mapHeroBanners } from "../_lib/storefrontMappers";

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
  variant: "rs620" | "rs623" | "rs624";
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
    rows: 7,
    variant: "rs620",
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
    variant: "rs623",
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
    variant: "rs624",
  },
];

// Deterministic pseudo-random helper in [min, max] so SSR & hydration never mismatch
function seededRange(seed: number, min: number, max: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const frac = x - Math.floor(x);
  return min + frac * (max - min);
}

interface TileSpec {
  index: number;
  col: number;
  row: number;
  delayMs: number;
  tx: string;
  ty: string;
  tr: string;
  tsx: string;
  tsy: string;
}

function buildRevolutionTiles(slide: HeroSlide, seedOffset: number): TileSpec[] {
  const { cols, rows, variant } = slide;
  const total = cols * rows;
  const centerCol = (cols - 1) / 2;
  const centerRow = (rows - 1) / 2;

  // Shuffled indices for f:random (rs-620)
  const randomOrder = Array.from({ length: total }, (_, i) => i).sort(
    (a, b) =>
      seededRange(a + seedOffset * 17, 0, 1) -
      seededRange(b + seedOffset * 17, 0, 1),
  );

  return Array.from({ length: total }, (_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const s = index + 1 + seedOffset * 53;

    if (variant === "rs620") {
      // data-anim="d:10;f:random;" data-in="mo:35;o:0;x:ran(-100|100);y:ran(-100|100);r:ran(-100|100);sx:ran(0|2);sy:ran(0|2);e:power3.out;row:7;col:7;"
      const orderPos = randomOrder.indexOf(index);
      return {
        index,
        col,
        row,
        delayMs: orderPos * 10,
        tx: `${Math.round(seededRange(s * 2, -100, 100))}px`,
        ty: `${Math.round(seededRange(s * 3, -100, 100))}px`,
        tr: `${Math.round(seededRange(s * 5, -90, 90))}deg`,
        tsx: seededRange(s * 7, 0.25, 1.95).toFixed(2),
        tsy: seededRange(s * 11, 0.25, 1.95).toFixed(2),
      };
    }

    if (variant === "rs623") {
      // data-anim="d:12;ms:800;f:edges;" data-in="mo:60;o:0;r:ran(-60|60);sx:4;sy:0;e:back.out;row:2;col:12;"
      const distFromEdge = Math.min(col, cols - 1 - col) * 2 + row;
      return {
        index,
        col,
        row,
        delayMs: distFromEdge * 28,
        tx: "0px",
        ty: "0px",
        tr: `${Math.round(seededRange(s * 5, -55, 55))}deg`,
        tsx: "4",
        tsy: "0",
      };
    }

    // rs624: data-anim="d:80;f:center;" data-filter="b:3;" data-in="o:0;x:cyc(-100%|0|100%);sx:cyc(1|0|1);sy:cyc(1|0|1);row:3;col:3;"
    const ringDist = Math.abs(col - centerCol) + Math.abs(row - centerRow);
    const cyc = index % 3;
    return {
      index,
      col,
      row,
      delayMs: Math.round(ringDist * 85),
      tx: cyc === 0 ? "-100%" : cyc === 2 ? "100%" : "0%",
      ty: "0%",
      tr: "0deg",
      tsx: cyc === 1 ? "0" : "1",
      tsy: cyc === 1 ? "0" : "1",
    };
  });
}

export default function HeroHome10Section({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const slides = useMemo(() => {
    const heroBanners = (banners || []).filter((b) => b.slot === "hero");
    return heroBanners.length > 0 ? mapHeroBanners(heroBanners) : HERO_SLIDES;
  }, [banners]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sliderBoxRef = useRef<HTMLDivElement | null>(null);
  const [boxSize, setBoxSize] = useState({ w: 1920, h: 762 });

  useEffect(() => {
    const el = sliderBoxRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBoxSize({ w: rect.width, h: rect.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const safeActiveIdx = activeIndex % slides.length;

  const goToNext = useCallback(() => {
    setActiveIndex((current) => {
      const next = (current + 1) % slides.length;
      setPrevIndex(current % slides.length);
      setTransitionKey((k) => k + 1);
      return next;
    });
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setActiveIndex((current) => {
      const next = (current - 1 + slides.length) % slides.length;
      setPrevIndex(current % slides.length);
      setTransitionKey((k) => k + 1);
      return next;
    });
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goToNext, 8500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  useEffect(() => {
    if (prevIndex === null) return;
    const cleanup = setTimeout(() => setPrevIndex(null), 1500);
    return () => clearTimeout(cleanup);
  }, [prevIndex, transitionKey]);

  const activeSlide = slides[safeActiveIdx];
  const previousSlide =
    prevIndex !== null && slides[prevIndex] ? slides[prevIndex] : null;

  const tiles = useMemo(
    () => buildRevolutionTiles(activeSlide, transitionKey),
    [activeSlide, transitionKey],
  );

  const tileAnimClass =
    activeSlide.variant === "rs620"
      ? "animate-rs-tile-1"
      : activeSlide.variant === "rs623"
        ? "animate-rs-tile-2"
        : "animate-rs-tile-3";

  return (
    <section
      className="group relative w-full overflow-hidden bg-[#0b1020] font-poppins"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Slider"
    >
      {/* Full-width responsive slider height matching Digic Home 10 (400px -> 500px -> 650px -> 762px) */}
      <div
        ref={sliderBoxRef}
        className="relative h-[400px] w-full sm:h-[500px] lg:h-[650px] xl:h-[762px]"
      >
        {/* Base Slide Image (pure vibrant colors, no dark gradient overlay) */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <img
            src={previousSlide ? previousSlide.image : activeSlide.image}
            alt={`${activeSlide.accentWord} ${activeSlide.titleLine1} ${activeSlide.titleLine2}`}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Revolution Slider 6 Masked Tile Grid Transition Overlay */}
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
            {tiles.map((tile) => {
              const imgAspect = 1920 / 762;
              const coverW = Math.max(boxSize.w, boxSize.h * imgAspect);
              const coverH = Math.max(boxSize.h, boxSize.w / imgAspect);
              const tileW = boxSize.w / activeSlide.cols;
              const tileH = boxSize.h / activeSlide.rows;
              const offsetX = -(tile.col * tileW + (coverW - boxSize.w) / 2);
              const offsetY = -(tile.row * tileH + (coverH - boxSize.h) / 2);

              return (
                /* Outer Masked Tile Cell (overflow-hidden keeps sharp rectangular mosaic edges) */
                <div key={tile.index} className="h-full w-full overflow-hidden">
                  {/* Inner Animated Background Slice */}
                  <div
                    className={`h-full w-full ${tileAnimClass}`}
                    style={
                      {
                        backgroundImage: `url('${activeSlide.image}')`,
                        backgroundSize: `${coverW}px ${coverH}px`,
                        backgroundPosition: `${offsetX}px ${offsetY}px`,
                        backgroundRepeat: "no-repeat",
                        animationDelay: `${tile.delayMs}ms`,
                        "--tx": tile.tx,
                        "--ty": tile.ty,
                        "--tr": tile.tr,
                        "--tsx": tile.tsx,
                        "--tsy": tile.tsy,
                      } as React.CSSProperties
                    }
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Animated Foreground rs-layers */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">
          <div
            key={`layers-${activeSlide.id}-${transitionKey}`}
            className="max-w-[640px]"
          >
            {/* Layer 1: Counter-Masked Accent Word (Sale. / Hot. / Best.) */}
            <div className="overflow-hidden">
              <div className="animate-rs-accent-mask overflow-hidden">
                <div
                  className="animate-rs-accent-inner text-[82px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[115px] lg:text-[140px] xl:text-[150px] xl:leading-[160px]"
                  style={{ color: activeSlide.accentColor }}
                >
                  {activeSlide.accentWord}
                </div>
              </div>
            </div>

            {/* Layer 4: Masked Scale 2 -> 1 Heading (Appliances / Presidents' Day) */}
            <div className="overflow-hidden">
              <h1 className="animate-rs-title text-[34px] font-medium leading-[1.15] text-white sm:text-[44px] lg:text-[50px] lg:leading-[60px]">
                {activeSlide.titleLine1}
                <br />
                {activeSlide.titleLine2}
              </h1>
            </div>

            {/* Layer 5: Counter-Masked Subtitle */}
            <div className="mt-3 hidden overflow-hidden md:block">
              <div className="animate-rs-sub-mask overflow-hidden">
                <p className="animate-rs-sub-inner max-w-[560px] text-[15px] font-medium leading-[25px] text-white lg:text-[18px]">
                  {activeSlide.subtitle}
                </p>
              </div>
            </div>

            {/* Layer 9: Exact Digic .btn-slider (35px height, 12px font, 20x20 white circle arrow) */}
            <div className="animate-rs-btn mt-6 lg:mt-7">
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex h-[35px] items-center rounded-[30px] pl-[16px] pr-[8px] text-[12px] font-medium leading-[34px] transition-all duration-300 hover:!bg-[#f03333] hover:!text-white"
                style={{
                  backgroundColor: activeSlide.ctaBg,
                  color: activeSlide.ctaText,
                }}
              >
                <span>{activeSlide.ctaLabel}</span>
                <span className="ml-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white text-black">
                  <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Exact 38x38 Circular Bordered Left / Right Navigation Arrows */}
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
      </div>
    </section>
  );
}
