export type AccountNavTab =
  | "overview"
  | "orders"
  | "addresses"
  | "personal-info"
  | "reviews"
  | "wishlist"
  | "recently-viewed"
  | "security";

export type GenderOption = "Male" | "Female" | "Other";

export interface AccountUser {
  fullName: string;
  email: string;
  phone: string;
  gender: GenderOption;
  dateOfBirth: string;
  avatar: string;
  role: "customer" | "admin";
  memberTier: string;
  points: number;
}

export interface OrderProductInfo {
  productId?: string;
  title: string;
  image: string;
  qty: number;
  price: string;
  numericPrice?: number;
  href: string;
}

export type OrderPaymentStatus =
  | "Paid"
  | "Unpaid (COD)"
  | "Pending"
  | "Failed"
  | "Refunded";
export type OrderDeliveryStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Completed"
  | "Cancelled";

export interface AccountOrder {
  id: string;
  date: string;
  totalAmount: string;
  paymentStatus: OrderPaymentStatus;
  orderStatus: OrderDeliveryStatus;
  shippingMethod: string;
  products: OrderProductInfo[];
}

export interface AccountShippingAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  streetAddress: string;
  isDefault: boolean;
}

export interface AccountWishlistItem {
  id: number;
  rawId?: string;
  title: string;
  category: string;
  price: string;
  originalPrice?: string;
  inStock: boolean;
  image: string;
  href: string;
}

export interface AccountReviewItem {
  id: string;
  productTitle: string;
  productImage: string;
  rating: number;
  comment: string;
  date: string;
  href: string;
}

export interface RecentlyViewedItem {
  id: number;
  title: string;
  price: string;
  originalPrice?: string;
  viewedAt: string;
  image: string;
  href: string;
}

export const BD_DIVISIONS = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
] as const;

export const DEFAULT_ACCOUNT_USER: AccountUser = {
  fullName: "Alok Roy",
  email: "alokroy@electro.com",
  phone: "+880 1712-345678",
  gender: "Male",
  dateOfBirth: "1999-05-15",
  avatar: "",
  role: "customer",
  memberTier: "VIP Member",
  points: 2450,
};

export const INITIAL_ORDERS: AccountOrder[] = [
  {
    id: "#ELC-4921",
    date: "December 08, 2026",
    totalAmount: "$350.00",
    paymentStatus: "Paid",
    orderStatus: "Pending",
    shippingMethod: "Express Courier",
    products: [
      {
        title: "Noise Cancelling Headphones",
        image: "/images/digic-deals/p2-front.jpg",
        qty: 1,
        price: "$350.00",
        href: "/product/noise-cancelling-headphones",
      },
    ],
  },
  {
    id: "#ELC-4890",
    date: "December 04, 2026",
    totalAmount: "$290.00",
    paymentStatus: "Unpaid (COD)",
    orderStatus: "Processing",
    shippingMethod: "Standard Delivery",
    products: [
      {
        title: "Galaxy Smart Edge",
        image: "/images/digic-deals/p3-front.jpg",
        qty: 1,
        price: "$200.00",
        href: "/product/galaxy-smart-edge",
      },
      {
        title: "Bag Supply Charger 5v 2a",
        image: "/images/digic-deals/p1-front.jpg",
        qty: 1,
        price: "$90.00",
        href: "/product/bag-supply-charger-5v-2a",
      },
    ],
  },
  {
    id: "#ELC-4762",
    date: "November 22, 2026",
    totalAmount: "$300.00",
    paymentStatus: "Paid",
    orderStatus: "Completed",
    shippingMethod: "Free Shipping",
    products: [
      {
        title: "Flat 32″ 4K UHD 11",
        image: "/images/tab-products/tp-1-front.jpg",
        qty: 1,
        price: "$300.00",
        href: "/product/flat-32-4k-uhd-11",
      },
    ],
  },
  {
    id: "#ELC-4695",
    date: "November 08, 2026",
    totalAmount: "$200.00",
    paymentStatus: "Paid",
    orderStatus: "Completed",
    shippingMethod: "Free Shipping",
    products: [
      {
        title: "Smartphone X seri 02",
        image: "/images/digic-deals/p4-front.jpg",
        qty: 1,
        price: "$200.00",
        href: "/product/smartphone-x-seri-02",
      },
    ],
  },
];

export const INITIAL_ADDRESSES: AccountShippingAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Alok Roy",
    phone: "+880 1712-345678",
    division: "Dhaka",
    district: "Dhaka",
    upazila: "Dhanmondi",
    streetAddress: "House 24, Road 9/A, Dhanmondi R/A, Dhaka-1209",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    fullName: "Alok Roy",
    phone: "+880 1819-000112",
    division: "Dhaka",
    district: "Dhaka",
    upazila: "Banani",
    streetAddress: "Level 5, Kemal Ataturk Avenue, Banani, Dhaka-1213",
    isDefault: false,
  },
];

export const INITIAL_WISHLIST_ITEMS: AccountWishlistItem[] = [
  {
    id: 1,
    title: "Noise Cancelling Headphones",
    category: "Game & Video",
    price: "$350.00",
    originalPrice: "$400.00",
    inStock: true,
    image: "/images/digic-deals/p2-front.jpg",
    href: "/product/noise-cancelling-headphones",
  },
  {
    id: 2,
    title: "Flat 32″ 4K UHD 11",
    category: "Audio & Video",
    price: "$300.00",
    inStock: true,
    image: "/images/tab-products/tp-1-front.jpg",
    href: "/product/flat-32-4k-uhd-11",
  },
  {
    id: 3,
    title: "Galaxy Smart Edge",
    category: "Mobile & Tablet",
    price: "$200.00",
    inStock: true,
    image: "/images/digic-deals/p3-front.jpg",
    href: "/product/galaxy-smart-edge",
  },
];

export const INITIAL_REVIEWS: AccountReviewItem[] = [
  {
    id: "rev-1",
    productTitle: "Flat 32″ 4K UHD 11",
    productImage: "/images/tab-products/tp-1-front.jpg",
    rating: 5,
    comment:
      "Crystal clear display quality and super fast delivery. Looks great in my setup.",
    date: "November 26, 2026",
    href: "/product/flat-32-4k-uhd-11",
  },
  {
    id: "rev-2",
    productTitle: "Smartphone X seri 02",
    productImage: "/images/digic-deals/p4-front.jpg",
    rating: 5,
    comment:
      "Great battery life and sleek build. Exactly as described on Electro.",
    date: "November 12, 2026",
    href: "/product/smartphone-x-seri-02",
  },
];

export const INITIAL_RECENTLY_VIEWED: RecentlyViewedItem[] = [
  {
    id: 401,
    title: "4K Ultra HD Roku",
    price: "$300.00",
    viewedAt: "Viewed 2 hours ago",
    image: "/images/tab-products/tp-4-front.jpg",
    href: "/product/4k-ultra-hd-roku",
  },
  {
    id: 402,
    title: "Class 4k UHD Tivi",
    price: "$300.00",
    viewedAt: "Viewed 5 hours ago",
    image: "/images/tab-products/tp-3-front.jpg",
    href: "/product/class-4k-uhd-tivi",
  },
  {
    id: 403,
    title: "Bag Supply Charger 5v 2a",
    price: "$90.00",
    originalPrice: "$100.00",
    viewedAt: "Viewed yesterday",
    image: "/images/digic-deals/p1-front.jpg",
    href: "/product/bag-supply-charger-5v-2a",
  },
];

export const MY_ACCOUNT_STORAGE_KEY = "electro_my_account_profile_v2";
