import {
  shopProducts,
  ShopProduct,
} from "@/app/shop/_components/shopData";

export interface ProductDetailData extends ShopProduct {
  sku: string;
  vendor: string;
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
    vendor: "Wpbingo",
    specs: [
      "5.0 inch HD Screen",
      "Android 4.4 KitKat OS",
      "1.4 GHz Quad Core™ Processor",
      "20 MP front Camera",
    ],
    tags: ["Hot", "Trend"],
    images: [found.frontImage, found.backImage, found.frontImage],
    categorySlug: categoryToSlug[found.category] ?? "accessories",
  };
}
