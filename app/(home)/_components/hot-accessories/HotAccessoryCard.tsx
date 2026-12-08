"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { HotAccessoryProduct } from "./hotAccessoriesData";

interface HotAccessoryCardProps {
  product: HotAccessoryProduct;
}

export default function HotAccessoryCard({ product }: HotAccessoryCardProps) {
  return (
    <div className="group flex items-center gap-4 border border-[#ebebeb] bg-white p-3.5 transition-shadow duration-200 hover:shadow-md">
      {/* Left: Thumbnail with Front/Back Hover Swap + Badges */}
      <Link
        href={product.href}
        className="relative h-[96px] w-[96px] shrink-0 overflow-hidden bg-white"
      >
        {/* Badges */}
        {(product.discountBadge || product.isHot) && (
          <div className="absolute left-0 top-0 z-10 flex flex-col gap-1">
            {product.discountBadge && (
              <span className="rounded-[2px] bg-[#F03333] px-1.5 py-0.5 text-[10px] font-medium leading-none text-white">
                {product.discountBadge}
              </span>
            )}
            {product.isHot && (
              <span className="rounded-[2px] bg-[#ff9900] px-1.5 py-0.5 text-[10px] font-medium leading-none text-white">
                Hot
              </span>
            )}
          </div>
        )}

        <img
          src={product.frontImage}
          alt={product.title}
          className="h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0"
        />
        <img
          src={product.backImage}
          alt={product.title}
          className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      {/* Right: Rating, Category, Title, Price (Digic content-product3) */}
      <div className="min-w-0 flex-1">
        {/* Rating */}
        <div className="mb-1 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < product.rating
                    ? "fill-[#ffb400] text-[#ffb400]"
                    : "fill-transparent text-[#cccccc]"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-[#999999]">
            ({product.reviews})
          </span>
        </div>

        {/* Category */}
        <Link
          href={product.categoryHref}
          className="block truncate text-[11.5px] text-[#888888] transition-colors hover:text-[#F03333]"
        >
          {product.category}
        </Link>

        {/* Product Title */}
        <h3 className="mt-0.5 truncate text-[13px] font-medium leading-[1.35] text-[#0062bd]">
          <Link
            href={product.href}
            className="transition-colors hover:text-[#F03333]"
          >
            {product.title}
          </Link>
        </h3>

        {/* Price */}
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[13.5px]">
          {product.originalPrice && (
            <del className="text-[12px] text-[#999999]">
              {product.originalPrice}
            </del>
          )}
          <span
            className={`font-semibold ${
              product.originalPrice ? "text-[#F03333]" : "text-black"
            }`}
          >
            {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}
