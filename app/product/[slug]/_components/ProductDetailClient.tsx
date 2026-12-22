"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { useGetProductBySlugQuery } from "@/lib/feature/catalog/catalogApi";
import {
  digicDealsProducts,
  type WarrantyOption,
} from "@/app/(home)/_components/digic-deals/digicDealsData";
import {
  hashIdToNumber,
  mapBackendProductToDealCard,
} from "@/app/(home)/_lib/storefrontMappers";
import { trackRecentlyViewed } from "@/app/(home)/_components/digic-deals/browsingHistory";
import ShopCarouselRow from "@/app/shop/_components/ShopCarouselRow";
import { getProductBySlug, ProductDetailData } from "./productLookup";
import ProductGallery from "./ProductGallery";
import ProductSummary from "./ProductSummary";
import ProductTabs from "./ProductTabs";
import { ProductDetailSkeleton } from "./ProductDetailSkeleton";

interface ProductDetailClientProps {
  slug: string;
}

export default function ProductDetailClient({
  slug,
}: ProductDetailClientProps) {
  const { data: apiRes, isLoading, isFetching } = useGetProductBySlugQuery(slug);
  const fallbackProduct = useMemo(() => getProductBySlug(slug), [slug]);

  const backendProduct = apiRes?.data?.product;

  const product: ProductDetailData = useMemo(() => {
    const p = backendProduct;
    if (!p) return fallbackProduct;

    const categoryObj =
      typeof p.category === "string" || !p.category
        ? { name: "Electronics", slug: "accessories" }
        : p.category;
    const brandObj =
      typeof p.brand === "string" || !p.brand ? { name: "Electro" } : p.brand;

    const eff = Number(p.effectivePrice ?? p.regularPrice ?? 0);
    const reg = Number(p.regularPrice ?? eff);
    const fallbackImg =
      p.frontImage ||
      (Array.isArray(p.images) && p.images[0]) ||
      "/images/shop/cat-accessories.jpg";

    return {
      id: hashIdToNumber(p._id),
      backendId: p._id,
      slug: p.slug,
      title: p.title || fallbackProduct.title,
      category: categoryObj.name || "Electronics",
      categorySlug: categoryObj.slug || "accessories",
      rating: p.rating ?? 0,
      reviews: p.reviewsCount ?? 0,
      price: p.priceRangeText || `$${eff.toFixed(2)}`,
      numericPrice: eff,
      originalPrice: p.salePrice && reg > eff ? `$${reg.toFixed(2)}` : undefined,
      originalNumericPrice: p.salePrice && reg > eff ? reg : undefined,
      discountBadge: p.discountBadge || undefined,
      isHot: Boolean(p.isHot),
      outOfStock: Boolean(p.outOfStock || (p.stock ?? 0) <= 0),
      stock: p.stock ?? 0,
      frontImage: fallbackImg,
      backImage: p.backImage || fallbackImg,
      images:
        p.images && p.images.length > 0
          ? p.images
          : [fallbackImg, p.backImage || fallbackImg],
      href: `/product/${p.slug}`,
      verifiedSeller: Boolean(p.verifiedSeller),
      sellerName: p.sellerName || "Electro Official Store",
      vendor: p.sellerName || "Electro Official Store",
      vendorSlug:
        p.vendorSlug ||
        (typeof p.vendor === "object" && p.vendor ? p.vendor.shopSlug : undefined),
      warranty: (p.warranty || "1 Year Official") as WarrantyOption,
      moq: p.moq ?? 1,
      brand: brandObj.name || "Electro",
      color: p.colors?.[0] || "Black",
      popularity: p.popularity ?? 100,
      sku: p.sku || fallbackProduct.sku,
      description: p.description || fallbackProduct.description,
      specs: p.specs && p.specs.length > 0 ? p.specs : fallbackProduct.specs,
      tags: p.tags && p.tags.length > 0 ? p.tags : fallbackProduct.tags,
    };
  }, [backendProduct, fallbackProduct]);

  const relatedProducts = useMemo(() => {
    const apiRelated = apiRes?.data?.related;
    if (apiRelated && apiRelated.length > 0) {
      return apiRelated.map(mapBackendProductToDealCard);
    }
    return digicDealsProducts;
  }, [apiRes]);

  useEffect(() => {
    trackRecentlyViewed(product.id);
  }, [product.id]);

  if ((isLoading || isFetching) && !apiRes) {
    return <ProductDetailSkeleton />;
  }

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
          <ProductSummary
            product={product}
            backendProductId={backendProduct?._id}
            dealEndsAt={backendProduct?.dealEndsAt}
          />
        </div>

        <ProductTabs product={product} backendProductId={backendProduct?._id} />

        <div className="mt-10 pb-8">
          <ShopCarouselRow title="Related Products" products={relatedProducts} />
        </div>
      </div>
    </>
  );
}
