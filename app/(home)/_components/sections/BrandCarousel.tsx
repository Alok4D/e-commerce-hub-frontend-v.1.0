"use client";

import React, { useState } from "react";
import Link from "next/link";

const brands = [
  { id: 1, image: "/images/sections/brand-1.png", name: "Brand 1" },
  { id: 2, image: "/images/sections/brand-2.png", name: "Brand 2" },
  { id: 3, image: "/images/sections/brand-3.png", name: "Brand 3" },
  { id: 4, image: "/images/sections/brand-4.png", name: "Brand 4" },
  { id: 5, image: "/images/sections/brand-5.png", name: "Brand 5" },
  { id: 6, image: "/images/sections/brand-6.png", name: "Brand 6" },
];

export default function BrandCarousel() {
  const [offset, setOffset] = useState(0);
  const maxOffset = 1; // 6 brands, 5 visible on desktop

  return (
    <section className="w-full bg-white py-6 font-open-sans">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="relative border-b border-t border-[#ebebeb] py-4">
          <button
            type="button"
            onClick={() => setOffset((prev) => Math.max(0, prev - 1))}
            aria-label="Previous brands"
            className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 cursor-pointer p-2 text-[#9b9b9b] transition-colors hover:text-[#333e48] lg:block"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="overflow-hidden px-4 lg:px-8">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${offset * 20}%)` }}
            >
              {brands.map((brand) => (
                <div
                  key={brand.id}
                  className="flex w-1/2 shrink-0 items-center justify-center px-4 sm:w-1/3 lg:w-1/5"
                >
                  <Link
                    href="/shop"
                    className="opacity-65 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
                  >
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="max-h-[50px] w-auto object-contain"
                    />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOffset((prev) => Math.min(maxOffset, prev + 1))}
            aria-label="Next brands"
            className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 cursor-pointer p-2 text-[#9b9b9b] transition-colors hover:text-[#333e48] lg:block"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
