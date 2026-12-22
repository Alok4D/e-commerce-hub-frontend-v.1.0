import type {
  BackendBanner,
  BackendBrand,
  BackendCategory,
  BackendProduct,
} from "@/lib/feature/catalog/catalogApi";
import type { DigicDealProduct, WarrantyOption } from "../_components/digic-deals/digicDealsData";
import {
  HOT_ACCESSORIES_TABS,
  type HotAccessoryProduct,
  type HotAccessoryTab,
} from "../_components/hot-accessories/hotAccessoriesData";
import {
  TV_BRAND_TABS,
  type TvBrandTab,
  type TvMosaicSlide,
} from "../_components/tv-home-theater/tvHomeTheaterData";

/**
 * Deterministic positive integer from MongoDB ObjectId string so numeric IDs
 * in CompareContext & recently-viewed stay consistent across SSR & client hydration.
 */
export function hashIdToNumber(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) || 1;
}

export function getBackendBrandName(p: BackendProduct): string {
  if (!p.brand || typeof p.brand === "string") return "";
  return p.brand.name || "";
}

export function isBrandMatch(productBrandName: string, tabName: string): boolean {
  const b = productBrandName.trim().toLowerCase();
  const t = tabName.trim().toLowerCase();
  if (!b || !t) return false;
  if (b === t || b.includes(t) || t.includes(b)) return true;
  if ((t === "apple" && b === "iphone") || (t === "iphone" && b === "apple")) {
    return true;
  }
  return false;
}

export function mapBackendProductToDealCard(p: BackendProduct): DigicDealProduct {
  const effective = Number(p.effectivePrice ?? p.regularPrice ?? 0);
  const regular = Number(p.regularPrice ?? effective);
  const fallbackImg =
    p.frontImage ||
    (Array.isArray(p.images) && p.images[0]) ||
    "/images/shop/cat-accessories.jpg";

  return {
    id: hashIdToNumber(p._id),
    backendId: p._id,
    slug: p.slug,
    title: p.title || "Untitled Product",
    category:
      typeof p.category === "string" || !p.category
        ? "Electronics"
        : p.category.name || "Electronics",
    rating: p.rating ?? 0,
    reviews: p.reviewsCount ?? 0,
    price: p.priceRangeText || `$${effective.toFixed(2)}`,
    numericPrice: effective,
    originalPrice:
      p.salePrice && regular > effective ? `$${regular.toFixed(2)}` : undefined,
    originalNumericPrice:
      p.salePrice && regular > effective ? regular : undefined,
    discountBadge: p.discountBadge || undefined,
    isHot: Boolean(p.isHot),
    outOfStock: Boolean(p.outOfStock || (p.stock ?? 0) <= 0),
    stock: p.stock ?? 0,
    frontImage: fallbackImg,
    backImage: p.backImage || fallbackImg,
    href: `/product/${p.slug}`,
    verifiedSeller: Boolean(p.verifiedSeller),
    sellerName: p.sellerName || "Electro Official Store",
    vendorSlug:
      p.vendorSlug ||
      (typeof p.vendor === "object" && p.vendor ? p.vendor.shopSlug : undefined),
    warranty: (p.warranty || "1 Year Official") as WarrantyOption,
    moq: p.moq ?? 1,
  };
}

export function mapBackendProductToHotAccessory(
  p: BackendProduct,
  index: number
): HotAccessoryProduct {
  const base = mapBackendProductToDealCard(p);
  const catSlug =
    typeof p.category === "object" && p.category?.slug
      ? p.category.slug
      : "accessories";

  const tagsLower = (p.tags || []).map((t) => t.toLowerCase());
  const matchedTabs = HOT_ACCESSORIES_TABS.filter((tab) =>
    tagsLower.some((tag) => tag === tab.toLowerCase())
  );

  const tabs: HotAccessoryTab[] =
    matchedTabs.length > 0
      ? matchedTabs
      : ["Top 100", HOT_ACCESSORIES_TABS[(index % (HOT_ACCESSORIES_TABS.length - 1)) + 1]];

  return {
    id: base.id,
    title: base.title,
    category: base.category,
    categoryHref: `/category/${catSlug}`,
    rating: base.rating,
    reviews: base.reviews,
    price: base.price,
    originalPrice: base.originalPrice,
    discountBadge: base.discountBadge,
    frontImage: base.frontImage,
    backImage: base.backImage,
    href: base.href,
    tabs,
  };
}

export function buildOrderedShowcaseProducts(
  products: BackendProduct[],
  tabs: string[],
  activeTab: string
): DigicDealProduct[] {
  if (products.length === 0) return [];
  const matching: BackendProduct[] = [];
  const others: BackendProduct[] = [];

  for (const p of products) {
    if (isBrandMatch(getBackendBrandName(p), activeTab)) {
      matching.push(p);
    } else {
      others.push(p);
    }
  }

  if (matching.length > 0) {
    return [...matching, ...others].map(mapBackendProductToDealCard);
  }

  const tabIndex = Math.max(0, tabs.indexOf(activeTab));
  const shift = tabIndex % products.length;
  const rotated = [...products.slice(shift), ...products.slice(0, shift)];
  return rotated.map(mapBackendProductToDealCard);
}

