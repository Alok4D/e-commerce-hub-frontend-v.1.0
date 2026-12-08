"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, Shuffle, ArrowRight } from "lucide-react";
import { DigicDealProduct } from "@/app/(home)/_components/digic-deals/digicDealsData";
import CompareTable from "./CompareTable";

interface CompareModalProps {
  open: boolean;
  items: DigicDealProduct[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export default function CompareModal({
  open,
  items,
  onClose,
  onRemove,
  onClear,
}: CompareModalProps) {
  const [highlightDiff, setHighlightDiff] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 font-poppins"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Compare products"
    >
      <div
        className="animate-electro-zoom-in relative flex max-h-[88vh] w-full max-w-[1040px] flex-col bg-white shadow-2xl"
        style={{ animationDuration: "220ms" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebebeb] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Shuffle className="h-5 w-5 text-[#F03333]" />
            <h2 className="text-[18px] font-medium text-black">
              Compare ({items.length})
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {items.length > 1 && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-[12px] text-[#636363]">
                <input
                  type="checkbox"
                  checked={highlightDiff}
                  onChange={(e) => setHighlightDiff(e.target.checked)}
                  className="h-3.5 w-3.5 accent-black"
                />
                <span>Highlight differences</span>
              </label>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close compare modal"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e5e5e5] text-[#666666] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[14px] text-[#636363]">
                No products in your compare list yet.
              </p>
              <Link
                href="/shop"
                onClick={onClose}
                className="mt-4 inline-block bg-black px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <CompareTable
              items={items}
              onRemove={onRemove}
              onNavigate={onClose}
              highlightDifferences={highlightDiff}
            />
          )}
        </div>

        {/* Modal Footer (matching WishlistModal visual structure) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebebeb] bg-[#fafafa] px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/compare"
              onClick={onClose}
              className="inline-flex h-[40px] items-center bg-black px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              Open Compare Page
            </Link>

            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="h-[40px] cursor-pointer border border-[#d9d9d9] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#333333] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
              >
                Clear All
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 border border-black bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-black transition-colors hover:bg-black hover:text-white"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
