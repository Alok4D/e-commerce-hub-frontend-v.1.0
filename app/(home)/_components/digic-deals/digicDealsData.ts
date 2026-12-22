export type WarrantyOption =
  | "2 Years Official"
  | "1 Year Official"
  | "6 Months Seller";

export interface DigicDealProduct {
  id: number;
  backendId?: string;
  slug?: string;
  title: string;
  category: string;
  rating: number;
  reviews: number;
  price: string;
  numericPrice?: number;
  originalPrice?: string;
  originalNumericPrice?: number;
  discountBadge?: string;
  isHot?: boolean;
  outOfStock?: boolean;
  stock?: number;
  frontImage: string;
  backImage: string;
  href: string;
  verifiedSeller?: boolean;
  sellerName?: string;
  vendorSlug?: string;
  warranty?: WarrantyOption;
  moq?: number;
}

const rawDigicDealsProducts: DigicDealProduct[] = [
  {
    id: 1,
    title: "Bag Supply Charger 5v 2a",
    category: "Accessories",
    rating: 5,
    reviews: 1,
    originalPrice: "$100.00",
    price: "$90.00",
    discountBadge: "-10%",
    frontImage: "/images/digic-deals/p1-front.jpg",
    backImage: "/images/digic-deals/p1-back.jpg",
    href: "/product/bag-supply-charger-5v-2a",
  },
  {
    id: 2,
    title: "Noise Cancelling Headphones",
    category: "Game & Video",
    rating: 5,
    reviews: 2,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/digic-deals/p2-front.jpg",
    backImage: "/images/digic-deals/p2-back.jpg",
    href: "/product/noise-cancelling-headphones",
  },
  {
    id: 3,
    title: "Galaxy Smart Edge",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p3-front.jpg",
    backImage: "/images/digic-deals/p3-back.jpg",
    href: "/product/galaxy-smart-edge",
  },
  {
    id: 4,
    title: "Smartphone X seri 02",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$80.00 – $200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p4-front.jpg",
    backImage: "/images/digic-deals/p4-back.jpg",
    href: "/product/smartphone-x-seri-02",
  },
  {
    id: 5,
    title: "Globe Electric House Appliances",
    category: "Accessories",
    rating: 4.5,
    reviews: 2,
    originalPrice: "$130.00",
    price: "$125.00",
    discountBadge: "-4%",
    frontImage: "/images/digic-deals/p5-front.jpg",
    backImage: "/images/digic-deals/p5-back.jpg",
    href: "/product/globe-electric-house-appliances",
  },
  {
    id: 6,
    title: "Factory Inewby Supply Charger",
    category: "Computer & Laptop",
    rating: 4.5,
    reviews: 2,
    originalPrice: "$120.00",
    price: "$100.00",
    discountBadge: "-17%",
    isHot: true,
    outOfStock: true,
    frontImage: "/images/digic-deals/p6-front.jpg",
    backImage: "/images/digic-deals/p6-back.jpg",
    href: "/product/factory-inewby-supply-charger",
  },
];

