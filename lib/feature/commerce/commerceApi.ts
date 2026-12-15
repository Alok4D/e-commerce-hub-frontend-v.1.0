import { baseApi } from "@/lib/api/baseApi";
import type { ApiResponse } from "@/lib/types/auth";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";

export interface BackendAddress {
  _id: string;
  label: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  streetAddress: string;
  isDefault: boolean;
}

export interface BackendCartItem {
  product: BackendProduct;
  quantity: number;
  selectedColor?: string;
  selectedStorage?: string;
}

export interface BackendOrder {
  _id: string;
  user?: string;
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
  paymentStatus: "Paid" | "Unpaid (COD)" | "Pending" | "Failed" | "Refunded";
  orderStatus:
    | "Pending"
    | "Processing"
    | "Shipped"
    | "Completed"
    | "Cancelled";
  subtotal: number;
  shippingCost: number;
  discountAmount: number;
  totalAmount: number;
  couponCode?: string;
  otpVerified: boolean;
  transactionId?: string;
  orderNotes?: string;
  items: Array<{
    product: string | { _id: string; slug?: string };
    title: string;
    image: string;
    qty: number;
    price: number;
    categoriesLabel: string;
  }>;
  trackingSteps: Array<{ label: string; date: string; done: boolean }>;
  createdAt: string;
}

export interface BackendCoupon {
  _id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minSpend: number;
  applicableCategoryIds: Array<{ _id: string; name: string } | string>;
  usageCount: number;
  usageLimit: number;
  expiresAt: string;
  isActive: boolean;
}

export interface BackendReview {
  _id: string;
  product: { _id: string; title: string; slug: string; frontImage: string } | string;
  customerName: string;
  customerEmail: string;
  rating: number;
  comment: string;
  status: "approved" | "pending" | "hidden";
  adminReply?: string;
  createdAt: string;
}

export interface BackendContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied";
  replyText?: string;
  createdAt: string;
}

