"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { DigicDealProduct } from "./digicDealsData";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { useAppDispatch } from "@/lib/hooks/redux";
import { removeWishlistLocal } from "@/lib/feature/commerce/cartSlice";

interface WishlistModalProps {
  open: boolean;
  initialProduct: DigicDealProduct;
  onClose: () => void;
}

export default function WishlistModal({
  open,
  initialProduct,
  onClose,
}: WishlistModalProps) {
  const [mounted, setMounted] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const dispatch = useAppDispatch();
  const { wishlist, addProductToCart, toggleProductWishlist } = useCartActions();

  useEffect(() => {
    setMounted(true);
  }, []);

  const items: DigicDealProduct[] =
    wishlist.length > 0
      ? wishlist.map((w) => ({
          id: w.id,
          backendId: w.backendProductId,
          slug: w.slug,
          title: w.title,
          category: w.category,
          rating: w.rating ?? 0,
          reviews: w.reviews ?? 0,
          price: w.price,
          numericPrice: w.numericPrice,
          originalPrice: w.originalPrice,
          discountBadge: w.discountBadge,
          outOfStock: w.outOfStock,
          stock: w.stock,
          frontImage: w.frontImage,
          backImage: w.backImage,
          href: w.href,
          moq: w.moq,
        }))
      : [initialProduct];

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open || !mounted) return null;

  const todayStr = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleRemove = (item: DigicDealProduct) => {
    if (item.backendId) {
      void toggleProductWishlist(item);
    } else {
      dispatch(removeWishlistLocal(item.slug || String(item.id)));
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-poppins transition-opacity duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist modal"
    >
      <div
        className="animate-electro-zoom-in flex min-h-[430px] w-full max-w-[560px] flex-col justify-between bg-white p-6 shadow-2xl sm:p-7"
        style={{ animationDuration: "220ms" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-4">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-[#F03333]" strokeWidth={1.8} />
              <h3 className="text-[18px] font-medium text-black">
                Wishlist ({items.length})
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close wishlist"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] text-[#888888] transition-colors hover:border-black hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Wishlist Items */}
          {items.length === 0 ? (
            <div className="py-16 text-center text-[13px] text-[#636363]">
              There are no products on the Wishlist!
            </div>
          ) : (
            <ul className="max-h-[260px] divide-y divide-[#ebebeb] overflow-y-auto">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.title}`}
                      className="cursor-pointer p-1 text-[#636363] transition-colors hover:text-[#F03333]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>

                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="h-16 w-16 shrink-0 border border-[#ebebeb] bg-white p-1"
                    >
                      <img
                        src={item.frontImage}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block truncate text-[13.5px] font-semibold text-black transition-colors hover:text-[#F03333]"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-0.5 text-[13.5px] font-medium text-black">
                        {item.price}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-[#888888]">
                        {todayStr}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      await addProductToCart(item);
                      setAddedId(item.id);
                      setTimeout(() => setAddedId(null), 1600);
                    }}
                    className="shrink-0 cursor-pointer rounded-[2px] bg-[#F03333] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-black"
                  >
                    {addedId === item.id ? "Added ✓" : "Add to cart"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bottom Footer Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
          <Link
            href="/wishlist"
            onClick={onClose}
            className="bg-black px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
          >
            OPEN WISHLIST PAGE
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-black bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
          >
            CONTINUE SHOPPING →
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
