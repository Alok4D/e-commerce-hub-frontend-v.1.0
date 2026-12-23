"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import type { ProductCardVariantOption } from "@/lib/feature/catalog/catalogApi";
import { useProductCardVariant } from "../StorefrontVariantContext";
import { DigicDealProduct } from "./digicDealsData";
import ElehausProductCard from "./ElehausProductCard";
import QuickViewModal from "./QuickViewModal";
import { useCompare } from "@/app/compare/_components/CompareContext";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { trackRecentlyViewed } from "./browsingHistory";

interface DigicDealCardProps {
  product: DigicDealProduct;
  variant?: "deals" | "showcase";
  cardVariantOverride?: ProductCardVariantOption;
}

export default function DigicDealCard({
  product,
  variant = "deals",
  cardVariantOverride,
}: DigicDealCardProps) {
  const globalCardVariant = useProductCardVariant();
  const activeCardVariant = cardVariantOverride ?? globalCardVariant;
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCompare, isInCompare } = useCompare();
  const { addProductToCart, toggleProductWishlist, isWishlisted } =
    useCartActions();
  const compared = isInCompare(product.id);
  const wishlisted = isWishlisted(product);
  const isShowcase = variant === "showcase";

  if (activeCardVariant === "elehaus") {
    return <ElehausProductCard product={product} variant={variant} />;
  }

  const handleAddToCart = async () => {
    if (product.outOfStock) return;
    await addProductToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1600);
  };

  return (
    <div
      className={`group relative flex h-full flex-col bg-white transition-shadow duration-300 ${
        isShowcase
          ? "border-r border-[#ebebeb]"
          : "border border-[#e9e9e9]/50 hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
      }`}
    >
      {/* Badges */}
      {product.discountBadge && (
        <span className="absolute left-3 top-3 z-10 inline-flex h-[18px] min-w-[40px] items-center justify-center rounded-full bg-[#FF0404] px-[5px] text-[11px] font-medium leading-[18px] text-white">
          {product.discountBadge}
        </span>
      )}
      {product.outOfStock ? (
        <span className="absolute right-3 top-3 z-10 inline-flex h-[18px] items-center justify-center rounded-full bg-[#b3b3b3] px-2 text-[11px] font-medium leading-[18px] text-white">
          Out Of Stock
        </span>
      ) : (
        product.isHot && (
          <span className="absolute right-3 top-3 z-10 inline-flex h-[18px] min-w-[40px] items-center justify-center rounded-full bg-[#ff9900] px-[5px] text-[11px] font-medium leading-[18px] text-white">
            Hot
          </span>
        )
      )}

      {/* Product Image with Exact Digic Slide-Out / Slide-In Hover Swap */}
      <div className="relative flex aspect-square w-full items-center justify-center p-[5px]">
        <Link
          href={product.href}
          onClick={() => trackRecentlyViewed(product.id)}
          className="relative block h-full w-full overflow-hidden"
        >
          <img
            src={product.frontImage}
            alt={product.title}
            className="h-full w-full object-contain transition-all duration-500 ease-in-out group-hover:translate-x-full group-hover:opacity-0"
          />
          <img
            src={product.backImage}
            alt={product.title}
            className="absolute inset-0 h-full w-full -translate-x-6 object-contain opacity-0 transition-all duration-500 ease-in-out group-hover:translate-x-0 group-hover:opacity-100"
          />
        </Link>

        {/* Out of Stock Badge removed from bottom (now top-right) */}

        {/* Exact .product-button Slide-Up White Bar with Black Tooltips */}
        <div className="invisible absolute bottom-0 left-0 z-20 flex w-full translate-y-4 justify-center gap-2.5 bg-white px-[15px] py-[6px] opacity-0 transition-all duration-300 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <div className="group/btn relative">
            {product.outOfStock ? (
              <Link
                href={product.href}
                aria-label="Read more"
                className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-white text-black transition-colors duration-150 hover:bg-[#F03333] hover:text-white"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="6" width="16" height="15" rx="1.5" />
                  <path d="M9 10a3 3 0 0 0 6 0" />
                </svg>
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label="Add to cart"
                className={`flex h-[35px] w-[35px] cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ${
                  addedToCart
                    ? "bg-[#F03333] text-white"
                    : "bg-white text-black hover:bg-[#F03333] hover:text-white"
                }`}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="6" width="16" height="15" rx="1.5" />
                  <path d="M9 10a3 3 0 0 0 6 0" />
                </svg>
              </button>
            )}
            <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-150 group-hover/btn:visible group-hover/btn:opacity-100">
              {product.outOfStock
                ? "Out of stock"
                : addedToCart
                  ? "Added to cart ✓"
                  : "Add to cart"}
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-black" />
            </span>
          </div>

          <div className="group/btn relative">
            <button
              type="button"
              onClick={() => void toggleProductWishlist(product)}
              aria-label="Wishlist"
              className={`flex h-[35px] w-[35px] cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ${
                wishlisted
                  ? "bg-[#F03333] text-white"
                  : "bg-white text-black hover:bg-[#F03333] hover:text-white"
              }`}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
            <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-150 group-hover/btn:visible group-hover/btn:opacity-100">
              {wishlisted ? "In Wishlist" : "Wishlist"}
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-black" />
            </span>
          </div>

          <div className="group/btn relative">
            <button
              type="button"
              onClick={() => addToCompare(product)}
              aria-label="Compare"
              className={`flex h-[35px] w-[35px] cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ${
                compared
                  ? "bg-[#F03333] text-white"
                  : "bg-white text-black hover:bg-[#F03333] hover:text-white"
              }`}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 3h5v5" />
                <path d="M4 20 21 3" />
                <path d="M21 16v5h-5" />
                <path d="m15 15 6 6" />
                <path d="M4 4l5 5" />
              </svg>
            </button>
            <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-150 group-hover/btn:visible group-hover/btn:opacity-100">
              {compared ? "In Compare" : "Compare"}
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-black" />
            </span>
          </div>

          <div className="group/btn relative">
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              aria-label="Quick View"
              className="flex h-[35px] w-[35px] cursor-pointer items-center justify-center rounded-full bg-white text-black transition-colors duration-150 hover:bg-[#F03333] hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-black px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-150 group-hover/btn:visible group-hover/btn:opacity-100">
              Quick View
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-black" />
            </span>
          </div>
        </div>
      </div>

      {/* Product Content (.products-content) */}
      <div className="min-h-[146px] p-[16px] text-[13px] text-[#636363]">
        <div className="flex flex-col">
          {/* Rating + Verified Official Seller Badge */}
          <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex items-center gap-1">
              <div
                className={`flex items-center ${
                  product.rating > 0 ? "text-[#ffb800]" : "text-[#d4d4d4]"
                }`}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill={
                      product.rating > 0 && star <= Math.round(product.rating)
                        ? "currentColor"
                        : product.rating === 0
                          ? "currentColor"
                          : "none"
                    }
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="text-[11px] text-[#636363]">
                ({product.reviews})
              </span>
            </div>

            {product.verifiedSeller !== false && (
              <span
                title={product.sellerName ?? "Verified Official Seller"}
                className="inline-flex items-center gap-1 rounded-[3px] bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700"
              >
                <BadgeCheck className="h-3 w-3 shrink-0" />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Category */}
          <Link
            href="/shop"
            className="mb-0.5 text-[12px] font-normal text-[#636363] transition-colors hover:text-[#F03333]"
          >
            {product.category}
          </Link>

          {/* Title */}
          <h3 className="mb-1 text-[13.5px] font-normal leading-[1.35] text-[#0066cc]">
            <Link
              href={product.href}
              onClick={() => trackRecentlyViewed(product.id)}
              className="line-clamp-2 hover:underline"
            >
              {product.title}
            </Link>
          </h3>

          {/* Price & MOQ / Warranty strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[14.5px]">
            <div className="flex items-center gap-2">
              {product.originalPrice ? (
                <>
                  <del className="text-[12.5px] font-normal text-[#636363]">
                    {product.originalPrice}
                  </del>
                  <span className="font-medium text-[#FF0404]">
                    {product.price}
                  </span>
                </>
              ) : (
                <span className="font-normal text-black">{product.price}</span>
              )}
            </div>

            {product.moq && product.moq > 1 && (
              <span className="rounded-[3px] border border-[#ebebeb] bg-[#fafafa] px-1.5 py-0.5 text-[10px] font-medium text-[#555555]">
                MOQ: {product.moq} pcs
              </span>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal
        product={quickViewOpen ? product : null}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );
}
