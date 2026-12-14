"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, AlertCircle } from "lucide-react";
import {
  useGetCategoriesQuery,
  useGetBrandsQuery,
  useGetProductBySlugQuery,
  useUpdateProductMutation,
  usePublishProductToFacebookMutation,
} from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useAdminStore } from "../../../_lib/useAdminStore";
import {
  mapAdminProductToPayload,
  mapBackendProductToAdmin,
} from "../../../_lib/adminMappers";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import ProductEditorForm from "../../_components/ProductEditorForm";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";
  const [fbWarning, setFbWarning] = useState("");

  useEffect(() => {
    const errParam = searchParams.get("fbError");
    if (errParam) setFbWarning(errParam);
  }, [searchParams]);

  const { data: localData, hydrated, updateStore } = useAdminStore();
  const { data: apiProductRes, isLoading: loadingProduct } =
    useGetProductBySlugQuery(params.id, { skip: !isAdminAuth });
  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const { data: apiBrands } = useGetBrandsQuery(undefined, { skip: !isAdminAuth });
  const [updateProduct] = useUpdateProductMutation();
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

  const product =
    isAdminAuth && apiProductRes?.data?.product
      ? mapBackendProductToAdmin(apiProductRes.data.product)
      : localData.products.find((p) => p.id === params.id) ?? null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <AdminPageHeader
        title={product ? `Edit: ${product.title}` : "Edit Product"}
        subtitle="Update pricing, stock, Cloudinary photos, MOQ, warranty, or storefront placement."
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

      {fbWarning && (
        <div className="flex items-start gap-2.5 rounded-[6px] border border-amber-300 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{fbWarning}</span>
        </div>
      )}

      {!hydrated || (isAdminAuth && loadingProduct) ? (
        <div className="h-96 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : !product ? (
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-10 text-center">
          <h2 className="text-[17px] font-semibold text-black">
            Product Not Found
          </h2>
          <p className="mt-1 text-[13px] text-[#636363]">
            This product may have been deleted or does not exist in MongoDB.
          </p>
          <Link
            href="/dashboard/products"
            className="mt-5 inline-flex h-[40px] items-center rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#F03333]"
          >
            Return to Products
          </Link>
        </div>
      ) : (
        <ProductEditorForm
          initialProduct={product}
          categories={categories}
          brands={brands}
          onSave={async (updated, _isEdit, fbOptions) => {
            if (isAdminAuth) {
              await updateProduct({
                id: updated.id,
                body: mapAdminProductToPayload(updated),
              }).unwrap();
              if (fbOptions?.publishToFacebook) {
                try {
                  await publishToFacebook({
                    id: updated.id,
                    caption: fbOptions.caption.trim() || undefined,
                    language: fbOptions.language,
                  }).unwrap();
                } catch (fbErr) {
                  setFbWarning(
                    getErrorMessage(
                      fbErr,
                      "Product updated, but Facebook post failed."
                    )
                  );
                  return;
                }
              }
              router.push("/dashboard/products");
              return;
            }
            updateStore((prev) => ({
              ...prev,
              products: prev.products.map((p) =>
                p.id === updated.id ? updated : p
              ),
            }));
            router.push("/dashboard/products");
          }}
        />
      )}
    </div>
  );
}
