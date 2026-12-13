"use client";

import React, { useState } from "react";
import { X, Star } from "lucide-react";
import type {
  AdminBrand,
  AdminCategory,
  AdminProduct,
} from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface ProductPreviewModalProps {
  product: AdminProduct;
  categories: AdminCategory[];
  brands: AdminBrand[];
  onClose: () => void;
}

export default function ProductPreviewModal({
  product,
  categories,
  brands,
  onClose,
}: ProductPreviewModalProps) {
  const [hovered, setHovered] = useState(false);

  const brandName =
    brands.find((b) => b.id === product.brandId)?.name ?? "Electro";
  const categoryNames = product.categoryIds
    .map((id) => categories.find((c) => c.id === id)?.name)
    .filter(Boolean) as string[];

  const discount =
    product.salePrice && product.salePrice < product.regularPrice
      ? Math.round(
          ((product.regularPrice - product.salePrice) / product.regularPrice) *
            100
        )
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
      <div className="w-full max-w-2xl rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#767676]">
              Storefront Card Preview &middot; Hover image to swap
            </span>
            <h3 className="text-[17px] font-semibold text-black">
              {product.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] p-1 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-6"
          >
            {discount > 0 && (
              <span className="absolute left-3 top-3 rounded-[4px] bg-[#F03333] px-2 py-0.5 text-[11px] font-semibold text-white">
                -{discount}%
              </span>
            )}
            {product.isHot && (
              <span className="absolute right-3 top-3 rounded-[4px] bg-black px-2 py-0.5 text-[11px] font-semibold uppercase text-white">
                Hot
              </span>
            )}
            <img
              src={hovered ? product.backImage : product.frontImage}
              alt={product.title}
              className="max-h-full max-w-full object-contain transition-transform duration-300"
            />
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge label={brandName} tone="dark" />
              {categoryNames.map((name) => (
                <StatusBadge key={name} label={name} tone="neutral" />
              ))}
            </div>

            <div className="flex items-center gap-2 text-[13px] text-[#636363]">
              <div className="flex items-center gap-0.5 text-amber-500">
                <Star className="h-4 w-4 fill-amber-500" />
                <span className="ml-1 font-semibold text-black">
                  {product.rating}
                </span>
              </div>
              <span>({product.reviewsCount} reviews)</span>
              <span>&middot;</span>
              <span>SKU: {product.sku}</span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-[24px] font-bold text-[#F03333]">
                ${(product.salePrice ?? product.regularPrice).toFixed(2)}
              </span>
              {product.salePrice && (
                <span className="text-[15px] text-[#999999] line-through">
                  ${product.regularPrice.toFixed(2)}
                </span>
              )}
            </div>

            {product.colors.length > 0 && (
              <div>
                <p className="mb-1.5 text-[11.5px] font-semibold uppercase text-[#636363]">
                  Colors
                </p>
                <div className="flex gap-2">
                  {product.colors.map((hex) => (
                    <span
                      key={hex}
                      className="h-5 w-5 rounded-full border border-[#d4d4d4]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.storageOptions.length > 0 && (
              <div>
                <p className="mb-1.5 text-[11.5px] font-semibold uppercase text-[#636363]">
                  Variants
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.storageOptions.map((opt) => (
                    <span
                      key={opt}
                      className="rounded-[4px] border border-[#e4e4e4] px-2.5 py-1 text-[11.5px] font-medium text-black"
                    >
                      {opt}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.specs.length > 0 && (
              <ul className="list-disc space-y-1 pl-4 text-[12.5px] text-[#555555]">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
