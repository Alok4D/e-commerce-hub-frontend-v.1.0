import { baseApi } from "@/lib/api/baseApi";
import type { ApiResponse } from "@/lib/types/auth";

export interface BackendCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
  icon?: string;
  subcategories: string[];
  featured: boolean;
  showInHeader: boolean;
  sortOrder: number;
}

export interface BackendBrand {
  _id: string;
  name: string;
  slug: string;
  logo: string;
  website?: string;
  brandGroup?: "digic" | "elehaus" | "both";
  sortOrder?: number;
  isActive: boolean;
}

export interface BackendProduct {
  _id: string;
  sku: string;
  title: string;
  slug: string;
  category: { _id: string; name: string; slug: string; image?: string } | string;
  subcategory?: string;
  brand: { _id: string; name: string; slug: string; logo?: string } | string;
  sellerName: string;
  vendorSlug?: string;
  vendor?: { _id: string; shopName: string; shopSlug: string; verifiedBadge?: boolean } | string;
  verifiedSeller: boolean;
  regularPrice: number;
  salePrice?: number;
  effectivePrice: number;
  priceRangeText?: string;
  discountBadge?: string;
  badgeLabel?: string;
  sectionOrder?: Record<string, number>;
  stock: number;
  outOfStock: boolean;
  moq: number;
  warranty: string;
  frontImage: string;
  backImage: string;
  images: string[];
  description: string;
  specs: string[];
  tags: string[];
  colors: string[];
  storageOptions: string[];
  homeSections: string[];
  dealEndsAt?: string;
  rating: number;
  reviewsCount: number;
  popularity: number;
  status: "published" | "pending_approval" | "rejected" | "draft";
  rejectionReason?: string;
  isHot: boolean;
  fbPostId?: string;
  fbPostUrl?: string;
  fbPostedAt?: string;
  fbLastCaption?: string;
  createdAt?: string;
}

export type BannerSlot =
  | "hero"
  | "dual"
  | "super-value"
  | "showcase"
  | "qled"
  | "home2-hero"
  | "home6-hero"
  | "home6-spotlight"
  | "home6-bento"
  | "elehaus-promo-3"
  | "elehaus-promo-2";

export type HeroVariantOption = "home10" | "home6" | "home2" | "both";
export type ProductCardVariantOption = "digic" | "elehaus";

export interface StorefrontFooterSetting {
  newsletterTitle?: string;
  newsletterSubtitle?: string;
  appDesc?: string;
  contactEmail?: string;
  contactAddressLine1?: string;
  contactAddressLine2?: string;
  contactPhones?: string[];
  copyrightBrand?: string;
}

export interface BackendBanner {
  _id: string;
  key: string;
  slot: BannerSlot;
  title: string;
  subtitle?: string;
  accentWord?: string;
  accentColor?: string;
  ctaLabel?: string;
  ctaHref: string;
  image: string;
  sortOrder: number;
  isActive?: boolean;
}

export interface StorefrontHomePayload {
  banners: BackendBanner[];
  elehausPromoBanners?: BackendBanner[];
  elehausDualPromoBanners?: BackendBanner[];
  settings?: {
    heroVariant: HeroVariantOption;
    productCardVariant?: ProductCardVariantOption;
    footer?: StorefrontFooterSetting;
  };
  categories: BackendCategory[];
  brands: BackendBrand[];
  elehausBrands?: BackendBrand[];
  sections: {
    deals: BackendProduct[];
    latest: BackendProduct[];
    topRating: BackendProduct[];
    bestSelling: BackendProduct[];
    laptops: BackendProduct[];
    mobiles: BackendProduct[];
    tvTheater: BackendProduct[];
    hotAccessories: BackendProduct[];
    elehausDailyDeals?: BackendProduct[];
    elehausDailyTabs?: {
      audioVideo: BackendProduct[];
      gaming: BackendProduct[];
      headphone: BackendProduct[];
    };
    elehausBestsellerTabs?: {
      audioVideo: BackendProduct[];
      gaming: BackendProduct[];
      headphone: BackendProduct[];
    };
  };
}

