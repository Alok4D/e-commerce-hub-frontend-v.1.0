"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, Heart, ShieldCheck, Shuffle } from "lucide-react";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { ProductDetailData } from "./productLookup";
import WishlistModal from "@/app/(home)/_components/digic-deals/WishlistModal";
import { useCompare } from "@/app/compare/_components/CompareContext";

interface ProductSummaryProps {
  product: ProductDetailData;
  backendProductId?: string;
  dealEndsAt?: string;
}

export default function ProductSummary({
  product,
  backendProductId,
  dealEndsAt,
}: ProductSummaryProps) {
  const router = useRouter();
  const { addProductToCart, toggleProductWishlist, isWishlisted } =
    useCartActions();
  const [isAddingCart, setIsAddingCart] = useState(false);

  const minOrderQty = Math.max(1, product.moq || 1);
  const [quantity, setQuantity] = useState(minOrderQty);
  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const { addToCompare, isInCompare } = useCompare();
  const compared = isInCompare(product.id);
  const wishlisted = isWishlisted(product);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const initialSeconds = useMemo(() => {
    if (dealEndsAt) {
      const diff = Math.floor((new Date(dealEndsAt).getTime() - Date.now()) / 1000);
      if (diff > 60) return diff;
    }
    return 2 * 86400 + 14 * 3600 + 35 * 60 + 20;
  }, [dealEndsAt]);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [initialSeconds]);

  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, "0");
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const productPayload = useMemo(
    () => ({
      ...product,
      backendId: product.backendId || backendProductId,
    }),
    [product, backendProductId]
  );

  const handleAddToCart = async () => {
    if (product.outOfStock) return;
    setIsAddingCart(true);
    try {
      await addProductToCart(productPayload, { quantity });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } finally {
      setIsAddingCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (product.outOfStock) return;
    setIsAddingCart(true);
    try {
      await addProductToCart(productPayload, { quantity });
    } finally {
      setIsAddingCart(false);
    }
    router.push("/checkout");
  };

  const handleWishlistClick = async () => {
    await toggleProductWishlist(productPayload);
    setWishlistOpen(true);
  };

  return (
    <div className="font-poppins text-[13px] text-[#636363]">
      <h1 className="text-[26px] font-medium leading-[1.25] text-black sm:text-[30px]">
        {product.title}
      </h1>

      {/* Brand + Rating */}
      <div className="mt-2.5 flex flex-wrap items-center gap-4">
        <div>
          <span className="text-[#636363]">Brand : </span>
          <Link
            href={
              product.brand
                ? `/shop?brand=${encodeURIComponent(product.brand)}`
                : "/shop"
            }
            className="font-medium text-black transition-colors hover:text-[#F03333]"
          >
            {product.brand}
          </Link>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            className={`flex items-center ${
              product.rating > 0 ? "text-[#ffb800]" : "text-[#d4d4d4]"
            }`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span>({product.reviews} customer review)</span>
        </div>
      </div>

      {/* Price + Discount */}
      <div className="mt-4 flex items-center gap-3 border-b border-[#ebebeb] pb-4">
        {product.originalPrice ? (
          <>
            <del className="text-[18px] text-[#999999]">
              {product.originalPrice}
            </del>
            <span className="text-[24px] font-medium text-[#FF0404]">
              {product.price}
            </span>
          </>
        ) : (
          <span className="text-[24px] font-medium text-black">
            {product.price}
          </span>
        )}
        {product.discountBadge && (
          <span className="rounded-full bg-[#FF0404] px-2.5 py-0.5 text-[11px] font-medium text-white">
            {product.discountBadge}
          </span>
        )}
      </div>

      {/* Verified Seller & Trust Badges */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px]">
        <div className="flex items-center gap-1.5">
          <span className="text-[#636363]">Sold By : </span>
          <Link
            href={product.vendorSlug ? `/store/${product.vendorSlug}` : "/shop"}
            className="font-medium text-[#0066cc] hover:underline"
          >
            {product.vendor}
          </Link>
          {product.verifiedSeller !== false && (
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>Verified Official Seller</span>
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-0.5 text-[11.5px] font-medium text-black">
          <ShieldCheck className="h-3.5 w-3.5 text-[#F03333]" />
          <span>{product.warranty}</span>
        </span>

        <span className="rounded-[3px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-0.5 text-[11.5px] font-medium text-black">
          MOQ: {minOrderQty} {minOrderQty === 1 ? "pc" : "pcs"}
        </span>
      </div>

      {/* Bullet Specs */}
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] text-[#636363]">
        {product.specs.map((spec) => (
          <li key={spec}>{spec}</li>
        ))}
      </ul>

      {/* Countdown Box */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-[#ebebeb] bg-[#fafafa] px-5 py-3.5">
        <div>
          <h2 className="text-[14px] font-semibold uppercase text-[#F03333]">
            Hurry Up !
          </h2>
          <p className="text-[12px] text-[#636363]">Offer end in :</p>
        </div>

        <div className="flex items-center gap-2.5">
          {[
            { val: days, label: "Days" },
            { val: hours, label: "Hours" },
            { val: mins, label: "Mins" },
            { val: secs, label: "Secs" },
          ].map((u) => (
            <div key={u.label} className="text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[14px] font-semibold tabular-nums text-black">
                {u.val}
              </div>
              <span className="mt-1 block text-[10px] uppercase text-[#636363]">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quantity + Add to cart + Buy Now */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex h-[46px] items-center border border-[#dcdcdc]">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(minOrderQty, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-full w-10 cursor-pointer items-center justify-center text-[16px] text-black hover:bg-[#f5f5f5]"
          >
            -
          </button>
          <span className="w-12 text-center text-[14px] font-medium text-black">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              setQuantity((q) =>
                product.stock && product.stock > 0
                  ? Math.min(product.stock, q + 1)
                  : q + 1
              )
            }
            aria-label="Increase quantity"
            className="flex h-full w-10 cursor-pointer items-center justify-center text-[16px] text-black hover:bg-[#f5f5f5]"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isAddingCart || product.outOfStock}
          className="flex h-[46px] flex-1 cursor-pointer items-center justify-center bg-black px-6 text-[13px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#F03333] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAddingCart
            ? "Adding..."
            : addedToCart
              ? "Added to cart ✓"
              : product.outOfStock
                ? "Out of stock"
                : "Add to cart"}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={isAddingCart || product.outOfStock}
          className="flex h-[46px] cursor-pointer items-center justify-center bg-[#F03333] px-7 text-[13px] font-medium uppercase tracking-wider text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy Now
        </button>
      </div>

      {/* Wishlist & Compare */}
      <div className="mt-4 flex flex-wrap items-center gap-6 border-b border-[#ebebeb] pb-5">
        <button
          type="button"
          onClick={handleWishlistClick}
          className={`inline-flex cursor-pointer items-center gap-2 text-[13px] transition-colors hover:text-[#F03333] ${
            wishlisted ? "font-medium text-[#F03333]" : "text-black"
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          <span>{wishlisted ? "Browse wishlist (Saved)" : "Browse wishlist"}</span>
        </button>

        <button
          type="button"
          onClick={() => addToCompare(product)}
          className={`inline-flex cursor-pointer items-center gap-2 text-[13px] transition-colors hover:text-[#F03333] ${
            compared ? "font-medium text-[#F03333]" : "text-black"
          }`}
        >
          <Shuffle className="h-4 w-4" />
          <span>{compared ? "Browse compare" : "Compare"}</span>
        </button>
      </div>

      <WishlistModal
        open={wishlistOpen}
        initialProduct={product}
        onClose={() => setWishlistOpen(false)}
      />

      {/* Product Meta */}
      <div className="mt-5 space-y-1.5 text-[13px]">
        <div>
          <span className="text-[#999999]">SKU: </span>
          <span className="text-black">{product.sku}</span>
        </div>
        <div>
          <span className="text-[#999999]">Category: </span>
          <Link
            href={`/category/${product.categorySlug}`}
            className="text-black transition-colors hover:text-[#F03333]"
          >
            {product.category}
          </Link>
        </div>
        <div>
          <span className="text-[#999999]">Tags: </span>
          <span className="text-black">{product.tags.join(", ")}</span>
        </div>
        <div>
          <span className="text-[#999999]">Brand: </span>
          <Link
            href="/shop"
            className="text-black transition-colors hover:text-[#F03333]"
          >
            {product.brand}
          </Link>
        </div>
      </div>

      {/* Share */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-[#999999]">Share :</span>
        {["Facebook", "Twitter", "LinkedIn", "Pinterest"].map((platform) => (
          <a
            key={platform}
            href={`https://${platform.toLowerCase()}.com`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-[#ebebeb] px-2.5 py-1 text-[11px] text-[#636363] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
          >
            {platform}
          </a>
        ))}
      </div>
    </div>
  );
}
