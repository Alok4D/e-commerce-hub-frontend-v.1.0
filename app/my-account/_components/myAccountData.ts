export type AccountNavTab =
  | "dashboard"
  | "orders"
  | "downloads"
  | "addresses"
  | "account-details"
  | "wishlist";

export interface AccountUser {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  role: "customer" | "vendor";
  shopName?: string;
  shopUrl?: string;
  phone?: string;
}

export interface AccountOrderItem {
  name: string;
  qty: number;
  price: string;
}

export interface AccountOrder {
  id: string;
  date: string;
  status: "Completed" | "Processing" | "On hold";
  total: string;
  paymentMethod: string;
  shippingMethod: string;
  items: AccountOrderItem[];
}

export interface AccountDownloadItem {
  id: string;
  product: string;
  remaining: string;
  expires: string;
  fileName: string;
}

export interface AccountAddress {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  phone: string;
  email: string;
}

export const INITIAL_ORDERS: AccountOrder[] = [
  {
    id: "#2489",
    date: "December 04, 2026",
    status: "Processing",
    total: "$440.00 for 2 items",
    paymentMethod: "Cash on delivery",
    shippingMethod: "Flat rate ($15.00)",
    items: [
      { name: "Noise Cancelling Headphones", qty: 1, price: "$350.00" },
      { name: "Bag Supply Charger 5v 2a", qty: 1, price: "$90.00" },
    ],
  },
  {
    id: "#2431",
    date: "November 22, 2026",
    status: "Completed",
    total: "$200.00 for 1 item",
    paymentMethod: "PayPal",
    shippingMethod: "Free shipping",
    items: [{ name: "Galaxy Smart Edge", qty: 1, price: "$200.00" }],
  },
  {
    id: "#2398",
    date: "November 08, 2026",
    status: "Completed",
    total: "$300.00 for 1 item",
    paymentMethod: "Direct bank transfer",
    shippingMethod: "Free shipping",
    items: [{ name: "Flat 32″ 4K UHD 11", qty: 1, price: "$300.00" }],
  },
];

export const INITIAL_DOWNLOADS: AccountDownloadItem[] = [
  {
    id: "dl-1",
    product: "Flat 32″ 4K UHD 11 — User Manual & Warranty Card",
    remaining: "Unlimited",
    expires: "Never",
    fileName: "flat-32-4k-uhd-manual.pdf",
  },
  {
    id: "dl-2",
    product: "Noise Cancelling Headphones — Firmware & Quick Guide",
    remaining: "Unlimited",
    expires: "Never",
    fileName: "headphones-firmware-guide.pdf",
  },
];

export const INITIAL_BILLING_ADDRESS: AccountAddress = {
  firstName: "John",
  lastName: "Doe",
  company: "Electro Customer",
  address1: "2812 Market Street, Suite 400",
  city: "San Francisco",
  state: "California",
  postcode: "94114",
  country: "United States (US)",
  phone: "+1 (415) 555-0192",
  email: "customer@electro.com",
};

export const INITIAL_SHIPPING_ADDRESS: AccountAddress = {
  firstName: "John",
  lastName: "Doe",
  company: "",
  address1: "2812 Market Street, Suite 400",
  city: "San Francisco",
  state: "California",
  postcode: "94114",
  country: "United States (US)",
  phone: "+1 (415) 555-0192",
  email: "customer@electro.com",
};

export const DEFAULT_ACCOUNT_USER: AccountUser = {
  firstName: "John",
  lastName: "Doe",
  displayName: "John Doe",
  email: "customer@electro.com",
  role: "customer",
};

export const MY_ACCOUNT_STORAGE_KEY = "electro_my_account_session_v1";
