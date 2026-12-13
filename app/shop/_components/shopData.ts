import {
  DigicDealProduct,
  WarrantyOption,
  digicDealsProducts,
  laptopProducts,
  mobileProducts,
} from "@/app/(home)/_components/digic-deals/digicDealsData";

export interface ShopProduct extends DigicDealProduct {
  numericPrice: number;
  brand: string;
  color: string;
  popularity: number;
  warranty: WarrantyOption;
  moq: number;
}

export interface ShopCategoryGroup {
  name: string;
  slug: string;
  count: number;
  children: string[];
}

export const shopCategories: ShopCategoryGroup[] = [
  {
    name: "Accessories",
    slug: "accessories",
    count: 8,
    children: [
      "Car Electronics",
      "Garden Tools",
      "Office Electronics",
      "Watch",
    ],
  },
  {
    name: "Audio & Video",
    slug: "audio-video",
    count: 10,
    children: [
      "Displayport Cable",
      "Displayport to Vga",
      "iPod Touch",
      "Speaker Box",
    ],
  },
  {
    name: "Computer & Laptop",
    slug: "computer-laptop",
    count: 5,
    children: ["Desktop PC", "Graphic Card", "Laptop", "PC Gaming"],
  },
  {
    name: "Digital Cameras",
    slug: "cameras",
    count: 0,
    children: [
      "Film Photography",
      "Lighting & Studio",
      "Simulated Cameras",
      "Video Surveillance",
    ],
  },
  {
    name: "Game & Video",
    slug: "game-video",
    count: 4,
    children: [
      "Nintendo Switch",
      "PlayStation 5",
      "PlayStation Vita",
      "Xbox 360",
    ],
  },
  {
    name: "Headphone",
    slug: "headphones",
    count: 0,
    children: [
      "On-Ear Headphones",
      "Sports & Exercise",
      "Volume Control",
      "Water-Resistant",
    ],
  },
  {
    name: "Mobile & Tablet",
    slug: "mobile-tablet",
    count: 5,
    children: ["Smartphones", "Tablets", "Cases & Covers"],
  },
  {
    name: "Speakers",
    slug: "speakers",
    count: 1,
    children: ["Portable Speakers", "Bluetooth Speakers"],
  },
  {
    name: "Television",
    slug: "televisions",
    count: 0,
    children: ["OLED TV", "Smart TV", "4K Ultra HD"],
  },
];

export const shopBrands = [
  { name: "Dell", count: 6 },
  { name: "Iphone", count: 5 },
  { name: "Nokia", count: 3 },
  { name: "Realme", count: 5 },
  { name: "Samsung", count: 6 },
  { name: "Xiaomi", count: 7 },
];

export const shopColors = [
  { name: "Green", hex: "#52b745" },
  { name: "Orange", hex: "#dd9933" },
  { name: "Pink", hex: "#f45a8d" },
  { name: "Red", hex: "#dd3333" },
];

export const shopRatings = [
  { stars: 5, count: 6 },
  { stars: 4, count: 1 },
  { stars: 3, count: 0 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

export const topCategoryCards = [
  {
    title: "Accessories",
    slug: "accessories",
    image: "/images/shop/cat-accessories.jpg",
    links: ["Car Electronics", "Garden Tools", "Office Electronics", "Watch"],
  },
  {
    title: "Audio & Video",
    slug: "audio-video",
    image: "/images/shop/cat-audio.jpg",
    links: [
      "Displayport Cable",
      "Displayport to Vga",
      "iPod Touch",
      "Speaker Box",
    ],
  },
  {
    title: "Computer & Laptop",
    slug: "computer-laptop",
    image: "/images/shop/cat-laptop.jpg",
    links: ["Desktop PC", "Graphic Card", "Laptop", "PC Gaming"],
  },
  {
    title: "Digital Cameras",
    slug: "cameras",
    image: "/images/digic-categories/cate-7.jpg",
    links: [
      "Film Photography",
      "Lighting & Studio",
      "Simulated Cameras",
      "Video Surveillance",
    ],
  },
  {
    title: "Game & Video",
    slug: "game-video",
    image: "/images/hero/promo-1.png",
    links: [
      "Nintendo Switch",
      "PlayStation 5",
      "PlayStation Vita",
      "Xbox 360",
    ],
  },
  {
    title: "Headphone",
    slug: "headphones",
    image: "/images/digic-categories/cate-5.jpg",
    links: [
      "On-Ear Headphones",
      "Sports & Exercise",
      "Volume Control",
      "Water-Resistant",
    ],
  },
];

const brandCycle = ["Dell", "Iphone", "Nokia", "Realme", "Samsung", "Xiaomi"];
const colorCycle = ["Green", "Orange", "Pink", "Red"];
const warrantyCycle: WarrantyOption[] = [
  "2 Years Official",
  "1 Year Official",
  "6 Months Seller",
];
const moqCycle = [1, 5, 1, 10, 2, 1];

export const shopWarranties: WarrantyOption[] = [
  "2 Years Official",
  "1 Year Official",
  "6 Months Seller",
];

export const shopMoqOptions = [
  { label: "All Buyers", value: "all" as const },
  { label: "Retail (MOQ 1 pc)", value: "1" as const },
  { label: "B2B Bulk (MOQ 5+ pcs)", value: "5+" as const },
  { label: "Wholesale (MOQ 10+ pcs)", value: "10+" as const },
];

function parseNumericPrice(price: string): number {
  const match = price.match(/\$([\d,.]+)/);
  return match ? parseFloat(match[1].replace(/,/g, "")) : 0;
}

const combinedRaw: DigicDealProduct[] = [
  ...digicDealsProducts,
  ...laptopProducts,
  ...mobileProducts,
];

export const shopProducts: ShopProduct[] = combinedRaw.map((item, idx) => ({
  ...item,
  numericPrice: parseNumericPrice(item.price),
  brand: brandCycle[idx % brandCycle.length],
  color: colorCycle[idx % colorCycle.length],
  popularity: 100 - idx * 4,
  warranty: item.warranty ?? warrantyCycle[idx % warrantyCycle.length],
  moq: item.moq ?? moqCycle[idx % moqCycle.length],
  verifiedSeller: item.verifiedSeller ?? true,
  sellerName:
    item.sellerName ?? `${brandCycle[idx % brandCycle.length]} Official`,
}));
