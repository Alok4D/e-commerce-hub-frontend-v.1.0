"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminProduct } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import ProductStatsStrip from "./_components/ProductStatsStrip";
import ProductsTable from "./_components/ProductsTable";
import ProductPreviewModal from "./_components/ProductPreviewModal";

export default function ProductsPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState<
    "all" | "in-stock" | "out-of-stock"
  >("all");
  const [previewProduct, setPreviewProduct] = useState<AdminProduct | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.products.filter((p) => {
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (
        categoryFilter !== "all" &&
        !p.categoryIds.includes(categoryFilter)
      ) {
        return false;
      }
      if (brandFilter !== "all" && p.brandId !== brandFilter) {
        return false;
      }
      if (stockFilter === "in-stock" && p.stock === 0) return false;
      if (stockFilter === "out-of-stock" && p.stock > 0) return false;
      return true;
    });
  }, [data.products, search, categoryFilter, brandFilter, stockFilter]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Products"
        subtitle="Manage catalog inventory, categories, product photos & storefront placements."
        onResetDemo={resetDemoData}
        actionButton={
          <Link
            href="/dashboard/products/new"
            className="inline-flex h-[40px] items-center gap-2 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </Link>
        }
      />

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : (
        <>
          <ProductStatsStrip products={data.products} />

          <ProductsTable
            products={filteredProducts}
            categories={data.categories}
            brands={data.brands}
            search={search}
            onSearchChange={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            brandFilter={brandFilter}
            onBrandFilterChange={setBrandFilter}
            stockFilter={stockFilter}
            onStockFilterChange={setStockFilter}
            onPreview={(product) => setPreviewProduct(product)}
            onDelete={(id) =>
              updateStore((prev) => ({
                ...prev,
                products: prev.products.filter((p) => p.id !== id),
              }))
            }
          />
        </>
      )}

      {previewProduct && (
        <ProductPreviewModal
          product={previewProduct}
          categories={data.categories}
          brands={data.brands}
          onClose={() => setPreviewProduct(null)}
        />
      )}
    </div>
  );
}
