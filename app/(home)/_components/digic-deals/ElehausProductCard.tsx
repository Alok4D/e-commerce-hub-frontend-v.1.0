"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DigicDealProduct } from "./digicDealsData";
import QuickViewModal from "./QuickViewModal";
import { useCompare } from "@/app/compare/_components/CompareContext";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { trackRecentlyViewed } from "./browsingHistory";

interface ElehausProductCardProps {
  product: DigicDealProduct;
  variant?: "deals" | "showcase";
}

export default function ElehausProductCard({
  product,
  variant = "deals",
}: ElehausProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCompare, isInCompare } = useCompare();
  const { addProductToCart, toggleProductWishlist, isWishlisted } =
    useCartActions();

  const compared = isInCompare(product.id);
  const wishlisted = isWishlisted(product);

  const handleAddToCart = async () => {
    if (product.outOfStock) return;
    await addProductToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1600);
  };

  // Exact Elehaus badge text & color rules (.badges / .bg-theme3 / .bg-theme4)
  const badgeConfig = product.outOfStock
    ? { label: "SOLD OUT", bgClass: "bg-[#e73c17]" }
    : product.discountBadge
      ? { label: product.discountBadge, bgClass: "bg-[#e73c17]" }
      : product.isHot
        ? { label: "HOT", bgClass: "bg-[#ff9900]" }
        : { label: "NEW", bgClass: "bg-[#12a05c]" };

  const cardInner = (
    <div className="group/elehaus relative flex h-full flex-col overflow-hidden border border-[#f0f2f5] bg-[#f0f2f5]">
      {/* Product Thumb (a.product-item-thumb: 270x264 ratio, padding 0, overflow-hidden, hover scale(1.05) 0.5s ease-in-out) */}
      <Link
        href={product.href}
        onClick={() => trackRecentlyViewed(product.id)}
        className="relative flex aspect-[270/264] w-full items-center justify-center overflow-hidden p-0"
      >
        <img
          src={product.frontImage}
          alt={product.title}
          draggable={false}
          className="h-full w-full object-contain p-3 mix-blend-multiply transition-transform duration-500 ease-in-out select-none group-hover/elehaus:scale-105"
        />
      </Link>

      {/* Top-Left Pill Badge (.product-item .badges: top 10px, left 10px, min-w 45px, h 18px, rounded-[40px], 12px Work Sans 500 uppercase) */}
      <span
        className={`pointer-events-none absolute left-[10px] top-[10px] z-10 inline-block h-[18px] min-w-[45px] rounded-[40px] px-[8px] text-center font-work-sans text-[12px] font-medium uppercase leading-[18px] text-white ${badgeConfig.bgClass}`}
      >
        {badgeConfig.label}
      </span>

      {/* Top-Right Vertical Circular Action Stack (.product-item-action: top 7px, right 10px, 40x40 circles, 3px vertical margin) */}
      <div className="absolute right-[10px] top-[7px] z-20 flex flex-col justify-center">
        {/* 1st Button: Wishlist (Always visible at rest, delay 150ms) */}
        <button
          type="button"
          onClick={() => void toggleProductWishlist(product)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`my-[3px] flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 ${
            wishlisted
              ? "border-[#e73c17] bg-[#e73c17] text-white"
              : "border-[#cbcbcb] bg-[#cbcbcb] text-[#515050] hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white"
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        {/* 2nd Button: Compare (Slides down from -15px on card hover, 200ms stagger) */}
        <button
          type="button"
          onClick={() => addToCompare(product)}
          aria-label="Compare product"
          style={{
            transitionProperty:
              "opacity, transform, visibility, background-color, border-color, color",
            transitionDuration: "300ms, 300ms, 300ms, 200ms, 200ms, 200ms",
            transitionDelay: "200ms, 200ms, 200ms, 0ms, 0ms, 0ms",
            transitionTimingFunction: "ease",
          }}
          className={`invisible my-[3px] flex h-[40px] w-[40px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border opacity-0 group-hover/elehaus:visible group-hover/elehaus:translate-y-0 group-hover/elehaus:opacity-100 ${
            compared
              ? "border-[#e73c17] bg-[#e73c17] text-white"
              : "border-[#cbcbcb] bg-[#cbcbcb] text-[#515050] hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white"
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 3h5v5" />
            <path d="M4 20 21 3" />
            <path d="M21 16v5h-5" />
            <path d="m15 15 6 6" />
            <path d="M4 4l5 5" />
          </svg>
        </button>

        {/* 3rd Button: Quick View Eye (Slides down from -15px on card hover, 250ms stagger) */}
        <button
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label="Quick view"
          style={{
            transitionProperty:
              "opacity, transform, visibility, background-color, border-color, color",
            transitionDuration: "300ms, 300ms, 300ms, 200ms, 200ms, 200ms",
            transitionDelay: "250ms, 250ms, 250ms, 0ms, 0ms, 0ms",
            transitionTimingFunction: "ease",
          }}
          className="invisible my-[3px] flex h-[40px] w-[40px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border border-[#cbcbcb] bg-[#cbcbcb] text-[#515050] opacity-0 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/elehaus:visible group-hover/elehaus:translate-y-0 group-hover/elehaus:opacity-100"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>

        {/* 4th Button: Add to Cart Handbag (Slides down from -15px on card hover, 300ms stagger matching style.css:4653) */}
        {product.outOfStock ? (
          <Link
            href={product.href}
            aria-label="View product"
            style={{
              transitionProperty:
                "opacity, transform, visibility, background-color, border-color, color",
              transitionDuration: "300ms, 300ms, 300ms, 200ms, 200ms, 200ms",
              transitionDelay: "300ms, 300ms, 300ms, 0ms, 0ms, 0ms",
              transitionTimingFunction: "ease",
            }}
            className="invisible my-[3px] flex h-[40px] w-[40px] -translate-y-[15px] items-center justify-center rounded-full border border-[#cbcbcb] bg-[#cbcbcb] text-[#515050] opacity-0 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover/elehaus:visible group-hover/elehaus:translate-y-0 group-hover/elehaus:opacity-100"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Add to cart"
            style={{
              transitionProperty:
                "opacity, transform, visibility, background-color, border-color, color",
              transitionDuration: "300ms, 300ms, 300ms, 200ms, 200ms, 200ms",
              transitionDelay: "300ms, 300ms, 300ms, 0ms, 0ms, 0ms",
              transitionTimingFunction: "ease",
            }}
            className={`invisible my-[3px] flex h-[40px] w-[40px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border opacity-0 group-hover/elehaus:visible group-hover/elehaus:translate-y-0 group-hover/elehaus:opacity-100 ${
              addedToCart
                ? "border-[#12a05c] bg-[#12a05c] text-white"
                : "border-[#cbcbcb] bg-[#cbcbcb] text-[#515050] hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
        )}
      </div>

      {/* Product Info (.product-item-info.text-center.pb-6: padding 0 30px 30px) */}
      <div className="relative flex flex-1 flex-col items-center px-[15px] pb-[30px] pt-0 text-center sm:px-[30px]">
        {/* Title (h5.product-item-title.mb-2: Work Sans 16px/25px, weight 500, #353535 -> hover #e73c17) */}
        <h5 className="mb-[8px] min-h-[44px] font-work-sans text-[14px] font-medium leading-[1.5625] text-[#353535] lg:min-h-[50px] lg:text-[16px]">
          <Link
            href={product.href}
            onClick={() => trackRecentlyViewed(product.id)}
            className="line-clamp-2 transition-colors duration-300 hover:text-[#e73c17]"
          >
            {product.title}
          </Link>
        </h5>

        {/* Price (.product-item-price: Poppins 18px, weight 500, line-height 1, #e73c17, mb 17px) */}
        <div className="mb-[17px] inline-flex flex-wrap items-center justify-center font-poppins text-[16px] font-medium leading-none text-[#e73c17] md:text-[18px]">
          <span>{product.price}</span>
          {product.originalPrice && (
            <span className="ml-[5px] text-[14px] font-medium leading-none text-[#9b9a9a] line-through decoration-[#9b9a9a]/35 md:text-[16px]">
              {product.originalPrice}
            </span>
          )}
        </div>

        {/* 5-Star Rating Row (.product-item-review-icon: 14px, #ff9923) */}
        <div className="mt-auto flex items-center justify-center gap-[3px] leading-none">
          {[1, 2, 3, 4, 5].map((star) => {
            const filled =
              product.rating <= 0 || star <= Math.round(product.rating);
            return (
              <svg
                key={star}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={filled ? "text-[#ff9923]" : "text-[#d5d7dc]"}
              >
                <path d="M12 1.75l3.09 6.26 6.91 1.01-5 4.87 1.18 6.88L12 17.52l-6.18 3.25L7 13.89 2 9.02l6.91-1.01L12 1.75z" />
              </svg>
            );
          })}
        </div>
      </div>

      <QuickViewModal
        product={quickViewOpen ? product : null}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );

  // Add subtle white spacing when rendered inside flush showcase carousels so #f0f2f5 cards stay separated
  if (variant === "showcase") {
    return <div className="h-full px-[7px]">{cardInner}</div>;
  }

  return cardInner;
}
