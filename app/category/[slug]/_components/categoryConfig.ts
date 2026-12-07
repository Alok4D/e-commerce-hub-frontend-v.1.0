export interface CategoryMeta {
  slug: string;
  title: string;
  categoryFilter: string;
  description: string;
}

export const categoryMetaMap: Record<string, CategoryMeta> = {
  accessories: {
    slug: "accessories",
    title: "Accessories",
    categoryFilter: "Accessories",
    description:
      "Explore smart chargers, protective bags, office electronics, and everyday tech accessories.",
  },
  "audio-video": {
    slug: "audio-video",
    title: "Audio & Video",
    categoryFilter: "Audio & Video",
    description:
      "Discover studio-grade audio systems, cables, displays, and home entertainment gear.",
  },
  speakers: {
    slug: "speakers",
    title: "Speakers",
    categoryFilter: "Speakers",
    description:
      "Shop wireless Bluetooth speakers, portable soundbars, and 360-degree multiroom audio.",
  },
  "computer-laptop": {
    slug: "computer-laptop",
    title: "Computer & Laptop",
    categoryFilter: "Computer & Laptop",
    description:
      "Browse high-performance laptops, desktop PCs, monitors, and workstation hardware.",
  },
  "computers-accessories": {
    slug: "computers-accessories",
    title: "Computers & Accessories",
    categoryFilter: "Computer & Laptop",
    description:
      "Browse high-performance laptops, desktop PCs, monitors, and computer accessories.",
  },
  "laptops-computers": {
    slug: "laptops-computers",
    title: "Laptops & Computers",
    categoryFilter: "Computer & Laptop",
    description:
      "Browse high-performance laptops, desktop PCs, and monitors.",
  },
  "mobile-tablet": {
    slug: "mobile-tablet",
    title: "Mobile & Tablet",
    categoryFilter: "Mobile & Tablet",
    description:
      "Latest smartphones, tablets, and mobile accessories with official warranty.",
  },
  "mobiles-tablets": {
    slug: "mobiles-tablets",
    title: "Mobiles & Tablets",
    categoryFilter: "Mobile & Tablet",
    description:
      "Latest smartphones, tablets, and mobile accessories with official warranty.",
  },
  "game-video": {
    slug: "game-video",
    title: "Game & Video",
    categoryFilter: "Game & Video",
    description:
      "Gaming headsets, controllers, consoles, and immersive entertainment gear.",
  },
  headphones: {
    slug: "headphones",
    title: "Headphones",
    categoryFilter: "Game & Video",
    description:
      "Noise-cancelling, wireless Bluetooth, and studio on-ear headphones.",
  },
  cameras: {
    slug: "cameras",
    title: "Digital Cameras",
    categoryFilter: "Accessories",
    description:
      "Mirrorless cameras, lenses, action cams, and photography studio gear.",
  },
  televisions: {
    slug: "televisions",
    title: "Television",
    categoryFilter: "Computer & Laptop",
    description: "4K Ultra HD, OLED, and Smart TVs for your home theater.",
  },
};

export function getCategoryMeta(slug: string): CategoryMeta {
  const normalized = slug.toLowerCase();
  if (categoryMetaMap[normalized]) {
    return categoryMetaMap[normalized];
  }
  const formatted = normalized
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    slug: normalized,
    title: formatted,
    categoryFilter: "All",
    description: `Browse our curated collection of ${formatted} products.`,
  };
}
