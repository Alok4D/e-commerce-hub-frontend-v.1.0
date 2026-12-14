"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  useGetCategoriesQuery,
  useGetBrandsQuery,
  useCreateProductMutation,
  usePublishProductToFacebookMutation,
} from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useAdminStore } from "../../_lib/useAdminStore";
import { mapAdminProductToPayload } from "../../_lib/adminMappers";
import AdminPageHeader from "../../_components/AdminPageHeader";
import ProductEditorForm from "../_components/ProductEditorForm";

export default function AddProductPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore } = useAdminStore();
  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const { data: apiBrands } = useGetBrandsQuery(undefined, { skip: !isAdminAuth });
  const [createProduct] = useCreateProductMutation();
  const [publishToFacebook] = usePublishProductToFacebookMutation();

  const categories =
    isAdminAuth && apiCats?.data
      ? apiCats.data.map((c) => ({
          id: c._id,
          name: c.name,
          slug: c.slug,
          image: c.image,
          subcategories: c.subcategories || [],
          featured: Boolean(c.featured),
        }))
      : localData.categories;

  const brands =
    isAdminAuth && apiBrands?.data
      ? apiBrands.data.map((b) => ({
          id: b._id,
          name: b.name,
          slug: b.slug,
          logo: b.logo,
          website: b.website,
          isActive: Boolean(b.isActive),
        }))
      : localData.brands;

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Add New Product"
        subtitle="Create a new store product synced with Cloudinary images and Shop Details metadata."
        actionButton={
          <Link
            href="/dashboard/products"
            className="inline-flex h-[40px] items-center gap-1.5 rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[12px] font-medium text-black transition-colors hover:border-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
        }
      />

      {!hydrated ? (
        <div className="h-96 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : (
        <ProductEditorForm
          initialProduct={null}
          categories={categories}
          brands={brands}
          onSave={async (product, _isEdit, fbOptions) => {
            if (isAdminAuth) {
              const createdRes = await createProduct(
                mapAdminProductToPayload(product)
              ).unwrap();
              const savedId = createdRes.data?._id;
              if (fbOptions?.publishToFacebook && savedId) {
                try {
                  await publishToFacebook({
                    id: savedId,
                    caption: fbOptions.caption.trim() || undefined,
                    language: fbOptions.language,
                  }).unwrap();
                } catch (fbErr) {
                  const fbMsg = getErrorMessage(
                    fbErr,
                    "Product was saved, but Facebook auto-post failed."
                  );
                  router.push(
                    `/dashboard/products/${savedId}/edit?fbError=${encodeURIComponent(fbMsg)}`
                  );
                  return;
                }
              }
              router.push("/dashboard/products");
              return;
            }
            updateStore((prev) => ({
              ...prev,
              products: [product, ...prev.products],
            }));
            router.push("/dashboard/products");
          }}
        />
      )}
    </div>
  );
}
