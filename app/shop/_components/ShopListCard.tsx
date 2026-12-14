"use client";

import { useState } from "react";
import Link from "next/link";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { ShopProduct } from "./shopData";
import QuickViewModal from "@/app/(home)/_components/digic-deals/QuickViewModal";
import { trackRecentlyViewed } from "@/app/(home)/_components/digic-deals/browsingHistory";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";

interface ShopListCardProps {
  product: ShopProduct;
}

export default function ShopListCard({ product }: ShopListCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addProductToCart } = useCartActions();

  const handleAdd = async () => {
    if (product.outOfStock) return;
    await addProductToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="group flex flex-col gap-6 border border-[#ebebeb] bg-white p-5 transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:flex-row">
      {/* Thumbnail with Slide Hover Swap */}
      <div className="relative h-[220px] w-full shrink-0 overflow-hidden sm:w-[220px]">
        {product.discountBadge && (
          <span className="absolute left-2 top-2 z-10 inline-flex h-[18px] min-w-[40px] items-center justify-center rounded-full bg-[#FF0404] px-[5px] text-[11px] font-medium text-white">
            {product.discountBadge}
          </span>
        )}
        {product.outOfStock ? (
          <span className="absolute right-2 top-2 z-10 inline-flex h-[18px] items-center justify-center rounded-full bg-[#b3b3b3] px-2 text-[11px] font-medium text-white">
            Out Of Stock
          </span>
        ) : (
          product.isHot && (
            <span className="absolute right-2 top-2 z-10 inline-flex h-[18px] min-w-[40px] items-center justify-center rounded-full bg-[#ff9900] px-[5px] text-[11px] font-medium text-white">
              Hot
            </span>
          )
        )}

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
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <div
              className={`flex items-center ${
                product.rating > 0 ? "text-[#ffb800]" : "text-[#d4d4d4]"
              }`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="text-[12px] text-[#636363]">
              ({product.reviews})
            </span>
          </div>

          {product.verifiedSeller !== false && (
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>{product.sellerName ?? "Official Seller"}</span>
            </span>
          )}
        </div>

        <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-[#636363]">
          <span>
            {product.category} &bull; {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#e4e4e4] bg-[#fafafa] px-2 py-0.5 text-[11px] text-black">
            <ShieldCheck className="h-3 w-3 text-[#F03333]" />
            {product.warranty}
          </span>
          <span className="rounded-[3px] border border-[#e4e4e4] bg-[#fafafa] px-2 py-0.5 text-[11px] font-medium text-black">
            MOQ: {product.moq} {product.moq === 1 ? "pc" : "pcs"}
          </span>
        </div>

        <h3 className="mb-2 text-[17px] font-medium text-[#0066cc]">
          <Link
            href={product.href}
            onClick={() => trackRecentlyViewed(product.id)}
            className="hover:underline"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mb-3 text-[13px] leading-[1.6] text-[#636363]">
          Engineered for reliable performance and modern everyday convenience
          with crisp build quality.
        </p>

        <div className="mb-4 flex items-center gap-2 text-[16px]">
          {product.originalPrice ? (
            <>
              <del className="text-[14px] text-[#636363]">
                {product.originalPrice}
              </del>
              <span className="font-medium text-[#FF0404]">
                {product.price}
              </span>
            </>
          ) : (
            <span className="font-medium text-black">{product.price}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {product.outOfStock ? (
            <Link
              href={product.href}
              className="inline-flex h-9 items-center bg-black px-5 text-[12px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
            >
              Read more
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-9 cursor-pointer items-center bg-black px-5 text-[12px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
            >
              {added ? "Added ✓" : "Add to cart"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            className="inline-flex h-9 cursor-pointer items-center border border-[#dcdcdc] px-4 text-[12px] font-medium text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
          >
            Quick View
          </button>
        </div>
      </div>

      <QuickViewModal
        product={quickViewOpen ? product : null}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );
}
