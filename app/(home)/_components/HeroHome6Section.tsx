"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";

interface Home6Slide {
  id: number;
  image: string;
  iconImage?: string;
  kicker: string;
  headline: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaLabel: string;
  ctaHref: string;
  cols: number;
  rows: number;
  variant: "vr" | "wireless";
}

const HOME6_SLIDES: Home6Slide[] = [
  {
    id: 609,
    image: "/images/home6-showcase/slider6-2.jpg",
    kicker: "NEW ARRIVALS",
    headline: "VR GLASSES",
    subtitleLine1: "Stay connected to the world you love with all-day wireless",
    subtitleLine2: "Beats Flex earphones.",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    cols: 10,
    rows: 8,
    variant: "vr",
  },
  {
    id: 498,
    image: "/images/home6-showcase/slider6-1.jpg",
    iconImage: "/images/home6-showcase/slider6-3.png",
    kicker: "READY WIRELESS",
    headline: "EARPHONES",
    subtitleLine1: "Stay connected to the world you love with all-day wireless",
    subtitleLine2: "Beats Flex earphones.",
    ctaLabel: "Learn more",
    ctaHref: "/shop",
    cols: 5,
    rows: 5,
    variant: "wireless",
  },
];


function seededRange(seed: number, min: number, max: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const frac = x - Math.floor(x);
  return min + frac * (max - min);
}

