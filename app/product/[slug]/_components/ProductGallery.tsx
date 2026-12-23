"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize,
  Maximize2,
  Minimize,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface ProductGalleryProps {
  title: string;
  images: string[];
  discountBadge?: string;
  isHot?: boolean;
  outOfStock?: boolean;
}

export default function ProductGallery({
  title,
  images,
  discountBadge,
  isHot,
  outOfStock,
}: ProductGalleryProps) {
  const safeImages = useMemo(
    () => (images && images.length > 0 ? images : ["/images/shop/cat-accessories.jpg"]),
    [images]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Custom '+' crosshair cursor state (desktop hover on main image)
  const [cursorActive, setCursorActive] = useState(false);
  const [overControl, setOverControl] = useState(false);
  const cursorWrapperRef = useRef<HTMLDivElement | null>(null);
  const targetPosRef = useRef({ x: -200, y: -200 });
  const currentPosRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef<number | null>(null);

  // Lightbox Zoom, Pan, Fullscreen, Thumbnail Sidebar state
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showThumbsSidebar, setShowThumbsSidebar] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const lightboxRootRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });

  // Reset active slide when product images array changes
  useEffect(() => {
    setActiveIndex(0);
  }, [safeImages]);

  // Smooth GSAP-like lerp loop for custom '+' crosshair cursor
  useEffect(() => {
    if (!cursorActive || overControl || lightboxOpen) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = () => {
      const cur = currentPosRef.current;
      const tgt = targetPosRef.current;
      cur.x += (tgt.x - cur.x) * 0.28;
      cur.y += (tgt.y - cur.y) * 0.28;

      if (cursorWrapperRef.current) {
        cursorWrapperRef.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [cursorActive, overControl, lightboxOpen]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [safeImages.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [safeImages.length]);

  const closeLightbox = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setLightboxOpen(false);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  // Keyboard navigation + Escape handling in Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [lightboxOpen, closeLightbox, goPrev, goNext]);

  const handleMainPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetPosRef.current = { x: e.clientX, y: e.clientY };
    currentPosRef.current = { x: e.clientX, y: e.clientY };
    if (cursorWrapperRef.current) {
      cursorWrapperRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }
    setCursorActive(true);
  };

  const handleMainPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetPosRef.current = { x: e.clientX, y: e.clientY };
    if (!cursorActive) {
      currentPosRef.current = { x: e.clientX, y: e.clientY };
      setCursorActive(true);
    }
  };

  const handleMainPointerLeave = () => {
    setCursorActive(false);
    setOverControl(false);
  };

  const openLightbox = () => {
    setCursorActive(false);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setLightboxOpen(true);
  };

  const toggleZoom = () => {
    setZoomed((prev) => {
      if (prev) setPan({ x: 0, y: 0 });
      return !prev;
    });
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && lightboxRootRef.current) {
        await lightboxRootRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  };

  const handleLightboxPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handleLightboxPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !zoomed) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    const maxOffset = 320;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panY + dy)),
    });
  };

  const handleLightboxPointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  const handleImageClickInLightbox = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (dragStartRef.current.moved) {
      dragStartRef.current.moved = false;
      return;
    }
    toggleZoom();
  };

  const showCustomCursor = cursorActive && !overControl && !lightboxOpen;

  return (
    <div className="space-y-4 font-poppins">
      {/* Custom '+' Crosshair Cursor Portal Overlay (Yellow Clothing style) */}
      <div
        ref={cursorWrapperRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[100] hidden h-[110px] w-[110px] items-center justify-center md:flex ${
          showCustomCursor ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{
          transition: "opacity 0.25s ease, visibility 0.25s ease",
        }}
      >
        <div
          className="flex h-[60px] w-[60px] items-center justify-center rounded-full"
          style={{
            transform: showCustomCursor ? "scale(1)" : "scale(0)",
            transition: "transform 0.35s ease",
          }}
        >
          <span className="relative block h-[30px] w-[30px]">
            <span className="absolute left-0 top-1/2 h-[2px] w-[30px] -translate-y-1/2 bg-black" />
            <span className="absolute left-1/2 top-0 h-[30px] w-[2px] -translate-x-1/2 bg-black" />
          </span>
        </div>
      </div>

      {/* Main Image Container */}
      <div
        onPointerEnter={handleMainPointerEnter}
        onPointerMove={handleMainPointerMove}
        onPointerLeave={handleMainPointerLeave}
        onClick={openLightbox}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox();
          }
        }}
        aria-label={`Open zoom view for ${title}`}
        className={`group relative flex aspect-square w-full select-none items-center justify-center overflow-hidden border border-[#ebebeb] bg-white p-6 ${
          showCustomCursor ? "md:cursor-none" : "cursor-zoom-in"
        }`}
      >
        {discountBadge && (
          <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex h-[20px] min-w-[44px] items-center justify-center rounded-full bg-[#FF0404] px-2 text-[11px] font-medium text-white">
            {discountBadge}
          </span>
        )}
        {outOfStock ? (
          <span className="pointer-events-none absolute right-4 top-4 z-10 inline-flex h-[20px] items-center justify-center rounded-full bg-[#b3b3b3] px-2.5 text-[11px] font-medium text-white">
            Out Of Stock
          </span>
        ) : (
          isHot && (
            <span className="pointer-events-none absolute right-4 top-4 z-10 inline-flex h-[20px] min-w-[44px] items-center justify-center rounded-full bg-[#ff9900] px-2 text-[11px] font-medium text-white">
              Hot
            </span>
          )
        )}

        {/* Slider Prev/Next Arrows (35x35 circular buttons) */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              onPointerEnter={() => setOverControl(true)}
              onPointerLeave={() => setOverControl(false)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cccccc] bg-white text-black shadow-sm transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              onPointerEnter={() => setOverControl(true)}
              onPointerLeave={() => setOverControl(false)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-[35px] w-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#cccccc] bg-white text-black shadow-sm transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <img
          src={safeImages[activeIndex]}
          alt={title}
          draggable={false}
          className="max-h-full w-auto object-contain select-none"
        />

        {/* Mobile/Accessible Expand Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          onPointerEnter={() => setOverControl(true)}
          onPointerLeave={() => setOverControl(false)}
          aria-label="Zoom image"
          className="absolute bottom-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#333333] shadow-sm transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Thumbnails Strip */}
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
        {safeImages.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`flex aspect-square cursor-pointer items-center justify-center border bg-white p-2 transition-colors ${
              activeIndex === idx
                ? "border-black ring-1 ring-black"
                : "border-[#ebebeb] hover:border-[#999999]"
            }`}
          >
            <img
              src={img}
              alt={`${title} thumbnail ${idx + 1}`}
              className="max-h-full w-auto object-contain"
            />
          </button>
        ))}
      </div>

      {/* Fancybox-Style Full-Screen Lightbox with Click/Button Zoom & Pan */}
      {lightboxOpen && (
        <div
          ref={lightboxRootRef}
          className="fixed inset-0 z-[120] flex flex-col bg-[#1e1e1e]/95 text-white backdrop-blur-[2px]"
          onClick={closeLightbox}
        >
          {/* Top Bar: Counter + Action Toolbar */}
          <div
            className="flex h-[52px] shrink-0 items-center justify-between px-4 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[13px] font-medium tracking-wide text-white/90">
              {activeIndex + 1} / {safeImages.length}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleZoom}
                title={zoomed ? "Zoom out" : "Zoom in"}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] bg-black/30 text-white/85 transition-colors hover:bg-black/70 hover:text-white"
              >
                {zoomed ? (
                  <ZoomOut className="h-[18px] w-[18px]" />
                ) : (
                  <ZoomIn className="h-[18px] w-[18px]" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] bg-black/30 text-white/85 transition-colors hover:bg-black/70 hover:text-white sm:flex"
              >
                {isFullscreen ? (
                  <Minimize className="h-[18px] w-[18px]" />
                ) : (
                  <Maximize className="h-[18px] w-[18px]" />
                )}
              </button>

              {safeImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setShowThumbsSidebar((v) => !v)}
                  title="Toggle thumbnails"
                  aria-label="Toggle thumbnails"
                  className={`hidden h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] transition-colors md:flex ${
                    showThumbsSidebar
                      ? "bg-white/20 text-white"
                      : "bg-black/30 text-white/85 hover:bg-black/70 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="h-[18px] w-[18px]" />
                </button>
              )}

              <button
                type="button"
                onClick={closeLightbox}
                title="Close (Esc)"
                aria-label="Close lightbox"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] bg-black/30 text-white/85 transition-colors hover:bg-[#F03333] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Stage + Optional Right Thumbnail Strip */}
          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            {/* Image Stage */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10"
              onPointerMove={handleLightboxPointerMove}
              onPointerUp={handleLightboxPointerUp}
              onPointerLeave={handleLightboxPointerUp}
            >
              {safeImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/85 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div
                onPointerDown={handleLightboxPointerDown}
                onClick={handleImageClickInLightbox}
                className={`relative flex max-h-full max-w-full items-center justify-center select-none ${
                  zoomed
                    ? isDragging
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in"
                }`}
              >
                <img
                  src={safeImages[activeIndex]}
                  alt={title}
                  draggable={false}
                  style={{
                    transform: zoomed
                      ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(2.2)`
                      : "translate3d(0, 0, 0) scale(1)",
                    transition: isDragging
                      ? "none"
                      : "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="max-h-[82vh] max-w-[85vw] bg-white object-contain p-4 shadow-2xl select-none"
                />
              </div>

              {safeImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/85 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Right-side Fancybox Thumbnail Sidebar (Desktop) */}
            {safeImages.length > 1 && showThumbsSidebar && (
              <aside
                className="hidden w-[220px] shrink-0 overflow-y-auto border-l border-white/10 bg-[#141414]/95 p-3 md:block"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid grid-cols-2 gap-2.5">
                  {safeImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setZoomed(false);
                        setPan({ x: 0, y: 0 });
                      }}
                      className={`aspect-square cursor-pointer overflow-hidden border-2 bg-white p-1.5 transition-all ${
                        activeIndex === idx
                          ? "border-[#F03333] opacity-100"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${title} gallery ${idx + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
