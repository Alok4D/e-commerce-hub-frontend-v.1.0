export interface DigicDealProduct {
  id: number;
  title: string;
  category: string;
  rating: number;
  reviews: number;
  price: string;
  originalPrice?: string;
  discountBadge?: string;
  isHot?: boolean;
  outOfStock?: boolean;
  frontImage: string;
  backImage: string;
  href: string;
}

export const digicDealsProducts: DigicDealProduct[] = [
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