interface Home6TileSpec {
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

function buildHome6Tiles(slide: Home6Slide, seedOffset: number): Home6TileSpec[] {
  const { cols, rows, variant } = slide;
  const total = cols * rows;

  return Array.from({ length: total }, (_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const s = index + 1 + seedOffset * 41;

    if (variant === "vr") {
      // data-anim="d:20;ms:1210;" data-in="o:0;x:ran(-200|200);sx:2;sy:2;e:power3.Out;"
      return {
        index,
        col,
        row,
        delayMs: Math.round(seededRange(s * 3, 0, 260)),
        tx: `${Math.round(seededRange(s * 5, -200, 200))}px`,
        ty: `${Math.round(seededRange(s * 7, -40, 40))}px`,
        tr: "0deg",
        tsx: "2",
        tsy: "2",
      };
    }

    // rs-498: data-anim="d:50;f:edges;" data-in="o:-0.5;x:(15%);sx:0.8;sy:0.8;row:5;col:5;"
    const edgeDist = Math.min(col, cols - 1 - col, row, rows - 1 - row);
    return {
      index,
      col,
      row,
      delayMs: edgeDist * 65,
      tx: "15%",
      ty: "0px",
      tr: "0deg",
      tsx: "0.8",
      tsy: "0.8",
    };
  });
}

export default function HeroHome6Section({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const slides = useMemo<Home6Slide[]>(() => {
    const apiSlides = (banners || []).filter((b) => b.slot === "home6-hero");
    if (apiSlides.length === 0) return HOME6_SLIDES;
    return apiSlides.map((b, idx) => {
      const [s1, s2] = (b.subtitle || "").includes("\n")
        ? (b.subtitle || "").split("\n")
        : [b.subtitle || "", ""];
      const isVr = idx % 2 === 0;
      return {
        id: idx + 1,
        image: b.image,
        iconImage:
          !isVr && b.image.includes("slider6-1")
            ? "/images/home6-showcase/slider6-3.png"
            : undefined,
        kicker: b.accentWord || "NEW ARRIVALS",
        headline: b.title || "VR GLASSES",
        subtitleLine1: s1 || "",
        subtitleLine2: s2 || "",
        ctaLabel: b.ctaLabel || "Learn more",
        ctaHref: b.ctaHref || "/shop",
        cols: isVr ? 10 : 5,
        rows: isVr ? 8 : 5,
        variant: isVr ? "vr" : "wireless",
      };
    });
  }, [banners]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sliderBoxRef = useRef<HTMLDivElement | null>(null);
  const [boxSize, setBoxSize] = useState({ w: 1920, h: 582 });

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

  const safeIdx = activeIndex % slides.length;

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
    const cleanup = setTimeout(() => setPrevIndex(null), 1350);
    return () => clearTimeout(cleanup);
  }, [prevIndex, transitionKey]);

  const activeSlide = slides[safeIdx];
  const previousSlide =
    prevIndex !== null && slides[prevIndex] ? slides[prevIndex] : null;
  const headlineChars = useMemo(
    () => Array.from(activeSlide.headline),
    [activeSlide.headline]
  );

  const tiles = useMemo(
    () => buildHome6Tiles(activeSlide, transitionKey),
    [activeSlide, transitionKey]
  );

  return (
    <section
      className="relative z-10 w-full bg-white font-poppins"
      aria-label="Home 6 Featured Showcase"
    >
      {/* Top Hero Slider (.slider-6: 1920x582 -> 500 -> 400) */}
      <div
        ref={sliderBoxRef}
        className="group relative h-[400px] w-full overflow-hidden  bg-[#edf3fd] sm:h-[500px] lg:h-[582px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Base Slide Background */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <img
            src={previousSlide ? previousSlide.image : activeSlide.image}
            alt={`${activeSlide.kicker} ${activeSlide.headline}`}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Revolution Slider Tile Transition Overlay */}
        {previousSlide && (
          <div
            key={`h6-tiles-${transitionKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] grid overflow-hidden"
            style={{
              gridTemplateColumns: `repeat(${activeSlide.cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${activeSlide.rows}, minmax(0, 1fr))`,
            }}
          >
            {tiles.map((tile) => {
              const imgAspect = 1920 / 582;
              const coverW = Math.max(boxSize.w, boxSize.h * imgAspect);
              const coverH = Math.max(boxSize.h, boxSize.w / imgAspect);
              const tileW = boxSize.w / activeSlide.cols;
              const tileH = boxSize.h / activeSlide.rows;
              const offsetX = -(tile.col * tileW + (coverW - boxSize.w) / 2);
              const offsetY = -(tile.row * tileH + (coverH - boxSize.h) / 2);

              return (
                <div key={tile.index} className="h-full w-full overflow-hidden">
                  <div
                    className="animate-rs-tile-1 h-full w-full"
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

        {/* Foreground Animated Revolution Layers (xo: 259px on desktop inside max-w-[1440px]) */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-6 pb-[40px] sm:px-12 lg:px-[140px] lg:pb-[65px]">
          <div
            key={`h6-layers-${activeSlide.id}-${transitionKey}`}
            className="max-w-[660px]"
          >
            {/* Optional Wireless Badge Image (Slide rs-498 layer-2) */}
            {activeSlide.iconImage && (
              <div className="mb-2 overflow-hidden">
                <img
                  src={activeSlide.iconImage}
                  alt=""
                  width={49}
                  height={49}
                  className="animate-rs-title h-[40px] w-[40px] object-contain sm:h-[49px] sm:w-[49px]"
                />
              </div>
            )}

            {/* Layer 1: Light Uppercase Kicker (NEW ARRIVALS / READY WIRELESS) */}
            <div className="overflow-hidden">
              <div className="animate-rs-accent-mask overflow-hidden">
                <div className="animate-rs-accent-inner text-[26px] font-extralight uppercase leading-[1.12] text-black sm:text-[35px] lg:text-[40px] lg:leading-[45px]">
                  {activeSlide.kicker}
                </div>
              </div>
            </div>

            {/* Layer 3: Backward Character-Animated Bold Headline (VR GLASSES / EARPHONES) */}
            <div className="mt-1 overflow-hidden">
              <h2 className="text-[44px] font-medium uppercase leading-[1.06] text-black sm:text-[64px] lg:text-[80px] lg:leading-[85px]">
                {headlineChars.map((ch, idx) => {
                  const reverseIdx = headlineChars.length - 1 - idx;
                  return (
                    <span
                      key={`${idx}-${ch}`}
                      className="animate-rs-char-in"
                      style={{
                        animationDelay: `${320 + reverseIdx * 45}ms`,
                      }}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  );
                })}
              </h2>
            </div>

            {/* Layer 7: Masked Top-to-Bottom Subtitle */}
            <div className="mt-3 hidden overflow-hidden sm:block">
              <p className="animate-rs-sub-down text-[13px] font-medium leading-[20px] text-black">
                {activeSlide.subtitleLine1}
                <br />
                {activeSlide.subtitleLine2}
              </p>
            </div>

            {/* Layer 8: Masked Bottom-to-Top Red Pill CTA Button */}
            <div className="mt-6 overflow-hidden">
              <div className="animate-rs-btn-up inline-block">
                <Link
                  href={activeSlide.ctaHref}
                  className="inline-flex h-[35px] items-center rounded-[25px] bg-[#f03333] pl-[15px] pr-[8px] text-[12px] font-medium leading-[35px] text-white transition-all duration-300 hover:bg-black"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <span className="ml-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white text-[#f03333] transition-colors">
                    <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Left / Right Circular White Slider Controls */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous showcase slide"
          className="absolute left-3 top-1/2 z-30 flex h-[38px] w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm transition-all duration-200 hover:bg-[#f03333] hover:text-white sm:left-6"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next showcase slide"
          className="absolute right-3 top-1/2 z-30 flex h-[38px] w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm transition-all duration-200 hover:bg-[#f03333] hover:text-white sm:right-6"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>

    
    </section>
  );
}
