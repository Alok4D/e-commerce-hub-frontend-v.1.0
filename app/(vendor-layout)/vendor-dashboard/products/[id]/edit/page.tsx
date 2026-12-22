"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  useGetBrandsQuery,
  useGetCategoriesQuery,
  useGetProductBySlugQuery,
  useUpdateProductMutation,
} from "@/lib/feature/catalog/catalogApi";
import {
  mapAdminProductToPayload,
  mapBackendProductToAdmin,
} from "@/app/(admin-layout)/dashboard/_lib/adminMappers";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import ProductEditorForm from "@/app/(admin-layout)/dashboard/products/_components/ProductEditorForm";

export default function VendorEditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: apiCats } = useGetCategoriesQuery();
  const { data: apiBrands } = useGetBrandsQuery();
  const { data: prodRes, isLoading } = useGetProductBySlugQuery(params.id);
  const [updateProduct] = useUpdateProductMutation();

  const categories = useMemo(
    () =>
      (apiCats?.data || []).map((c) => ({
        id: c._id,
        name: c.name,
        slug: c.slug,
        image: c.image,
        subcategories: c.subcategories || [],
        featured: Boolean(c.featured),
      })),
    [apiCats]
  );

  const brands = useMemo(
    () =>
      (apiBrands?.data || []).map((b) => ({
        id: b._id,
        name: b.name,
        slug: b.slug,
        logo: b.logo,
        website: b.website,
        isActive: Boolean(b.isActive),
      })),
    [apiBrands]
  );

  const initialProduct = useMemo(
    () =>
      prodRes?.data?.product
        ? mapBackendProductToAdmin(prodRes.data.product)
        : null,
    [prodRes]
  );

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Edit Vendor Product"
        subtitle="Updating an active product sends it back for quick Admin review."
      />

      {isLoading || !initialProduct ? (
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-8 text-center text-[13px] text-[#767676]">
          Loading product details...
        </div>
      ) : (
        <ProductEditorForm
          mode="vendor"
          backHref="/vendor-dashboard/products"
          initialProduct={initialProduct}
          categories={categories}
          brands={brands}
          onSave={async (product) => {
            await updateProduct({
              id: params.id,
              body: mapAdminProductToPayload(product),
            }).unwrap();
            router.push("/vendor-dashboard/products");
          }}
        />
      )}
    </div>
  );
}
