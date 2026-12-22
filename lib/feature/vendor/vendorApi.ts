import { baseApi } from "@/lib/api/baseApi";
import type { ApiResponse } from "@/lib/types/auth";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import type { BackendReview } from "@/lib/feature/commerce/commerceApi";

export type VendorStoreStatus = "pending" | "approved" | "rejected" | "suspended";
export type PayoutMethodType = "bKash" | "Nagad" | "Bank";
export type PayoutStatusType = "pending" | "paid" | "rejected";

export interface BackendVendorProfile {
  _id: string;
  user:
    | string
    | {
        _id: string;
        name: string;
        email: string;
        phone?: string;
        avatar?: string;
        status?: string;
        createdAt?: string;
      };
  shopName: string;
  shopSlug: string;
  shopLogo: string;
  shopBanner: string;
  description: string;
  businessPhone: string;
  businessAddress: string;
  payoutMethod: PayoutMethodType;
  payoutAccount: string;
  status: VendorStoreStatus;
  rejectionReason?: string;
  verifiedBadge: boolean;
  commissionRate: number;
  totalEarned: number;
  totalWithdrawn: number;
  pendingPayout: number;
  availableBalance: number;
  productsCount?: number;
  createdAt?: string;
}

export interface BackendPayoutRequest {
  _id: string;
  vendor:
    | string
    | {
        _id: string;
        shopName: string;
        shopSlug: string;
        verifiedBadge?: boolean;
        commissionRate?: number;
      };
  user: string | { _id: string; name: string; email: string };
  amount: number;
  payoutMethod: PayoutMethodType;
  payoutAccount: string;
  status: PayoutStatusType;
  transactionRef?: string;
  adminNote?: string;
  processedAt?: string;
  createdAt: string;
}

export interface VendorAnalyticsData {
  vendor: BackendVendorProfile;
  stats: {
    grossSales: number;
    totalCommission: number;
    totalEarned: number;
    totalWithdrawn: number;
    pendingPayout: number;
    availableBalance: number;
    totalOrders: number;
    pendingOrders: number;
    totalProducts: number;
    publishedProducts: number;
    pendingApprovalProducts: number;
    rejectedProducts: number;
    reviewsCount: number;
  };
  lowStockProducts: BackendProduct[];
  recentOrders: Array<{
    _id: string;
    orderNumber: string;
    customerName: string;
    totalAmount: number;
    orderStatus: string;
    paymentStatus: string;
    createdAt: string;
    itemsCount: number;
  }>;
}

export interface VendorOrderRecord {
  _id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    country?: string;
    division: string;
    district: string;
    upazila: string;
    streetAddress: string;
    postcode?: string;
  };
  shippingMethod: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  vendorOrderStatus: "Pending" | "Processing" | "Shipped" | "Completed" | "Cancelled";
  vendorSubtotal: number;
  vendorCommission: number;
  vendorNet: number;
  items: Array<{
    product: string;
    title: string;
    image: string;
    qty: number;
    price: number;
    itemStatus?: string;
    commissionAmount?: number;
    vendorNetAmount?: number;
  }>;
  createdAt: string;
}

export interface PublicStoreData {
  store: {
    _id: string;
    shopName: string;
    shopSlug: string;
    shopLogo: string;
    shopBanner: string;
    description: string;
    businessPhone: string;
    businessAddress: string;
    verifiedBadge: boolean;
    createdAt: string;
    totalProducts: number;
    avgRating: number;
  };
  products: BackendProduct[];
}

