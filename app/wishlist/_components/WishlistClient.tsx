"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Copy, Check } from "lucide-react";
import { DigicDealProduct } from "@/app/(home)/_components/digic-deals/digicDealsData";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { useAppDispatch } from "@/lib/hooks/redux";
import { removeWishlistLocal } from "@/lib/feature/commerce/cartSlice";
import { WishlistSkeleton } from "@/components/skeletons/CommerceSkeletons";

export default function WishlistClient() {
  const dispatch = useAppDispatch();
  const { wishlist, isHydrated, addProductToCart, toggleProductWishlist } =
    useCartActions();

  const items: DigicDealProduct[] = wishlist.map((w) => ({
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
  }));

  const [addedId, setAddedId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const dateAdded = new Date().toLocaleDateString("en-US", {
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

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isHydrated) {
    return <WishlistSkeleton />;
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-16 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <h1 className="mb-6 text-[26px] font-medium text-black">Wishlist</h1>

      {items.length === 0 ? (
        <div className="border border-[#ebebeb] bg-[#fafafa] py-16 text-center">
          <p className="text-[15px] text-[#636363]">
            There are no products on the Wishlist!
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block bg-[#F03333] px-6 py-2.5 text-[12px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-black"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto border border-[#ebebeb] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#ebebeb] bg-[#f7f7f7] text-[12px] font-medium uppercase text-black">
                  <th className="w-12 px-4 py-3.5" />
                  <th className="px-4 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Stock Status</th>
                  <th className="px-4 py-3.5">Added Date</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebebeb]">
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[#fafafa]"
                  >
                    <td className="px-4 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleRemove(item)}
                        aria-label={`Remove ${item.title}`}
                        className="cursor-pointer p-1 text-[#888888] transition-colors hover:text-[#F03333]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-4">
                        <Link
                          href={item.href}
                          className="h-20 w-20 shrink-0 border border-[#ebebeb] bg-white p-1.5"
                        >
                          <img
                            src={item.frontImage}
                            alt={item.title}
                            className="h-full w-full object-contain"
                          />
                        </Link>
                        <div>
                          <Link
                            href={item.href}
                            className="text-[14px] font-medium text-black transition-colors hover:text-[#F03333]"
                          >
                            {item.title}
                          </Link>
                          <div className="mt-0.5 text-[12px] text-[#888888]">
                            {item.category}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      {item.originalPrice ? (
                        <div className="flex items-center gap-2">
                          <del className="text-[12.5px] text-[#999999]">
                            {item.originalPrice}
                          </del>
                          <span className="font-medium text-[#FF0404]">
                            {item.price}
                          </span>
                        </div>
                      ) : (
                        <span className="font-medium text-black">
                          {item.price}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={
                          item.outOfStock
                            ? "font-medium text-[#FF0404]"
                            : "font-medium text-[#16a34a]"
                        }
                      >
                        {item.outOfStock ? "Out Of Stock" : "In Stock"}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[12.5px] text-[#636363]">
                      {dateAdded}
                    </td>

                    <td className="px-4 py-4 text-right">
                      {item.outOfStock ? (
                        <Link
                          href={item.href}
                          className="inline-block bg-[#F03333] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-black"
                        >
                          Read more
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={async () => {
                            await addProductToCart(item);
                            setAddedId(item.id);
                            setTimeout(() => setAddedId(null), 1600);
                          }}
                          className="cursor-pointer bg-[#F03333] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-black"
                        >
                          {addedId === item.id ? "Added ✓" : "Add to cart"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Wishlist Share / Copy Link Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-black">
                Wishlist link:
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#dcdcdc] bg-white px-3.5 py-1.5 text-[12px] text-black transition-colors hover:border-[#F03333] hover:text-[#F03333]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16a34a]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>

            <Link
              href="/shop"
              className="border border-black bg-white px-5 py-2 text-[12px] font-medium uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
            >
              Continue Shopping
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
