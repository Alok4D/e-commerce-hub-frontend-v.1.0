import {
  shopProducts,
  ShopProduct,
} from "@/app/shop/_components/shopData";

export interface ProductDetailData extends ShopProduct {
  sku: string;
  vendor: string;
  description: string;
  specs: string[];
  tags: string[];
  images: string[];
  categorySlug: string;
}

const categoryToSlug: Record<string, string> = {
  Accessories: "accessories",
  "Audio & Video": "audio-video",
  "Computer & Laptop": "computer-laptop",
  "Game & Video": "game-video",
  "Mobile & Tablet": "mobile-tablet",
  Speakers: "speakers",
};

export function getProductBySlug(slug: string): ProductDetailData {
  const normalized = slug.toLowerCase();
  const found =
    shopProducts.find((p) => p.href.endsWith(`/${normalized}`)) ??
    shopProducts[0];

  return {
    ...found,
    sku: `D2300-${found.id}`,
    vendor: found.sellerName ?? "Electro Official Store",
    description: `${found.title} is crafted with precision engineering and everyday reliability. Backed by ${found.warranty} from ${found.sellerName ?? "Electro Official Store"}.`,
    specs: [
      `${found.warranty} Included`,
      `Minimum Order Quantity (MOQ): ${found.moq} ${found.moq === 1 ? "pc" : "pcs"}`,
      "Official Genuine Hardware Guarantee",
      "Fast USB-C / Universal Compatibility",
    ],
    tags: found.isHot ? ["Hot", "Verified", found.brand] : ["Verified", found.brand],
    images: [found.frontImage, found.backImage, found.frontImage],
    categorySlug: categoryToSlug[found.category] ?? "accessories",
  };
}