export const vendorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public storefront
    getPublicStoreBySlug: builder.query<
      ApiResponse<PublicStoreData>,
      { slug: string; searchTerm?: string }
    >({
      query: ({ slug, searchTerm }) => ({
        url: `/vendors/store/${slug}`,
        method: "GET",
        params: searchTerm ? { searchTerm } : undefined,
      }),
      providesTags: ["Vendors", "Products"],
    }),

    // Vendor self-service
    getMyVendorProfile: builder.query<ApiResponse<BackendVendorProfile>, void>({
      query: () => "/vendors/my/profile",
      providesTags: ["Vendors"],
    }),
    updateMyVendorProfile: builder.mutation<
      ApiResponse<BackendVendorProfile>,
      Partial<BackendVendorProfile>
    >({
      query: (body) => ({ url: "/vendors/my/profile", method: "PATCH", body }),
      invalidatesTags: ["Vendors", "Products"],
    }),
    getMyVendorAnalytics: builder.query<ApiResponse<VendorAnalyticsData>, void>({
      query: () => "/vendors/my/analytics",
      providesTags: ["Vendors", "Products", "Orders", "Payouts"],
    }),
    getMyVendorPayouts: builder.query<
      ApiResponse<{
        wallet: {
          totalEarned: number;
          totalWithdrawn: number;
          pendingPayout: number;
          availableBalance: number;
          commissionRate: number;
          payoutMethod: PayoutMethodType;
          payoutAccount: string;
        };
        payouts: BackendPayoutRequest[];
      }>,
      void
    >({
      query: () => "/vendors/my/payouts",
      providesTags: ["Payouts", "Vendors"],
    }),
    requestVendorPayout: builder.mutation<
      ApiResponse<BackendPayoutRequest>,
      { amount: number; payoutMethod?: PayoutMethodType; payoutAccount?: string }
    >({
      query: (body) => ({
        url: "/vendors/my/payouts/request",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Payouts", "Vendors"],
    }),

    // Vendor orders
    getVendorOrders: builder.query<
      ApiResponse<VendorOrderRecord[]>,
      { status?: string; searchTerm?: string } | void
    >({
      query: (params) => ({
        url: "/orders/vendor/my",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Orders"],
    }),
    updateVendorOrderStatus: builder.mutation<
      ApiResponse<unknown>,
      { id: string; orderStatus: "Processing" | "Shipped" | "Completed" }
    >({
      query: ({ id, orderStatus }) => ({
        url: `/orders/vendor/${id}/status`,
        method: "PATCH",
        body: { orderStatus },
      }),
      invalidatesTags: ["Orders", "Vendors", "Payouts"],
    }),

    // Vendor reviews
    getVendorReviews: builder.query<ApiResponse<BackendReview[]>, void>({
      query: () => "/reviews/vendor/my",
      providesTags: ["Reviews"],
    }),
    replyVendorReview: builder.mutation<
      ApiResponse<BackendReview>,
      { id: string; replyText: string }
    >({
      query: ({ id, replyText }) => ({
        url: `/reviews/${id}/reply`,
        method: "PATCH",
        body: { replyText },
      }),
      invalidatesTags: ["Reviews"],
    }),

    // Admin Vendor & Payout management
    getAllVendorsAdmin: builder.query<
      ApiResponse<BackendVendorProfile[]>,
      { status?: string } | void
    >({
      query: (params) => ({
        url: "/vendors",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Vendors"],
    }),
    updateVendorStatusAdmin: builder.mutation<
      ApiResponse<BackendVendorProfile>,
      {
        id: string;
        status?: VendorStoreStatus;
        rejectionReason?: string;
        verifiedBadge?: boolean;
        commissionRate?: number;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/vendors/${id}/status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Vendors", "Products"],
    }),
    getAllPayoutsAdmin: builder.query<ApiResponse<BackendPayoutRequest[]>, void>({
      query: () => "/vendors/payouts",
      providesTags: ["Payouts"],
    }),
    processPayoutAdmin: builder.mutation<
      ApiResponse<BackendPayoutRequest>,
      {
        id: string;
        status: "paid" | "rejected";
        transactionRef?: string;
        adminNote?: string;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/vendors/payouts/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Payouts", "Vendors"],
    }),
  }),
});

export const {
  useGetPublicStoreBySlugQuery,
  useGetMyVendorProfileQuery,
  useUpdateMyVendorProfileMutation,
  useGetMyVendorAnalyticsQuery,
  useGetMyVendorPayoutsQuery,
  useRequestVendorPayoutMutation,
  useGetVendorOrdersQuery,
  useUpdateVendorOrderStatusMutation,
  useGetVendorReviewsQuery,
  useReplyVendorReviewMutation,
  useGetAllVendorsAdminQuery,
  useUpdateVendorStatusAdminMutation,
  useGetAllPayoutsAdminQuery,
  useProcessPayoutAdminMutation,
} = vendorApi;
