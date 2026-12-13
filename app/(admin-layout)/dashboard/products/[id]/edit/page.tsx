"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useAdminStore } from "../../../_lib/useAdminStore";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import ProductEditorForm from "../../_components/ProductEditorForm";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { data, hydrated, updateStore } = useAdminStore();

  const product = data.products.find((p) => p.id === params.id) ?? null;

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title={product ? `Edit: ${product.title}` : "Edit Product"}
        subtitle="Update pricing, stock, local photos, variants, or storefront category placement."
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
      ) : !product ? (
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-10 text-center">
          <h2 className="text-[17px] font-semibold text-black">
            Product Not Found
          </h2>
          <p className="mt-1 text-[13px] text-[#636363]">
            This product may have been deleted or reset.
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
          categories={data.categories}
          brands={data.brands}
          onSave={(updated) => {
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
