export type HotAccessoryTab =
  | "Top 100"
  | "GPS System"
  | "Home Audio"
  | "Office"
  | "Batteries";

export const HOT_ACCESSORIES_TABS: HotAccessoryTab[] = [
  "Top 100",
  "GPS System",
  "Home Audio",
  "Office",
  "Batteries",
];

export interface HotAccessoryProduct {
  id: number;
  title: string;
  category: string;
  categoryHref: string;
  rating: number;
  reviews: number;
  price: string;
  originalPrice?: string;
  discountBadge?: string;
  isHot?: boolean;
  frontImage: string;
  backImage: string;
  href: string;
  tabs: HotAccessoryTab[];
}

export const hotAccessoriesProducts: HotAccessoryProduct[] = [
  {
    id: 1,
    title: "Bluetooth Wireless Speaker",
    category: "Speakers",
    categoryHref: "/category/speakers",
    rating: 0,
    reviews: 0,
    price: "$115.00",
    frontImage: "/images/digic-deals/p5-front.jpg",
    backImage: "/images/digic-deals/p5-back.jpg",
    href: "/product/bluetooth-wireless-speaker",
    tabs: ["Top 100", "Home Audio"],
  },
  {
    id: 2,
    title: "Smartphone X seri 02",
    category: "Mobile & Tablet",
    categoryHref: "/category/mobile-tablet",
    rating: 5,
    reviews: 1,
    price: "$80.00 - $200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p4-front.jpg",
    backImage: "/images/digic-deals/p4-back.jpg",
    href: "/product/smartphone-x-seri-02",
    tabs: ["Top 100", "GPS System", "Office"],
  },
  {
    id: 3,
    title: "Galaxy Smart Edge",
    category: "Mobile & Tablet",
    categoryHref: "/category/mobile-tablet",
    rating: 5,
    reviews: 1,
    price: "$200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p3-front.jpg",
    backImage: "/images/digic-deals/p3-back.jpg",
    href: "/product/galaxy-smart-edge",
    tabs: ["Top 100", "GPS System"],
  },
  {
    id: 4,
    title: "Cellphone 16gb Factory",
    category: "Mobile & Tablet",
    categoryHref: "/category/mobile-tablet",
    rating: 0,
    reviews: 0,
    price: "$180.00",
    frontImage: "/images/digic-banners/smartphone-x11.jpg",
    backImage: "/images/digic-deals/p3-back.jpg",
    href: "/product/cellphone-16gb-factory",
    tabs: ["Top 100", "Office", "Batteries"],
  },
  {
    id: 5,
    title: "Bphoe Yeti Microphone",
    category: "Mobile & Tablet",
    categoryHref: "/category/mobile-tablet",
    rating: 0,
    reviews: 0,
    price: "$100.00",
    frontImage: "/images/digic-deals/p6-front.jpg",
    backImage: "/images/digic-deals/p6-back.jpg",
    href: "/product/bphoe-yeti-microphone",
    tabs: ["Top 100", "Home Audio", "Office"],
  },
  {
    id: 6,
    title: "720p Hd Portable",
    category: "Mobile & Tablet",
    categoryHref: "/category/mobile-tablet",
    rating: 0,
    reviews: 0,
    price: "$150.00",
    frontImage: "/images/hero/cat-camera.png",
    backImage: "/images/digic-deals/p6-back.jpg",
    href: "/product/720p-hd-portable",
    tabs: ["Top 100", "GPS System", "Batteries"],
  },
  {
    id: 7,
    title: "Extra Bass On Headphone",
    category: "Game & Video",
    categoryHref: "/category/game-video",
    rating: 0,
    reviews: 0,
    price: "$200.00",
    frontImage: "/images/digic-deals/p2-front.jpg",
    backImage: "/images/digic-deals/p2-back.jpg",
    href: "/product/extra-bass-on-headphone",
    tabs: ["Top 100", "Home Audio"],
  },
  {
    id: 8,
    title: "Wireless On Ear Headphones",
    category: "Computer & Laptop",
    categoryHref: "/category/computer-laptop",
    rating: 0,
    reviews: 0,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/hero/cat-accessories.jpg",
    backImage: "/images/digic-deals/p2-back.jpg",
    href: "/product/wireless-on-ear-headphones",
    tabs: ["Top 100", "Home Audio", "Office"],
  },
  {
    id: 9,
    title: "Noise Cancelling Headphones",
    category: "Headphone",
    categoryHref: "/category/headphone",
    rating: 5,
    reviews: 2,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/digic-deals/p2-back.jpg",
    backImage: "/images/digic-deals/p2-front.jpg",
    href: "/product/noise-cancelling-headphones",
    tabs: ["Top 100", "Home Audio", "Batteries"],
  },
  {
    id: 10,
    title: "Bag Supply Charger 5v 2a",
    category: "Accessories",
    categoryHref: "/category/accessories",
    rating: 5,
    reviews: 1,
    originalPrice: "$100.00",
    price: "$90.00",
    discountBadge: "-10%",
    frontImage: "/images/digic-deals/p1-front.jpg",
    backImage: "/images/digic-deals/p1-back.jpg",
    href: "/product/bag-supply-charger-5v-2a",
    tabs: ["Top 100", "Batteries", "Office"],
  },
];
