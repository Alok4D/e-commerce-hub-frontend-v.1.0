"use client";

import React, { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="space-y-4 font-poppins">
      {/* Main Image */}
      <div className="group relative flex aspect-square w-full items-center justify-center overflow-hidden border border-[#ebebeb] bg-white p-6">
        {discountBadge && (
          <span className="absolute left-4 top-4 z-10 inline-flex h-[20px] min-w-[44px] items-center justify-center rounded-full bg-[#FF0404] px-2 text-[11px] font-medium text-white">
            {discountBadge}
          </span>
        )}
        {outOfStock ? (
          <span className="absolute right-4 top-4 z-10 inline-flex h-[20px] items-center justify-center rounded-full bg-[#b3b3b3] px-2.5 text-[11px] font-medium text-white">
            Out Of Stock
          </span>
        ) : (
          isHot && (
            <span className="absolute right-4 top-4 z-10 inline-flex h-[20px] min-w-[44px] items-center justify-center rounded-full bg-[#ff9900] px-2 text-[11px] font-medium text-white">
              Hot
            </span>
          )
        )}

        <img
          src={images[activeIndex]}
          alt={title}
          className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Zoom image"
          className="absolute bottom-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#333333] shadow-sm transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`flex aspect-square cursor-pointer items-center justify-center border bg-white p-2 transition-colors ${
              activeIndex === idx
                ? "border-[#F03333]"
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

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-black hover:bg-[#F03333] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[85vh] max-w-[720px] items-center justify-center bg-white p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? images.length - 1 : prev - 1
                )
              }
              aria-label="Previous"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-black hover:bg-[#F03333] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <img
              src={images[activeIndex]}
              alt={title}
              className="max-h-[70vh] w-auto object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === images.length - 1 ? 0 : prev + 1
                )
              }
              aria-label="Next"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-black hover:bg-[#F03333] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