export const commerceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Addresses
    getMyAddresses: builder.query<ApiResponse<BackendAddress[]>, void>({
      query: () => "/addresses/my",
      providesTags: ["Addresses"],
    }),
    createAddress: builder.mutation<
      ApiResponse<BackendAddress>,
      Omit<BackendAddress, "_id">
    >({
      query: (body) => ({ url: "/addresses", method: "POST", body }),
      invalidatesTags: ["Addresses"],
    }),
    updateAddress: builder.mutation<
      ApiResponse<BackendAddress>,
      { id: string; body: Partial<BackendAddress> }
    >({
      query: ({ id, body }) => ({ url: `/addresses/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Addresses"],
    }),
    setDefaultAddress: builder.mutation<ApiResponse<BackendAddress>, string>({
      query: (id) => ({ url: `/addresses/${id}/default`, method: "PATCH" }),
      invalidatesTags: ["Addresses"],
    }),
    deleteAddress: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/addresses/${id}`, method: "DELETE" }),
      invalidatesTags: ["Addresses"],
    }),

    // Cart & Wishlist
    getMyCart: builder.query<ApiResponse<{ items: BackendCartItem[] }>, void>({
      query: () => "/cart",
      providesTags: ["Cart"],
    }),
    upsertCartItem: builder.mutation<
      ApiResponse<{ items: BackendCartItem[] }>,
      {
        productId: string;
        quantity?: number;
        selectedColor?: string;
        selectedStorage?: string;
      }
    >({
      query: (body) => ({ url: "/cart/items", method: "POST", body }),
      invalidatesTags: ["Cart"],
    }),
    removeCartItem: builder.mutation<
      ApiResponse<{ items: BackendCartItem[] }>,
      string
    >({
      query: (productId) => ({ url: `/cart/items/${productId}`, method: "DELETE" }),
      invalidatesTags: ["Cart"],
    }),
    clearCart: builder.mutation<ApiResponse<null>, void>({
      query: () => ({ url: "/cart", method: "DELETE" }),
      invalidatesTags: ["Cart"],
    }),
    getMyWishlist: builder.query<ApiResponse<{ products: BackendProduct[] }>, void>({
      query: () => "/wishlist",
      providesTags: ["Wishlist"],
    }),
    toggleWishlist: builder.mutation<
      ApiResponse<{ products: BackendProduct[] }>,
      string
    >({
      query: (productId) => ({ url: `/wishlist/toggle/${productId}`, method: "POST" }),
      invalidatesTags: ["Wishlist"],
    }),

    // Coupons
    validateCoupon: builder.mutation<
      ApiResponse<{
        code: string;
        discountType: "percentage" | "fixed";
        discountValue: number;
        discountAmount: number;
      }>,
      { code: string; subtotal: number }
    >({
      query: (body) => ({ url: "/coupons/validate", method: "POST", body }),
    }),
    getAllCouponsAdmin: builder.query<ApiResponse<BackendCoupon[]>, void>({
      query: () => "/coupons",
      providesTags: ["Coupons"],
    }),
    createCouponAdmin: builder.mutation<
      ApiResponse<BackendCoupon>,
      Record<string, unknown>
    >({
      query: (body) => ({ url: "/coupons", method: "POST", body }),
      invalidatesTags: ["Coupons"],
    }),
    updateCouponAdmin: builder.mutation<
      ApiResponse<BackendCoupon>,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({ url: `/coupons/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Coupons"],
    }),
    deleteCouponAdmin: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/coupons/${id}`, method: "DELETE" }),
      invalidatesTags: ["Coupons"],
    }),

    // Orders & Checkout OTP
    sendCheckoutOtp: builder.mutation<
      ApiResponse<{ email: string; expiresInMinutes: number }>,
      { email: string; customerName?: string }
    >({
      query: (body) => ({ url: "/orders/send-otp", method: "POST", body }),
    }),
    verifyCheckoutOtp: builder.mutation<
      ApiResponse<{ otpVerified: boolean; otpVerificationToken: string }>,
      { email: string; otp: string }
    >({
      query: (body) => ({ url: "/orders/verify-otp", method: "POST", body }),
    }),
    createOrder: builder.mutation<
      ApiResponse<BackendOrder>,
      Record<string, unknown>
    >({
      query: (body) => ({ url: "/orders", method: "POST", body }),
      invalidatesTags: ["Orders", "Cart", "Products", "Dashboard", "Auth"],
    }),
    getMyOrders: builder.query<ApiResponse<BackendOrder[]>, void>({
      query: () => "/orders/my",
      providesTags: ["Orders"],
    }),
    cancelMyOrder: builder.mutation<ApiResponse<BackendOrder>, string>({
      query: (id) => ({ url: `/orders/${id}/cancel`, method: "PATCH" }),
      invalidatesTags: ["Orders", "Dashboard", "Products"],
    }),
    trackOrder: builder.mutation<
      ApiResponse<BackendOrder>,
      { orderNumber: string; email: string }
    >({
      query: (body) => ({ url: "/orders/track", method: "POST", body }),
    }),
    getAllOrdersAdmin: builder.query<
      ApiResponse<BackendOrder[]>,
      { status?: string; searchTerm?: string } | void
    >({
      query: (params) => ({ url: "/orders", method: "GET", params: params || undefined }),
      providesTags: ["Orders"],
    }),
    updateOrderStatusAdmin: builder.mutation<
      ApiResponse<BackendOrder>,
      { id: string; orderStatus?: string; paymentStatus?: string }
    >({
      query: ({ id, ...body }) => ({ url: `/orders/${id}/status`, method: "PATCH", body }),
      invalidatesTags: ["Orders", "Dashboard", "Products"],
    }),

    // Stripe Payments
    createStripeSession: builder.mutation<
      ApiResponse<{
        checkoutUrl: string;
        sessionId: string;
        orderNumber: string;
        orderId: string;
      }>,
      Record<string, unknown>
    >({
      query: (body) => ({
        url: "/payment/stripe/create-checkout-session",
        method: "POST",
        body,
      }),
    }),
    verifyStripeSession: builder.mutation<
      ApiResponse<BackendOrder>,
      { sessionId: string }
    >({
      query: (body) => ({
        url: "/payment/stripe/verify-session",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Orders", "Cart", "Products", "Dashboard", "Auth"],
    }),
    cancelStripeSession: builder.mutation<
      ApiResponse<BackendOrder | null>,
      { sessionId: string }
    >({
      query: (body) => ({
        url: "/payment/stripe/cancel-session",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Orders"],
    }),
    getAdminOverview: builder.query<
      ApiResponse<{
        stats: {
          totalRevenue: number;
          totalOrders: number;
          pendingOrders: number;
          totalProducts: number;
          totalCategories: number;
          totalBrands: number;
          totalUsers: number;
        };
        recentOrders: BackendOrder[];
        lowStockProducts: BackendProduct[];
      }>,
      void
    >({
      query: () => "/orders/overview/analytics",
      providesTags: ["Dashboard", "Orders", "Products", "Categories", "Brands"],
    }),

    // Reviews & Contact
    getProductReviews: builder.query<ApiResponse<BackendReview[]>, string>({
      query: (productId) => `/reviews/product/${productId}`,
      providesTags: ["Reviews"],
    }),
    checkReviewEligibility: builder.query<
      ApiResponse<{ canReview: boolean; hasReviewed: boolean; reason: string }>,
      string
    >({
      query: (productId) => `/reviews/eligibility/${productId}`,
      providesTags: ["Reviews", "Orders"],
    }),
    getMyReviews: builder.query<ApiResponse<BackendReview[]>, void>({
      query: () => "/reviews/my",
      providesTags: ["Reviews"],
    }),
    createReview: builder.mutation<
      ApiResponse<BackendReview>,
      { productId: string; rating: number; comment: string; customerName?: string }
    >({
      query: (body) => ({ url: "/reviews", method: "POST", body }),
      invalidatesTags: ["Reviews", "Products"],
    }),
    getAllReviewsAdmin: builder.query<ApiResponse<BackendReview[]>, void>({
      query: () => "/reviews",
      providesTags: ["Reviews"],
    }),
    updateReviewAdmin: builder.mutation<
      ApiResponse<BackendReview>,
      { id: string; status?: string; adminReply?: string }
    >({
      query: ({ id, ...body }) => ({ url: `/reviews/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Reviews", "Products"],
    }),
    deleteReviewAdmin: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({ url: `/reviews/${id}`, method: "DELETE" }),
      invalidatesTags: ["Reviews", "Products"],
    }),
    submitContact: builder.mutation<
      ApiResponse<BackendContactMessage>,
      { name: string; email: string; subject: string; message: string }
    >({
      query: (body) => ({ url: "/contact", method: "POST", body }),
      invalidatesTags: ["Contact"],
    }),
    getContactMessagesAdmin: builder.query<ApiResponse<BackendContactMessage[]>, void>({
      query: () => "/contact",
      providesTags: ["Contact"],
    }),
    markContactReadAdmin: builder.mutation<ApiResponse<BackendContactMessage>, string>({
      query: (id) => ({ url: `/contact/${id}/read`, method: "PATCH" }),
      invalidatesTags: ["Contact"],
    }),
    replyContactAdmin: builder.mutation<
      ApiResponse<BackendContactMessage>,
      { id: string; replyText: string }
    >({
      query: ({ id, replyText }) => ({
        url: `/contact/${id}/reply`,
        method: "PATCH",
        body: { replyText },
      }),
      invalidatesTags: ["Contact"],
    }),
  }),
});

export const {
  useGetMyAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useSetDefaultAddressMutation,
  useDeleteAddressMutation,
  useGetMyCartQuery,
  useUpsertCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
  useGetMyWishlistQuery,
  useToggleWishlistMutation,
  useValidateCouponMutation,
  useGetAllCouponsAdminQuery,
  useCreateCouponAdminMutation,
  useUpdateCouponAdminMutation,
  useDeleteCouponAdminMutation,
  useSendCheckoutOtpMutation,
  useVerifyCheckoutOtpMutation,
  useCreateOrderMutation,
  useGetMyOrdersQuery,
  useCancelMyOrderMutation,
  useTrackOrderMutation,
  useGetAllOrdersAdminQuery,
  useUpdateOrderStatusAdminMutation,
  useCreateStripeSessionMutation,
  useVerifyStripeSessionMutation,
  useCancelStripeSessionMutation,
  useGetAdminOverviewQuery,
  useGetProductReviewsQuery,
  useCheckReviewEligibilityQuery,
  useGetMyReviewsQuery,
  useCreateReviewMutation,
  useGetAllReviewsAdminQuery,
  useUpdateReviewAdminMutation,
  useDeleteReviewAdminMutation,
  useSubmitContactMutation,
  useGetContactMessagesAdminQuery,
  useMarkContactReadAdminMutation,
  useReplyContactAdminMutation,
} = commerceApi;
