import React from "react";
import Link from "next/link";
import { DealProduct } from "./dealsData";

interface DealProductCardProps {
  product: DealProduct;
}

export default function DealProductCard({ product }: DealProductCardProps) {
  return (
    <div className="group relative flex h-full flex-col bg-white p-3 transition-shadow duration-200 hover:z-20 hover:shadow-[0_0_20px_rgba(0,0,0,0.12)] xl:px-4 xl:py-3.5">
      {/* Vertical divider on right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-4 bottom-4 w-[1px] bg-[#ebebeb] group-hover:opacity-0"
      />

      <div className="flex flex-1 flex-col">
        <Link
          href="/shop"
          className="mb-1.5 block text-[12px] text-[#7c7c7c] hover:text-[#333e48]"
        >
          {product.category}
        </Link>

        <h5 className="mb-2 line-clamp-2 min-h-[36px] text-[13.5px] font-bold leading-[1.35] text-[#0062bd]">
          <Link href={product.href} className="hover:underline">
            {product.title}
          </Link>
        </h5>

        <Link
          href={product.href}
          className="my-2 flex h-[145px] items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="text-[18px] font-normal text-[#333e48]">
            {product.price}
          </div>

          <Link
            href={product.href}
            aria-label={`Add ${product.title} to cart`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FED700] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ebca00] hover:shadow-md"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Hover Footer: Compare & Wishlist */}
      <div className="mt-2.5 border-t border-[#ebebeb] pt-2 opacity-0 transition-all duration-200 group-hover:opacity-100">
        <div className="flex items-center justify-between text-[12.5px] text-[#7c7c7c]">
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#333e48]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 2l3 3-3 3" />
              <path d="M3 11v-1a5 5 0 0 1 5-5h12" />
              <path d="M7 22l-3-3 3-3" />
              <path d="M21 13v1a5 5 0 0 1-5 5H4" />
            </svg>
            <span>Compare</span>
          </Link>

          <Link
            href="/wishlist"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#333e48]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            <span>Wishlist</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
