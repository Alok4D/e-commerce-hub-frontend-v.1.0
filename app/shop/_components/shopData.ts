import {
  DigicDealProduct,
  digicDealsProducts,
  laptopProducts,
  mobileProducts,
} from "@/app/(home)/_components/digic-deals/digicDealsData";

export interface ShopProduct extends DigicDealProduct {
  numericPrice: number;
  brand: string;
  popularity: number;
}

export interface ShopCategoryGroup {
  name: string;
  count: number;
  children: string[];
}

export const shopCategories: ShopCategoryGroup[] = [
  {
    name: "Accessories",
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
    count: 5,
    children: ["Desktop PC", "Graphic Card", "Laptop", "PC Gaming"],
  },
  {
    name: "Game & Video",
    count: 4,
    children: ["Consoles", "Controllers", "Headsets"],
  },
  {
    name: "Mobile & Tablet",
    count: 6,
    children: ["Smartphones", "Tablets", "Cases & Covers"],
  },
];

export const shopBrands = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "Asus",
  "Dell",
  "Sony",
];

export const shopColors = [
  { name: "Black", hex: "#111111" },
  { name: "Red", hex: "#F03333" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Silver", hex: "#d1d5db" },
  { name: "Gold", hex: "#d4a359" },
];

export const topCategoryCards = [
  {
    title: "Accessories",
    image: "/images/shop/cat-accessories.jpg",
    links: ["Car Electronics", "Garden Tools", "Office Electronics", "Watch"],
  },
  {
    title: "Audio & Video",
    image: "/images/shop/cat-audio.jpg",
    links: ["Displayport Cable", "Displayport to Vga", "iPod Touch", "Speaker Box"],
  },
  {
    title: "Computer & Laptop",
    image: "/images/shop/cat-laptop.jpg",
    links: ["Desktop PC", "Graphic Card", "Laptop", "PC Gaming"],
  },
];

const brandCycle = ["Apple", "Samsung", "Xiaomi", "Asus", "Dell", "Sony"];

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
  popularity: 100 - idx * 4,
}));
