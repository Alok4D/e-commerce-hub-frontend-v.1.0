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
    frontImage: "/images/hot-accessories/bluetooth-wireless-speaker-480x480.jpg",
    backImage: "/images/hot-accessories/bluetooth-wireless-speaker-3-480x480.jpg",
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
    price: "$80.00 \u2013 $200.00",
    frontImage: "/images/hot-accessories/smartphone-x-seri-02-480x480.jpg",
    backImage: "/images/hot-accessories/smartphone-x-seri-02-3-480x480.jpg",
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
    frontImage: "/images/hot-accessories/galaxy-smart-edge-4-480x480.jpg",
    backImage: "/images/hot-accessories/galaxy-smart-edge-2-480x480.jpg",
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
    price: "$30.00",
    frontImage: "/images/hot-accessories/cellphone-16gb-factory-3-480x480.jpg",
    backImage: "/images/hot-accessories/galaxy-smart-edge-2-480x480.jpg",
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
    frontImage: "/images/hot-accessories/bphoe-yeti-microphone-3-480x480.jpg",
    backImage: "/images/hot-accessories/bphoe-yeti-microphone-2-480x480.jpg",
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
    frontImage: "/images/hot-accessories/720p-hd-portable-2-480x480.jpg",
    backImage: "/images/hot-accessories/720p-hd-portable-480x480.jpg",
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
    frontImage: "/images/hot-accessories/extra-bass-on-headphone-2-480x480.jpg",
    backImage: "/images/hot-accessories/extra-bass-on-headphone-480x480.jpg",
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
    frontImage: "/images/hot-accessories/wireless-on-ear-headphones-480x480.jpg",
    backImage: "/images/hot-accessories/wireless-on-ear-headphones-2-480x480.jpg",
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
    frontImage: "/images/hot-accessories/noise-cancelling-headphones-4-480x480.jpg",
    backImage: "/images/hot-accessories/noise-cancelling-headphones-3-480x480.jpg",
    href: "/product/noise-cancelling-headphones",
    tabs: ["Top 100", "Home Audio", "Batteries"],
  },
  {
    id: 10,
    title: "Beats Solo Wireless On Ear",
    category: "Headphone",
    categoryHref: "/category/headphone",
    rating: 0,
    reviews: 0,
    price: "$199.00",
    frontImage: "/images/hot-accessories/beats-solo-wireless-on-ear-3-480x480.jpg",
    backImage: "/images/hot-accessories/wireless-on-ear-headphones-2-480x480.jpg",
    href: "/product/beats-solo-wireless-on-ear",
    tabs: ["Top 100", "Batteries", "Office"],
  },
];
