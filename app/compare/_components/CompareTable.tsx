"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Star, Check } from "lucide-react";
import { DigicDealProduct } from "@/app/(home)/_components/digic-deals/digicDealsData";

interface CompareTableProps {
  items: DigicDealProduct[];
  onRemove: (id: number) => void;
  onNavigate?: () => void;
  highlightDifferences?: boolean;
}

export default function CompareTable({
  items,
  onRemove,
  onNavigate,
  highlightDifferences = false,
}: CompareTableProps) {
  const [addedId, setAddedId] = useState<number | null>(null);

  const handleAddToCart = (id: number) => {
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const isDifferent = (values: string[]) =>
    highlightDifferences && new Set(values).size > 1;

  const priceDiff = isDifferent(items.map((i) => i.price));
  const ratingDiff = isDifferent(items.map((i) => String(i.rating)));
  const stockDiff = isDifferent(
    items.map((i) => (i.outOfStock ? "Out of stock" : "In stock")),
  );
  const categoryDiff = isDifferent(items.map((i) => i.category));

  return (
    <div className="overflow-x-auto border border-[#ebebeb] bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left font-poppins text-[13px] text-[#636363]">
        <tbody>
          {/* Product Header Row */}
          <tr className="border-b border-[#ebebeb]">
            <th className="w-[170px] bg-[#f7f7f7] px-5 py-5 align-middle text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Product
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="relative min-w-[210px] border-l border-[#ebebeb] px-5 py-5 align-top text-center"
              >
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title} from compare`}
                  className="absolute right-3 top-3 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#d9d9d9] bg-white text-[#666666] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="mx-auto mb-3 block h-28 w-28 border border-[#f0f0f0] bg-white p-2"
                >
                  <img
                    src={item.frontImage}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>

                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="block text-[13.5px] font-medium leading-[1.4] text-[#216FE6] transition-colors hover:text-[#F03333]"
                >
                  {item.title}
                </Link>

                <button
                  type="button"
                  disabled={item.outOfStock}
                  onClick={() => handleAddToCart(item.id)}
                  className={`mt-3.5 inline-flex h-[34px] cursor-pointer items-center justify-center gap-1.5 px-4 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                    item.outOfStock
                      ? "cursor-not-allowed bg-[#e5e5e5] text-[#888888]"
                      : addedId === item.id
                        ? "bg-[#16a34a] text-white"
                        : "bg-black text-white hover:bg-[#F03333]"
                  }`}
                >
                  {item.outOfStock ? (
                    "Out of Stock"
                  ) : addedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Added
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
              </td>
            ))}
          </tr>

          {/* Price Row */}
          <tr
            className={`border-b border-[#ebebeb] ${
              priceDiff ? "bg-[#fffbeb]" : ""
            }`}
          >
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Price
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center"
              >
                {item.originalPrice ? (
                  <div className="inline-flex items-center gap-2">
                    <del className="text-[12px] text-[#999999]">
                      {item.originalPrice}
                    </del>
                    <span className="text-[14px] font-semibold text-[#F03333]">
                      {item.price}
                    </span>
                  </div>
                ) : (
                  <span className="text-[14px] font-semibold text-black">
                    {item.price}
                  </span>
                )}
              </td>
            ))}
          </tr>

          {/* Rating Row */}
          <tr
            className={`border-b border-[#ebebeb] ${
              ratingDiff ? "bg-[#fffbeb]" : ""
            }`}
          >
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Rating
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center"
              >
                <div className="inline-flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < item.rating
                            ? "fill-[#ffb400] text-[#ffb400]"
                            : "fill-[#e0e0e0] text-[#e0e0e0]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#888888]">
                    ({item.reviews})
                  </span>
                </div>
              </td>
            ))}
          </tr>

          {/* Availability Row */}
          <tr
            className={`border-b border-[#ebebeb] ${
              stockDiff ? "bg-[#fffbeb]" : ""
            }`}
          >
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Availability
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center"
              >
                {item.outOfStock ? (
                  <span className="font-medium text-[#F03333]">
                    Out of Stock
                  </span>
                ) : (
                  <span className="font-medium text-[#16a34a]">In Stock</span>
                )}
              </td>
            ))}
          </tr>

          {/* Category Row */}
          <tr
            className={`border-b border-[#ebebeb] ${
              categoryDiff ? "bg-[#fffbeb]" : ""
            }`}
          >
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Category
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center text-[#636363]"
              >
                {item.category}
              </td>
            ))}
          </tr>

          {/* SKU Row */}
          <tr className="border-b border-[#ebebeb]">
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              SKU
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center text-[#636363]"
              >
                DGC-{String(item.id).padStart(4, "0")}
              </td>
            ))}
          </tr>

          {/* Warranty Row */}
          <tr>
            <th className="bg-[#f7f7f7] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Warranty
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="border-l border-[#ebebeb] px-5 py-3.5 text-center text-[#636363]"
              >
                1 Year Official Warranty
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
