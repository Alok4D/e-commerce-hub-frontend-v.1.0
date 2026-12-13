"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useAdminStore } from "../../_lib/useAdminStore";
import AdminPageHeader from "../../_components/AdminPageHeader";
import ProductEditorForm from "../_components/ProductEditorForm";

export default function AddProductPage() {
  const router = useRouter();
  const { data, hydrated, updateStore } = useAdminStore();

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Add New Product"
        subtitle="Create a new store product with local photo uploads, pricing, variants, and homepage sections."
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
          categories={data.categories}
          brands={data.brands}
          onSave={(product) => {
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
