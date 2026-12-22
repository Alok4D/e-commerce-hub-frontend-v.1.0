export type HomePlacementKey =
  | "deals"
  | "latest"
  | "top-rating"
  | "best-selling"
  | "laptops"
  | "mobiles"
  | "tv-theater";

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  subcategories: string[];
  featured: boolean;
}

export interface AdminBrand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  website?: string;
  isActive: boolean;
}

export interface AdminProduct {
  id: string;
  sku: string;
  title: string;
  slug: string;
  categoryIds: string[];
  subcategoryNames: string[];
  brandId: string;
  regularPrice: number;
  salePrice?: number;
  stock: number;
  isHot: boolean;
  frontImage: string;
  backImage: string;
  images?: string[];
  description?: string;
  warranty?: string;
  moq?: number;
  sellerName?: string;
  vendorSlug?: string;
  verifiedSeller?: boolean;
  tags?: string[];
  colors: string[];
  storageOptions: string[];
  specs: string[];
  homeSections: HomePlacementKey[];
  rating: number;
  reviewsCount: number;
  status: "published" | "pending_approval" | "rejected" | "draft";
  rejectionReason?: string;
  fbPostId?: string;
  fbPostUrl?: string;
  fbPostedAt?: string;
  fbLastCaption?: string;
  createdAt: string;
}

export type AdminOrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Completed"
  | "Cancelled";

export type AdminPaymentStatus =
  | "Paid"
  | "Unpaid (COD)"
  | "Pending"
  | "Failed"
  | "Refunded";

export interface AdminOrderItem {
  productId: string;
  title: string;
  image: string;
  qty: number;
  price: number;
  categoriesLabel: string;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    division: string;
    district: string;
    upazila: string;
    streetAddress: string;
  };
  paymentMethod:
    | "Stripe"
    | "SSLCommerz"
    | "PayPal"
    | "Direct bank transfer"
    | "Cash on delivery";
  paymentStatus: AdminPaymentStatus;
  orderStatus: AdminOrderStatus;
  shippingMethod: string;
  subtotal: number;
  shippingCost: number;
  discountAmount: number;
  totalAmount: number;
  couponCode?: string;
  rawId?: string;
  otpVerified?: boolean;
  orderNotes?: string;
  items: AdminOrderItem[];
  createdAt: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "user" | "vendor" | "admin";
  authProvider: "local" | "google";
  status: "active" | "blocked";
  ordersCount: number;
  totalSpent: number;
  joinedAt: string;
}

export interface AdminCoupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minSpend: number;
  applicableCategoryIds: string[]; // empty = all categories
  usageCount: number;
  usageLimit: number;
  expiresAt: string;
  isActive: boolean;
}

export interface AdminProductReview {
  id: string;
  productTitle: string;
  productImage: string;
  customerName: string;
  customerEmail: string;
  rating: number;
  comment: string;
  status: "approved" | "pending" | "hidden";
  adminReply?: string;
  createdAt: string;
}

export interface AdminContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied";
  replyText?: string;
  createdAt: string;
}

export interface AdminStoreData {
  categories: AdminCategory[];
  brands: AdminBrand[];
  products: AdminProduct[];
  orders: AdminOrder[];
  users: AdminUserRecord[];
  coupons: AdminCoupon[];
  reviews: AdminProductReview[];
  messages: AdminContactMessage[];
}
