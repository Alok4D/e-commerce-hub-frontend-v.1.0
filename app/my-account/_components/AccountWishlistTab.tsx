"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { AccountWishlistItem } from "./myAccountData";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";

interface AccountWishlistTabProps {
  items: AccountWishlistItem[];
  onRemoveItem: (id: number) => void;
}

export default function AccountWishlistTab({
  items,
  onRemoveItem,
}: AccountWishlistTabProps) {
  const { addProductToCart } = useCartActions();
  const [addedId, setAddedId] = useState<number | null>(null);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4">
        <div>
          <h2 className="text-[22px] font-semibold text-black">
            Wishlist Items
          </h2>
          <p className="mt-1 text-[13.5px] text-[#636363]">
            Saved products ready to add to your shopping cart.
          </p>
        </div>

        <Link
          href="/wishlist"
          className="border border-[#e4e4e4] bg-white px-4 py-2 text-[12px] font-medium uppercase tracking-[0.05em] text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
        >
          Open Full Wishlist
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e9e9e9] bg-[#fafafa] p-6 text-[14px]">
          <span>Your wishlist is currently empty.</span>
          <Link
            href="/shop"
            className="bg-black px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-[#e9e9e9] border border-[#e9e9e9] bg-white">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Link
                  href={item.href}
                  className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f4]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.04em] text-[#999999]">
                    {item.category}
                  </span>
                  <Link
                    href={item.href}
                    className="mt-0.5 block text-[15px] font-semibold text-black transition-colors hover:text-[#F03333]"
                  >
                    {item.title}
                  </Link>
                  <div className="mt-1 flex items-center gap-2 text-[14px] font-semibold text-[#F03333]">
                    {item.originalPrice && (
                      <del className="text-[12.5px] font-normal text-[#999999]">
                        {item.originalPrice}
                      </del>
                    )}
                    <span>{item.price}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {item.inStock ? (
                  <button
                    type="button"
                    onClick={async () => {
                      await addProductToCart({
                        id: item.id,
                        backendId: item.rawId,
                        title: item.title,
                        price: item.price,
                        originalPrice: item.originalPrice,
                        frontImage: item.image,
                        href: item.href,
                      });
                      setAddedId(item.id);
                      setTimeout(() => setAddedId(null), 1500);
                    }}
                    className="inline-flex h-[40px] cursor-pointer items-center gap-2 bg-black px-5 text-[12px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>
                      {addedId === item.id ? "Added ✓" : "Add to Cart"}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex h-[40px] items-center gap-2 bg-black px-5 text-[12px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333]"
                  >
                    <span>Read More</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center border border-[#e4e4e4] bg-white text-[#636363] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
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