export interface StorefrontAdminPayload {
  banners: BackendBanner[];
  settings: {
    heroVariant: HeroVariantOption;
    productCardVariant?: ProductCardVariantOption;
  };
}

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadImage: builder.mutation<
      ApiResponse<{ url: string; publicId: string }>,
      FormData
    >({
      query: (formData) => ({
        url: "/upload/image",
        method: "POST",
        body: formData,
      }),
    }),

    getStorefrontHome: builder.query<ApiResponse<StorefrontHomePayload>, void>({
      query: () => ({
        url: "/storefront/home",
        method: "GET",
      }),
      providesTags: ["Storefront", "Categories", "Brands", "Products"],
    }),

    getStorefrontAdmin: builder.query<ApiResponse<StorefrontAdminPayload>, void>({
      query: () => ({
        url: "/storefront/admin",
        method: "GET",
      }),
      providesTags: ["Storefront"],
    }),

    updateStorefrontSettings: builder.mutation<
      ApiResponse<{
        heroVariant: HeroVariantOption;
        productCardVariant?: ProductCardVariantOption;
      }>,
      {
        heroVariant?: HeroVariantOption;
        productCardVariant?: ProductCardVariantOption;
      }
    >({
      query: (body) => ({
        url: "/storefront/settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Storefront", "Dashboard"],
    }),

    createBanner: builder.mutation<
      ApiResponse<BackendBanner>,
      Partial<BackendBanner>
    >({
      query: (body) => ({
        url: "/storefront/banners",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Storefront", "Dashboard"],
    }),

    updateBanner: builder.mutation<
      ApiResponse<BackendBanner>,
      { id: string; body: Partial<BackendBanner> }
    >({
      query: ({ id, body }) => ({
        url: `/storefront/banners/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Storefront", "Dashboard"],
    }),

    deleteBanner: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/storefront/banners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Storefront", "Dashboard"],
    }),

    getCategories: builder.query<
      ApiResponse<BackendCategory[]>,
      { featured?: boolean } | void
    >({
      query: (params) => ({
        url: "/categories",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Categories"],
    }),

    createCategory: builder.mutation<
      ApiResponse<BackendCategory>,
      Partial<BackendCategory>
    >({
      query: (body) => ({
        url: "/categories",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Categories", "Storefront"],
    }),

    updateCategory: builder.mutation<
      ApiResponse<BackendCategory>,
      { id: string; body: Partial<BackendCategory> }
    >({
      query: ({ id, body }) => ({
        url: `/categories/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Categories", "Storefront", "Products"],
    }),

    deleteCategory: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Categories", "Storefront"],
    }),

    getBrands: builder.query<
      ApiResponse<BackendBrand[]>,
      { isActive?: boolean } | void
    >({
      query: (params) => ({
        url: "/brands",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Brands"],
    }),

    createBrand: builder.mutation<
      ApiResponse<BackendBrand>,
      Partial<BackendBrand>
    >({
      query: (body) => ({
        url: "/brands",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Brands", "Storefront"],
    }),

    updateBrand: builder.mutation<
      ApiResponse<BackendBrand>,
      { id: string; body: Partial<BackendBrand> }
    >({
      query: ({ id, body }) => ({
        url: `/brands/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Brands", "Storefront", "Products"],
    }),

    deleteBrand: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/brands/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Brands", "Storefront"],
    }),

    getProducts: builder.query<
      ApiResponse<BackendProduct[]> & {
        meta?: { page: number; limit: number; total: number; totalPages: number };
      },
      Record<string, string | number | boolean | undefined> | void
    >({
      query: (params) => ({
        url: "/products",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Products"],
    }),

    getVendorProducts: builder.query<
      ApiResponse<{ vendor: { _id: string; shopName: string; status: string }; data: BackendProduct[] }>,
      { status?: string; searchTerm?: string } | void
    >({
      query: (params) => ({
        url: "/products/vendor/my",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["Products", "Vendors"],
    }),

    approveOrRejectProduct: builder.mutation<
      ApiResponse<BackendProduct>,
      { id: string; status: "published" | "rejected"; rejectionReason?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/products/${id}/approval`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Products", "Storefront", "Dashboard", "Vendors"],
    }),

    getProductBySlug: builder.query<
      ApiResponse<{ product: BackendProduct; related: BackendProduct[] }>,
      string
    >({
      query: (slug) => ({
        url: `/products/${slug}`,
        method: "GET",
      }),
      providesTags: ["Products"],
    }),

    imageSearchProducts: builder.mutation<
      ApiResponse<{ detectedKeyword: string; matches: BackendProduct[] }>,
      FormData
    >({
      query: (formData) => ({
        url: "/products/image-search",
        method: "POST",
        body: formData,
      }),
    }),

    createProduct: builder.mutation<
      ApiResponse<BackendProduct>,
      Record<string, unknown>
    >({
      query: (body) => ({
        url: "/products",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Products", "Storefront", "Dashboard"],
    }),

    updateProduct: builder.mutation<
      ApiResponse<BackendProduct>,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Products", "Storefront", "Dashboard"],
    }),

    deleteProduct: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products", "Storefront", "Dashboard"],
    }),

    getFacebookStatus: builder.query<
      ApiResponse<{
        connected: boolean;
        pageId?: string;
        pageName?: string;
        message: string;
      }>,
      void
    >({
      query: () => ({
        url: "/products/facebook/status",
        method: "GET",
      }),
    }),

    generateAiFbCaption: builder.mutation<
      ApiResponse<{
        caption: string;
        language: "banglish" | "bn" | "en";
        provider: "gemini" | "template";
      }>,
      {
        title: string;
        regularPrice: number;
        salePrice?: number | null;
        categoryName?: string;
        brandName?: string;
        warranty?: string;
        moq?: number;
        description?: string;
        specs?: string[];
        tags?: string[];
        slug?: string;
        language?: "banglish" | "bn" | "en";
      }
    >({
      query: (body) => ({
        url: "/products/ai-fb-caption",
        method: "POST",
        body,
      }),
    }),

    publishProductToFacebook: builder.mutation<
      ApiResponse<{
        product: BackendProduct;
        fbPostId: string;
        fbPostUrl: string;
        fbPostedAt: string;
        caption: string;
        pageName: string;
        usedPhotoPost: boolean;
      }>,
      { id: string; caption?: string; language?: "banglish" | "bn" | "en" }
    >({
      query: ({ id, ...body }) => ({
        url: `/products/${id}/facebook-post`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Products", "Dashboard"],
    }),

    subscribeNewsletter: builder.mutation<
      ApiResponse<{ _id: string; email: string; source: string; isActive: boolean }>,
      { email: string; source?: string }
    >({
      query: (body) => ({
        url: "/newsletter/subscribe",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useUploadImageMutation,
  useGetStorefrontHomeQuery,
  useGetStorefrontAdminQuery,
  useUpdateStorefrontSettingsMutation,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useGetProductsQuery,
  useGetVendorProductsQuery,
  useApproveOrRejectProductMutation,
  useGetProductBySlugQuery,
  useImageSearchProductsMutation,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetFacebookStatusQuery,
  useGenerateAiFbCaptionMutation,
  usePublishProductToFacebookMutation,
  useSubscribeNewsletterMutation,
} = catalogApi;
