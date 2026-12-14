"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { DigicDealProduct } from "./digicDealsData";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";

interface QuickViewModalProps {
  product: DigicDealProduct | null;
  onClose: () => void;
}

export default function QuickViewModal({
  product,
  onClose,
}: QuickViewModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const minQty = Math.max(1, product?.moq ?? 1);
  const [quantity, setQuantity] = useState(minQty);
  const [added, setAdded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { addProductToCart } = useCartActions();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveImgIndex(0);
    setQuantity(Math.max(1, product?.moq ?? 1));
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product || !mounted) return null;

  const images = [product.frontImage, product.backImage];

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-poppins"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view of ${product.title}`}
    >
      <div
        className="relative grid w-full max-w-[900px] grid-cols-1 overflow-hidden bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#333333] transition-colors hover:bg-[#F03333] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Product Image Slider */}
        <div className="relative flex flex-col items-center justify-center border-b border-[#ebebeb] bg-[#fafafa] p-6 md:border-b-0 md:border-r">
          {product.discountBadge && (
            <span className="absolute left-4 top-4 z-10 inline-flex h-[18px] min-w-[40px] items-center justify-center rounded-full bg-[#FF0404] px-[5px] text-[11px] font-medium text-white">
              {product.discountBadge}
            </span>
          )}

          <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[320px]">
            <img
              src={images[activeImgIndex]}
              alt={product.title}
              className="max-h-full w-auto object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setActiveImgIndex((prev) => (prev === 0 ? 1 : 0))
              }
              aria-label="Previous image"
              className="absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#333333] shadow-sm transition-colors hover:bg-[#F03333] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveImgIndex((prev) => (prev === 1 ? 0 : 1))
              }
              aria-label="Next image"
              className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#333333] shadow-sm transition-colors hover:bg-[#F03333] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 flex items-center gap-2.5">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImgIndex(idx)}
                className={`h-14 w-14 cursor-pointer overflow-hidden border bg-white p-1 transition-colors ${
                  activeImgIndex === idx
                    ? "border-[#F03333]"
                    : "border-[#e5e5e5] hover:border-[#999999]"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <h2 className="pr-6 text-[22px] font-medium leading-[1.3] text-black">
            {product.title}
          </h2>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <div
              className={`flex items-center ${
                product.rating > 0 ? "text-[#ffb800]" : "text-[#d4d4d4]"
              }`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="text-[12px] text-[#636363]">
              ({product.reviews} customer review{product.reviews === 1 ? "" : "s"})
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2.5 border-b border-[#ebebeb] pb-4 text-[20px]">
            {product.originalPrice ? (
              <>
                <del className="text-[16px] font-normal text-[#999999]">
                  {product.originalPrice}
                </del>
                <span className="font-semibold text-[#FF0404]">
                  {product.price}
                </span>
              </>
            ) : (
              <span className="font-semibold text-black">{product.price}</span>
            )}
          </div>

          {/* Short Description */}
          <p className="mt-4 text-[13px] leading-[1.6] text-[#636363]">
            High-quality performance, modern minimalist design, and reliable
            everyday durability backed by official warranty.
          </p>

          {/* Quantity + Add to Cart */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex h-[42px] items-center border border-[#dcdcdc]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(minQty, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-9 cursor-pointer items-center justify-center text-[16px] text-[#333333] hover:bg-[#f5f5f5]"
              >
                -
              </button>
              <span className="w-10 text-center text-[14px] font-medium text-black">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) =>
                    product.stock && product.stock > 0
                      ? Math.min(product.stock, q + 1)
                      : q + 1
                  )
                }
                aria-label="Increase quantity"
                className="flex h-full w-9 cursor-pointer items-center justify-center text-[16px] text-[#333333] hover:bg-[#f5f5f5]"
              >
                +
              </button>
            </div>

            {product.outOfStock ? (
              <Link
                href={product.href}
                onClick={onClose}
                className="flex h-[42px] flex-1 items-center justify-center bg-black px-6 text-[12px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
              >
                Read more
              </Link>
            ) : (
              <button
                type="button"
                onClick={async () => {
                  await addProductToCart(product, { quantity });
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1600);
                }}
                className="flex h-[42px] flex-1 cursor-pointer items-center justify-center bg-black px-6 text-[12px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
              >
                {added ? "Added to cart ✓" : "Add to cart"}
              </button>
            )}
          </div>

          {/* Meta */}
          <div className="mt-5 space-y-1 border-t border-[#ebebeb] pt-4 text-[12.5px] text-[#636363]">
            <div>
              <span className="font-medium text-black">Category:</span>{" "}
              <Link
                href="/shop"
                onClick={onClose}
                className="hover:text-[#F03333]"
              >
                {product.category}
              </Link>
            </div>
            <div>
              <span className="font-medium text-black">Availability:</span>{" "}
              <span
                className={
                  product.outOfStock ? "text-[#FF0404]" : "text-[#16a34a]"
                }
              >
                {product.outOfStock ? "Out of stock" : "In stock"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
