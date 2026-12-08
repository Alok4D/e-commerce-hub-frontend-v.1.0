"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shuffle } from "lucide-react";
import { useCompare } from "./CompareContext";
import CompareTable from "./CompareTable";

export default function CompareClient() {
  const { items, removeFromCompare, clearCompare } = useCompare();
  const [highlightDiff, setHighlightDiff] = useState(false);

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-16 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[26px] font-medium text-black">
          Compare Products{" "}
          <span className="text-[16px] font-normal text-[#888888]">
            ({items.length})
          </span>
        </h1>

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-4">
            {items.length > 1 && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#636363]">
                <input
                  type="checkbox"
                  checked={highlightDiff}
                  onChange={(e) => setHighlightDiff(e.target.checked)}
                  className="h-4 w-4 accent-black"
                />
                <span>Highlight differences</span>
              </label>
            )}

            <button
              type="button"
              onClick={clearCompare}
              className="h-[38px] cursor-pointer border border-[#e5e5e5] bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#333333] transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="border border-[#ebebeb] bg-[#fafafa] px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#ebebeb] bg-white text-[#999999]">
            <Shuffle className="h-7 w-7" strokeWidth={1.6} />
          </div>
          <p className="text-[16px] font-medium text-black">
            No products added to compare yet.
          </p>
          <p className="mt-1.5 text-[13px] text-[#666666]">
            Click the Compare icon on any product to compare prices and specs
            side by side.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-black px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
          >
            Return to Shop
          </Link>
        </div>
      ) : (
        <CompareTable
          items={items}
          onRemove={removeFromCompare}
          highlightDifferences={highlightDiff}
        />
      )}
    </main>
  );
}
