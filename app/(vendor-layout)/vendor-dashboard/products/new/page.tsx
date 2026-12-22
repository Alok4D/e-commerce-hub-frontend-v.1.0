"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  useCreateProductMutation,
  useGetBrandsQuery,
  useGetCategoriesQuery,
} from "@/lib/feature/catalog/catalogApi";
import { mapAdminProductToPayload } from "@/app/(admin-layout)/dashboard/_lib/adminMappers";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import ProductEditorForm from "@/app/(admin-layout)/dashboard/products/_components/ProductEditorForm";

export default function VendorNewProductPage() {
  const router = useRouter();
  const { data: apiCats } = useGetCategoriesQuery();
  const { data: apiBrands } = useGetBrandsQuery();
  const [createProduct] = useCreateProductMutation();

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

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Submit New Product"
        subtitle="Products added here are reviewed by Admin before appearing on the marketplace."
      />

      {categories.length === 0 || brands.length === 0 ? (
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-8 text-center text-[13px] text-[#767676]">
          Loading categories &amp; brands...
        </div>
      ) : (
        <ProductEditorForm
          mode="vendor"
          backHref="/vendor-dashboard/products"
          initialProduct={null}
          categories={categories}
          brands={brands}
          onSave={async (product) => {
            await createProduct(mapAdminProductToPayload(product)).unwrap();
            router.push("/vendor-dashboard/products");
          }}
        />
      )}
    </div>
  );
}
