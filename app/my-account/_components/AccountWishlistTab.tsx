"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { AccountWishlistItem } from "./myAccountData";

interface AccountWishlistTabProps {
  items: AccountWishlistItem[];
  onRemoveItem: (id: number) => void;
}

export default function AccountWishlistTab({
  items,
  onRemoveItem,
}: AccountWishlistTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4">
        <div>
          <h2 className="text-[20px] font-semibold text-black">
            Wishlist Items
          </h2>
          <p className="mt-0.5 text-[13px] text-[#636363]">
            Your saved products ready to move into your shopping cart.
          </p>
        </div>

        <Link
          href="/wishlist"
          className="rounded-[4px] border border-[#e4e4e4] bg-white px-4 py-2 text-[12.5px] font-medium text-black transition-colors hover:border-black"
        >
          Open Full Wishlist
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-6 text-[14px]">
          <span>Your wishlist is currently empty.</span>
          <Link
            href="/shop"
            className="rounded-[4px] bg-black px-5 py-2.5 text-[12px] font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#F03333]"
          >
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-[6px] border border-[#ebebeb] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Link
                  href={item.href}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-1.5"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div>
                  <span className="text-[11px] uppercase tracking-wide text-[#888888]">
                    {item.category}
                  </span>
                  <Link
                    href={item.href}
                    className="block text-[14px] font-medium text-black hover:text-[#F03333]"
                  >
                    {item.title}
                  </Link>
                  <div className="mt-1 flex items-center gap-2 text-[13.5px] font-semibold text-[#F03333]">
                    {item.originalPrice && (
                      <del className="text-[12px] font-normal text-[#999999]">
                        {item.originalPrice}
                      </del>
                    )}
                    <span>{item.price}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href="/cart"
                  className="inline-flex h-[38px] items-center gap-1.5 rounded-[4px] bg-black px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#F03333]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Add to Cart</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#767676] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
