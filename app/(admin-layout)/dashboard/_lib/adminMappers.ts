import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import type { AdminProduct, HomePlacementKey } from "./adminTypes";

export function mapBackendProductToAdmin(p: BackendProduct): AdminProduct {
  const categoryId =
    typeof p.category === "string"
      ? p.category
      : p.category && typeof p.category === "object"
        ? p.category._id
        : "";
  const brandId =
    typeof p.brand === "string"
      ? p.brand
      : p.brand && typeof p.brand === "object"
        ? p.brand._id
        : "";
  const fallbackImg =
    p.frontImage ||
    (Array.isArray(p.images) && p.images[0]) ||
    "/images/shop/cat-accessories.jpg";

  return {
    id: p._id,
    sku: p.sku || "SKU-LEGACY",
    title: p.title || "Untitled Product",
    slug: p.slug || p._id,
    categoryIds: categoryId ? [categoryId] : [],
    subcategoryNames: p.subcategory ? [p.subcategory] : [],
    brandId,
    regularPrice: p.regularPrice ?? 0,
    salePrice: p.salePrice,
    stock: p.stock ?? 0,
    isHot: Boolean(p.isHot),
    frontImage: fallbackImg,
    backImage: p.backImage || fallbackImg,
    images: p.images || [],
    description: p.description || "",
    warranty: p.warranty || "1 Year Official",
    moq: p.moq ?? 1,
    sellerName: p.sellerName || "Electro Official Store",
    vendorSlug:
      p.vendorSlug ||
      (typeof p.vendor === "object" && p.vendor?.shopSlug
        ? p.vendor.shopSlug
        : undefined),
    verifiedSeller: Boolean(p.verifiedSeller),
    tags: p.tags || [],
    colors: p.colors || [],
    storageOptions: p.storageOptions || [],
    specs: p.specs || [],
    homeSections: (p.homeSections || []) as HomePlacementKey[],
    rating: p.rating ?? 5,
    reviewsCount: p.reviewsCount ?? 0,
    status: p.status || "published",
    rejectionReason: p.rejectionReason || undefined,
    fbPostId: p.fbPostId || undefined,
    fbPostUrl: p.fbPostUrl || undefined,
    fbPostedAt: p.fbPostedAt || undefined,
    fbLastCaption: p.fbLastCaption || undefined,
    createdAt: p.createdAt?.slice(0, 10) || "",
  };
}

export function mapAdminProductToPayload(product: AdminProduct): Record<string, unknown> {
  return {
    sku: product.sku,
    title: product.title,
    slug: product.slug,
    category: product.categoryIds[0],
    subcategory: product.subcategoryNames[0] || "",
    brand: product.brandId,
    sellerName: product.sellerName || "Electro Official Store",
    verifiedSeller: product.verifiedSeller ?? true,
    regularPrice: product.regularPrice,
    salePrice: product.salePrice ?? null,
    stock: product.stock,
    moq: product.moq ?? 1,
    warranty: product.warranty || "1 Year Official",
    frontImage: product.frontImage,
    backImage: product.backImage,
    images:
      product.images && product.images.length > 0
        ? product.images
        : [product.frontImage, product.backImage],
    description: product.description || "",
    specs: product.specs,
    tags: product.tags || [],
    colors: product.colors,
    storageOptions: product.storageOptions,
    homeSections: product.homeSections,
    status: product.status,
    isHot: product.isHot,
  };
}