const rawLaptopProducts: DigicDealProduct[] = [
  {
    id: 101,
    title: "Wireless On Ear Headphones",
    category: "Computer & Laptop",
    rating: 0,
    reviews: 0,
    originalPrice: "$400.00",
    price: "$350.00",
    discountBadge: "-13%",
    frontImage: "/images/digic-home7/l1-front.jpg",
    backImage: "/images/digic-home7/l1-back.jpg",
    href: "/product/wireless-on-ear-headphones",
  },
  {
    id: 102,
    title: "Notebook Pro",
    category: "Computer & Laptop",
    rating: 0,
    reviews: 0,
    price: "$300.00",
    frontImage: "/images/digic-home7/l2-front.jpg",
    backImage: "/images/digic-home7/l2-back.jpg",
    href: "/product/notebook-pro",
  },
  {
    id: 103,
    title: "Factory Inewby Supply Charger",
    category: "Computer & Laptop",
    rating: 4.5,
    reviews: 2,
    originalPrice: "$120.00",
    price: "$100.00",
    discountBadge: "-17%",
    outOfStock: true,
    frontImage: "/images/digic-deals/p6-front.jpg",
    backImage: "/images/digic-deals/p6-back.jpg",
    href: "/product/factory-inewby-supply-charger",
  },
  {
    id: 104,
    title: "Bluetooth Headphones",
    category: "Computer & Laptop",
    rating: 0,
    reviews: 0,
    price: "$100.00 – $120.00",
    frontImage: "/images/digic-home7/l4-front.jpg",
    backImage: "/images/digic-home7/l4-back.jpg",
    href: "/product/bluetooth-headphones",
  },
  {
    id: 105,
    title: "4K Ultra HD Roku",
    category: "Computer & Laptop",
    rating: 5,
    reviews: 1,
    price: "$140.00",
    isHot: true,
    frontImage: "/images/digic-home7/l5-front.jpg",
    backImage: "/images/digic-home7/l5-back.jpg",
    href: "/product/4k-ultra-hd-roku",
  },
];

const rawMobileProducts: DigicDealProduct[] = [
  {
    id: 201,
    title: "Smartphone X seri 02",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$80.00 – $200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p4-front.jpg",
    backImage: "/images/digic-deals/p4-back.jpg",
    href: "/product/smartphone-x-seri-02",
  },
  {
    id: 202,
    title: "Galaxy Smart Edge",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$200.00",
    isHot: true,
    frontImage: "/images/digic-deals/p3-front.jpg",
    backImage: "/images/digic-deals/p3-back.jpg",
    href: "/product/galaxy-smart-edge",
  },
  {
    id: 203,
    title: "Cellphone 16GB Factory",
    category: "Mobile & Tablet",
    rating: 0,
    reviews: 0,
    price: "$180.00",
    frontImage: "/images/digic-deals/p3-back.jpg",
    backImage: "/images/digic-home7/m3-back.jpg",
    href: "/product/cellphone-16gb-factory",
  },
  {
    id: 204,
    title: "Bphoe Yeti Microphone",
    category: "Mobile & Tablet",
    rating: 4,
    reviews: 1,
    originalPrice: "$150.00",
    price: "$120.00",
    discountBadge: "-20%",
    frontImage: "/images/digic-home7/m4-front.jpg",
    backImage: "/images/digic-home7/m4-back.jpg",
    href: "/product/bphoe-yeti-microphone",
  },
  {
    id: 205,
    title: "720p HD Portable",
    category: "Mobile & Tablet",
    rating: 5,
    reviews: 1,
    price: "$210.00",
    frontImage: "/images/digic-home7/m5-front.jpg",
    backImage: "/images/digic-home7/m5-back.jpg",
    href: "/product/720p-hd-portable",
  },
];

const SELLER_BADGES = [
  "Electro Official Store",
  "Samsung Flagship",
  "Apple Authorized",
  "Dell Direct",
  "Xiaomi Official",
];

const WARRANTY_LIST: WarrantyOption[] = [
  "2 Years Official",
  "1 Year Official",
  "6 Months Seller",
];

const MOQ_TIERS = [1, 5, 1, 10, 2, 1];

function enrichDealProducts(list: DigicDealProduct[]): DigicDealProduct[] {
  return list.map((item, idx) => ({
    ...item,
    verifiedSeller: idx % 5 !== 4,
    sellerName: SELLER_BADGES[idx % SELLER_BADGES.length],
    warranty: WARRANTY_LIST[idx % WARRANTY_LIST.length],
    moq: MOQ_TIERS[idx % MOQ_TIERS.length],
  }));
}

export const digicDealsProducts: DigicDealProduct[] = enrichDealProducts(
  rawDigicDealsProducts
);
export const laptopProducts: DigicDealProduct[] =
  enrichDealProducts(rawLaptopProducts);
export const mobileProducts: DigicDealProduct[] =
  enrichDealProducts(rawMobileProducts);