export function buildTvSlidesFromBackend(
  products: BackendProduct[],
  activeBrand: TvBrandTab
): TvMosaicSlide[] {
  if (products.length === 0) return [];

  const matching: BackendProduct[] = [];
  const others: BackendProduct[] = [];
  for (const p of products) {
    if (isBrandMatch(getBackendBrandName(p), activeBrand)) {
      matching.push(p);
    } else {
      others.push(p);
    }
  }

  const brandIdx = Math.max(0, TV_BRAND_TABS.indexOf(activeBrand));
  const orderedRaw =
    matching.length > 0
      ? [...matching, ...others]
      : [
          ...products.slice((brandIdx * 2) % products.length),
          ...products.slice(0, (brandIdx * 2) % products.length),
        ];

  const mapped = orderedRaw.map(mapBackendProductToDealCard);
  const padded: DigicDealProduct[] = [];
  for (let i = 0; i < 9; i += 1) {
    padded.push(mapped[i % mapped.length]);
  }

  return [
    {
      id: `${activeBrand}-slide-1`,
      type: "four",
      products: padded.slice(0, 4),
    },
    {
      id: `${activeBrand}-slide-2`,
      type: "one",
      products: [padded[4]],
    },
    {
      id: `${activeBrand}-slide-3`,
      type: "four",
      products: padded.slice(5, 9),
    },
  ];
}

export interface HomeHeroSlide {
  id: number;
  image: string;
  accentWord: string;
  accentColor: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  ctaBg: string;
  ctaText: string;
  cols: number;
  rows: number;
  variant: "rs620" | "rs623" | "rs624";
}

const HERO_VARIANTS: Pick<
  HomeHeroSlide,
  "cols" | "rows" | "variant" | "accentColor" | "ctaBg" | "ctaText"
>[] = [
  {
    cols: 7,
    rows: 7,
    variant: "rs620",
    accentColor: "#ffe401",
    ctaBg: "#ffe401",
    ctaText: "#000000",
  },
  {
    cols: 12,
    rows: 2,
    variant: "rs623",
    accentColor: "#ff3c01",
    ctaBg: "#ff3c01",
    ctaText: "#ffffff",
  },
  {
    cols: 3,
    rows: 3,
    variant: "rs624",
    accentColor: "#336adb",
    ctaBg: "#336adb",
    ctaText: "#ffffff",
  },
];

export function splitBannerTwoLines(text: string): [string, string] {
  const trimmed = text.trim();
  if (!trimmed) return ["", ""];
  if (trimmed.includes("\n")) {
    const [first, ...rest] = trimmed.split("\n");
    return [first.trim(), rest.join(" ").trim()];
  }
  const words = trimmed.split(/\s+/);
  if (words.length <= 1) return [trimmed, ""];
  if (words.length === 2) return [words[0], words[1]];
  if (words[0].toLowerCase() === "appliances") {
    return [words[0], words.slice(1).join(" ")];
  }
  const splitAt = Math.ceil(words.length / 2);
  return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
}

export function mapHeroBanners(banners: BackendBanner[]): HomeHeroSlide[] {
  return banners.map((b, idx) => {
    const preset = HERO_VARIANTS[idx % HERO_VARIANTS.length];
    const [line1, line2] = splitBannerTwoLines(b.title);
    const accent = b.accentColor || preset.accentColor;
    const isYellow = accent.toLowerCase() === "#ffe401";

    return {
      id: idx + 1,
      image: b.image,
      accentWord: b.accentWord || "Sale.",
      accentColor: accent,
      titleLine1: line1 || b.title,
      titleLine2: line2,
      subtitle: b.subtitle || "",
      ctaLabel: b.ctaLabel || "Learn more",
      ctaHref: b.ctaHref || "/shop",
      ctaBg: accent,
      ctaText: isYellow ? "#000000" : "#ffffff",
      cols: preset.cols,
      rows: preset.rows,
      variant: preset.variant,
    };
  });
}

export function mapFeaturedCategories(categories: BackendCategory[]) {
  return categories
    .filter((c) => c.featured && c.image)
    .slice(0, 7)
    .map((c) => ({
      label: c.name,
      image: c.image,
      href: `/category/${c.slug}`,
    }));
}

export function mapBrandsForCarousel(brands: BackendBrand[]) {
  return brands
    .filter((b) => b.isActive && b.logo)
    .map((b) => ({
      id: b._id,
      name: b.name,
      image: b.logo,
      href: `/shop?brand=${b.slug}`,
    }));
}
