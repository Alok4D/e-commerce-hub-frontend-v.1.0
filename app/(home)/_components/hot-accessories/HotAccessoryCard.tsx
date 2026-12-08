"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { HotAccessoryProduct } from "./hotAccessoriesData";

interface HotAccessoryCardProps {
  product: HotAccessoryProduct;
}

export default function HotAccessoryCard({ product }: HotAccessoryCardProps) {
  return (
    <div className="group flex items-center gap-4 bg-white py-2">
      {/* Left: Exact 120x120 Thumbnail with Front/Back Hover Swap + Badges */}
      <Link
        href={product.href}
        className="relative h-[120px] w-[120px] shrink-0 overflow-hidden bg-white"
      >
        {product.discountBadge && (
          <div className="absolute left-1 top-1 z-10">
            <span className="rounded-full bg-[#F03333] px-2 py-0.5 text-[10px] font-medium leading-none text-white">
              {product.discountBadge}
            </span>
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

      {/* Right: Rating, Category, 14px #216FE6 Title, Price (exact Digic content-product3) */}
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
                    : "fill-[#e0e0e0] text-[#e0e0e0]"
                }`}
              />
            ))}
          </div>
          <span className="text-[12px] text-[#888888]">
            ({product.reviews})
          </span>
        </div>

        {/* Category */}
        <Link
          href={product.categoryHref}
          className="block truncate text-[12px] text-[#888888] transition-colors hover:text-[#F03333]"
        >
          {product.category}
        </Link>

        {/* Product Title: Exact 14px Poppins #216FE6 */}
        <h3 className="mt-1 text-[14px] font-normal leading-[20px] text-[#216FE6]">
          <Link
            href={product.href}
            className="transition-colors hover:text-[#F03333]"
          >
            {product.title}
          </Link>
        </h3>

        {/* Price: 15px Poppins #000000 / #F03333 */}
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[15px] leading-[22px]">
          {product.originalPrice && (
            <del className="text-[13px] text-[#999999]">
              {product.originalPrice}
            </del>
          )}
          <span
            className={`font-normal ${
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
