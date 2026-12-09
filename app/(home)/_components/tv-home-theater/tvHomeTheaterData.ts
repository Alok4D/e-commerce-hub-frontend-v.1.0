import { DigicDealProduct } from "../digic-deals/digicDealsData";

export const TV_BRAND_TABS = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "Realme",
  "Nokia",
] as const;

export type TvBrandTab = (typeof TV_BRAND_TABS)[number];

export interface TvMosaicSlide {
  id: string;
  type: "four" | "one";
  products: DigicDealProduct[];
}

export const tvHomeTheaterProducts: DigicDealProduct[] = [
  {
    id: 401,
    title: "Bluetooth Wireless Speaker",
    category: "Speakers",
    rating: 0,
    reviews: 0,
    price: "$115.00",
    frontImage: "/images/tv-home-theater/tv-1-front.jpg",
    backImage: "/images/tv-home-theater/tv-1-back.jpg",
    href: "/product/bluetooth-wireless-speaker",
  },
  {
    id: 402,
    title: "Smartphone X seri 02",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$80.00 – $200.00",
    isHot: true,
    frontImage: "/images/tv-home-theater/tv-2-front.jpg",
    backImage: "/images/tv-home-theater/tv-2-back.jpg",
    href: "/product/smartphone-x-seri-02",
  },
  {
    id: 403,
    title: "Galaxy Smart Edge",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$200.00",
    isHot: true,
    frontImage: "/images/tv-home-theater/tv-3-front.jpg",
    backImage: "/images/tv-home-theater/tv-3-back.jpg",
    href: "/product/galaxy-smart-edge",
  },
  {
    id: 404,
    title: "Cellphone 16gb Factory",
    category: "Mobile & Tablet",
    rating: 0,
    reviews: 0,
    price: "$30.00",
    frontImage: "/images/tv-home-theater/tv-4-front.jpg",
    backImage: "/images/tv-home-theater/tv-4-back.jpg",
    href: "/product/cellphone-16gb-factory",
  },
  {
    id: 405,
    title: "Bphoe Yeti Microphone",
    category: "Mobile & Tablet",
    rating: 0,
    reviews: 0,
    price: "$100.00",
    frontImage: "/images/tv-home-theater/tv-5-front.jpg",
    backImage: "/images/tv-home-theater/tv-5-back.jpg",
    href: "/product/bphoe-yeti-microphone",
  },
  {
    id: 406,
    title: "720p Hd Portable",
    category: "Mobile & Tablet",
    rating: 0,
    reviews: 0,
    price: "$150.00",
    frontImage: "/images/tv-home-theater/tv-6-front.jpg",
    backImage: "/images/tv-home-theater/tv-6-back.jpg",
    href: "/product/720p-hd-portable",
  },
  {
    id: 407,
    title: "Extra Bass On Headphone",
    category: "Game & Video",
    rating: 0,
    reviews: 0,
    price: "$200.00",
    frontImage: "/images/tv-home-theater/tv-7-front.jpg",
    backImage: "/images/tv-home-theater/tv-7-back.jpg",
    href: "/product/extra-bass-on-headphone",
  },
  {
    id: 408,
    title: "Wireless On Ear Headphones",
    category: "Computer & Laptop",
    rating: 0,
    reviews: 0,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/tv-home-theater/tv-8-front.jpg",
    backImage: "/images/tv-home-theater/tv-8-back.jpg",
    href: "/product/wireless-on-ear-headphones",
  },
  {
    id: 409,
    title: "Noise Cancelling Headphones",
    category: "Game & Video",
    rating: 5,
    reviews: 2,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/tv-home-theater/tv-9-front.jpg",
    backImage: "/images/tv-home-theater/tv-9-back.jpg",
    href: "/product/noise-cancelling-headphones",
  },
];

export function getTvSlidesByBrand(brand: TvBrandTab): TvMosaicSlide[] {
  const brandIndex = TV_BRAND_TABS.indexOf(brand);
  const shift = (brandIndex * 2) % tvHomeTheaterProducts.length;
  const rotated = [
    ...tvHomeTheaterProducts.slice(shift),
    ...tvHomeTheaterProducts.slice(0, shift),
  ];

  return [
    {
      id: `${brand}-slide-1`,
      type: "four",
      products: rotated.slice(0, 4),
    },
    {
      id: `${brand}-slide-2`,
      type: "one",
      products: [rotated[4]],
    },
    {
      id: `${brand}-slide-3`,
      type: "four",
      products: rotated.slice(5, 9),
    },
  ];
}
