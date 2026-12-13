"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useGetProductBySlugQuery } from "@/lib/feature/catalog/catalogApi";
import type { WarrantyOption } from "@/app/(home)/_components/digic-deals/digicDealsData";
import { getProductBySlug, ProductDetailData } from "./productLookup";
import ProductGallery from "./ProductGallery";
import ProductSummary from "./ProductSummary";
import ProductTabs from "./ProductTabs";

interface ProductDetailClientProps {
  slug: string;
}

export default function ProductDetailClient({
  slug,
}: ProductDetailClientProps) {
  const { data: apiRes } = useGetProductBySlugQuery(slug);
  const fallbackProduct = useMemo(() => getProductBySlug(slug), [slug]);

  const product: ProductDetailData = useMemo(() => {
    const p = apiRes?.data?.product;
    if (!p) return fallbackProduct;

    const categoryObj =
      typeof p.category === "string"
        ? { name: "Electronics", slug: "accessories" }
        : p.category;
    const brandObj =
      typeof p.brand === "string" ? { name: "Electro" } : p.brand;

    return {
      id: fallbackProduct.id,
      title: p.title,
      category: categoryObj.name,
      categorySlug: categoryObj.slug || "accessories",
      rating: p.rating,
      reviews: p.reviewsCount,
      price: p.priceRangeText || `$${p.effectivePrice.toFixed(2)}`,
      originalPrice: p.salePrice ? `$${p.regularPrice.toFixed(2)}` : undefined,
      discountBadge: p.discountBadge || undefined,
      isHot: p.isHot,
      outOfStock: p.outOfStock || p.stock <= 0,
      frontImage: p.frontImage,
      backImage: p.backImage,
      images:
        p.images && p.images.length > 0
          ? p.images
          : [p.frontImage, p.backImage],
      href: `/product/${p.slug}`,
      verifiedSeller: p.verifiedSeller,
      sellerName: p.sellerName,
      vendor: p.sellerName || "Electro Official Store",
      warranty: (p.warranty || "1 Year Official") as WarrantyOption,
      moq: p.moq ?? 1,
      numericPrice: p.effectivePrice,
      brand: brandObj.name,
      color: p.colors?.[0] || "Black",
      popularity: p.popularity ?? 100,
      sku: p.sku,
      description: p.description || fallbackProduct.description,
      specs: p.specs && p.specs.length > 0 ? p.specs : fallbackProduct.specs,
      tags: p.tags && p.tags.length > 0 ? p.tags : fallbackProduct.tags,
    };
  }, [apiRes, fallbackProduct]);

  return (
    <>
      {/* Breadcrumb */}
      <div
        className="mb-[35px] w-full bg-cover bg-center bg-no-repeat py-[30px]"
        style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
            <Link href="/" className="transition-colors hover:text-[#F03333]">
              Home
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <Link href="/shop" className="transition-colors hover:text-[#F03333]">
              Shop
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <Link
              href={`/category/${product.categorySlug}`}
              className="transition-colors hover:text-[#F03333]"
            >
              {product.category}
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Main Product Content */}
      <div className="mx-auto max-w-[1440px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ProductGallery
            title={product.title}
            images={product.images}
            discountBadge={product.discountBadge}
            isHot={product.isHot}
            outOfStock={product.outOfStock}
          />
          <ProductSummary product={product} />
        </div>

        <ProductTabs product={product} />
      </div>
    </>
  );
}
