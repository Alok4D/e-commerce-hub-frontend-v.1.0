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
  verifiedSeller: boolean;
  regularPrice: number;
  salePrice?: number;
  effectivePrice: number;
  priceRangeText?: string;
  discountBadge?: string;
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
  status: "published" | "draft";
  isHot: boolean;
  createdAt?: string;
}

export interface BackendBanner {
  _id: string;
  key: string;
  slot: "hero" | "dual" | "super-value" | "showcase" | "qled";
  title: string;
  subtitle?: string;
  accentWord?: string;
  accentColor?: string;
  ctaLabel?: string;
  ctaHref: string;
  image: string;
  sortOrder: number;
}

export interface StorefrontHomePayload {
  banners: BackendBanner[];
  categories: BackendCategory[];
  brands: BackendBrand[];
  sections: {
    deals: BackendProduct[];
    latest: BackendProduct[];
    topRating: BackendProduct[];
    bestSelling: BackendProduct[];
    laptops: BackendProduct[];
    mobiles: BackendProduct[];
    tvTheater: BackendProduct[];
    hotAccessories: BackendProduct[];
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
  }),
});

export const {
  useUploadImageMutation,
  useGetStorefrontHomeQuery,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useGetProductsQuery,
  useGetProductBySlugQuery,
  useImageSearchProductsMutation,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = catalogApi;
