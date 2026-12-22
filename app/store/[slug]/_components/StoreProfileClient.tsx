"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Calendar,
  MapPin,
  Package,
  Phone,
  Search,
  Star,
  Store,
} from "lucide-react";
import { useGetPublicStoreBySlugQuery } from "@/lib/feature/vendor/vendorApi";
import { mapBackendProductToDealCard } from "@/app/(home)/_lib/storefrontMappers";
import DigicDealCard from "@/app/(home)/_components/digic-deals/DigicDealCard";

interface StoreProfileClientProps {
  slug: string;
}

export default function StoreProfileClient({ slug }: StoreProfileClientProps) {
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">(
    "default"
  );

  const { data: res, isLoading, isError } = useGetPublicStoreBySlugQuery({ slug });
  const storeData = res?.data;

  const filteredProducts = useMemo(() => {
    const raw = (storeData?.products ?? []).map(mapBackendProductToDealCard);
    const q = searchInput.trim().toLowerCase();
    const searched = q
      ? raw.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
      : raw;

    if (sortBy === "price-asc") {
      return [...searched].sort(
        (a, b) => (a.numericPrice ?? 0) - (b.numericPrice ?? 0)
      );
    }
    if (sortBy === "price-desc") {
      return [...searched].sort(
        (a, b) => (b.numericPrice ?? 0) - (a.numericPrice ?? 0)
      );
    }
    if (sortBy === "rating") {
      return [...searched].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return searched;
  }, [storeData?.products, searchInput, sortBy]);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="h-[220px] animate-pulse rounded-[8px] bg-[#f4f4f4]" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-[340px] animate-pulse rounded-[6px] border border-[#ebebeb] bg-[#fafafa]"
            />
          ))}
        </div>
      </main>
    );
  }

  if (isError || !storeData?.store) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
        <div className="mx-auto max-w-lg rounded-[8px] border border-[#ebebeb] bg-white p-10 text-center">
          <Store className="mx-auto h-12 w-12 text-[#b0b0b0]" />
          <h1 className="mt-4 text-[22px] font-semibold text-black">
            Vendor Store Not Found
          </h1>
          <p className="mt-2 text-[14px] text-[#636363]">
            This storefront may be pending approval or is no longer available.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-[42px] items-center justify-center rounded-[4px] bg-black px-6 text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            Browse All Products
          </Link>
        </div>
      </main>
    );
  }

  const { store } = storeData;

  return (
    <main className="bg-white pb-16">
      {/* Breadcrumb Strip */}
      <div className="border-b border-[#ebebeb] bg-[#fafafa] py-3">
        <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-4 text-[12.5px] text-[#767676] md:px-8">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-black">
            Marketplace
          </Link>
          <span>/</span>
          <span className="font-medium text-black">{store.shopName}</span>
        </div>
      </div>

      {/* Store Hero & Profile Card */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
        <div className="overflow-hidden rounded-[8px] border border-[#ebebeb] bg-white">
          <div className="relative h-[180px] w-full bg-[#1a1a1a] md:h-[240px]">
            {store.shopBanner ? (
              <img
                src={store.shopBanner}
                alt={`${store.shopName} banner`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-[#111111] via-[#262626] to-[#111111] text-white/20">
                <Store className="h-16 w-16" />
              </div>
            )}
          </div>

          <div className="relative px-6 pb-6 pt-4">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="-mt-14 h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-md">
                  <img
                    src={store.shopLogo || "/images/shop/cat-accessories.jpg"}
                    alt={store.shopName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-[24px] font-semibold tracking-tight text-black md:text-[28px]">
                      {store.shopName}
                    </h1>
                    {store.verifiedBadge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-emerald-700">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>Verified Seller</span>
                      </span>
                    )}
                  </div>
                  {store.description && (
                    <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#636363]">
                      {store.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#555555]">
                <div className="flex items-center gap-1.5 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] px-3 py-1.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-black">
                    {Number(store.avgRating || 0).toFixed(1)}
                  </span>
                  <span>Rating</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] px-3 py-1.5">
                  <Package className="h-3.5 w-3.5 text-black" />
                  <span className="font-semibold text-black">
                    {store.totalProducts}
                  </span>
                  <span>Products</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#767676]" />
                  <span>Joined {new Date(store.createdAt).getFullYear()}</span>
                </div>
              </div>
            </div>

            {(store.businessAddress || store.businessPhone) && (
              <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-[#f0f0f0] pt-3.5 text-[12.5px] text-[#636363]">
                {store.businessAddress && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#888888]" />
                    <span>{store.businessAddress}</span>
                  </span>
                )}
                {store.businessPhone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#888888]" />
                    <span>{store.businessPhone}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Products Grid */}
      <section className="mx-auto mt-8 max-w-[1440px] px-4 md:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-4 sm:flex-row sm:items-center">
          <p className="text-[13.5px] font-medium text-[#555555]">
            Showing{" "}
            <span className="font-semibold text-black">{filteredProducts.length}</span>{" "}
            products from <span className="font-semibold text-black">{store.shopName}</span>
          </p>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <div className="relative sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search in this store..."
                className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-9 pr-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "default" | "price-asc" | "price-desc" | "rating"
                )
              }
              className="h-[38px] rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[6px] border border-[#ebebeb] bg-white py-16 text-center">
            <p className="text-[14px] text-[#767676]">
              No products match your search in this store.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <DigicDealCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
