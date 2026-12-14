"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetBrandsQuery,
  useDeleteProductMutation,
} from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import { mapBackendProductToAdmin } from "../_lib/adminMappers";
import type { AdminBrand, AdminCategory, AdminProduct } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import ProductStatsStrip from "./_components/ProductStatsStrip";
import ProductsTable from "./_components/ProductsTable";
import ProductPreviewModal from "./_components/ProductPreviewModal";
import FacebookPostModal from "./_components/FacebookPostModal";

export default function ProductsPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const { data: apiProds } = useGetProductsQuery(
    { includeDrafts: true, limit: 100 },
    { skip: !isAdminAuth }
  );
  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const { data: apiBrands } = useGetBrandsQuery(undefined, { skip: !isAdminAuth });
  const [deleteProduct] = useDeleteProductMutation();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "out-of-stock">("all");
  const [previewProduct, setPreviewProduct] = useState<AdminProduct | null>(null);
  const [fbPostProduct, setFbPostProduct] = useState<AdminProduct | null>(null);

  const products: AdminProduct[] = useMemo(() => {
    if (isAdminAuth && apiProds?.data) {
      return apiProds.data.map(mapBackendProductToAdmin);
    }
    return localData.products;
  }, [isAdminAuth, apiProds, localData.products]);

  const categories: AdminCategory[] = useMemo(() => {
    if (isAdminAuth && apiCats?.data) {
      return apiCats.data.map((c) => ({
        id: c._id,
        name: c.name,
        slug: c.slug,
        image: c.image,
        subcategories: c.subcategories || [],
        featured: Boolean(c.featured),
      }));
    }
    return localData.categories;
  }, [isAdminAuth, apiCats, localData.categories]);

  const brands: AdminBrand[] = useMemo(() => {
    if (isAdminAuth && apiBrands?.data) {
      return apiBrands.data.map((b) => ({
        id: b._id,
        name: b.name,
        slug: b.slug,
        logo: b.logo,
        website: b.website,
        isActive: Boolean(b.isActive),
      }));
    }
    return localData.brands;
  }, [isAdminAuth, apiBrands, localData.brands]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (categoryFilter !== "all" && !p.categoryIds.includes(categoryFilter)) {
        return false;
      }
      if (brandFilter !== "all" && p.brandId !== brandFilter) {
        return false;
      }
      if (stockFilter === "in-stock" && p.stock === 0) return false;
      if (stockFilter === "out-of-stock" && p.stock > 0) return false;
      return true;
    });
  }, [products, search, categoryFilter, brandFilter, stockFilter]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Products"
        subtitle="Manage catalog inventory, categories, product photos & storefront placements."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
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
          <ProductStatsStrip products={products} />

          <ProductsTable
            products={filteredProducts}
            categories={categories}
            brands={brands}
            search={search}
            onSearchChange={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            brandFilter={brandFilter}
            onBrandFilterChange={setBrandFilter}
            stockFilter={stockFilter}
            onStockFilterChange={setStockFilter}
            onPreview={(product) => setPreviewProduct(product)}
            onPostFacebook={(product) => setFbPostProduct(product)}
            onDelete={async (id) => {
              if (isAdminAuth) {
                await deleteProduct(id);
                return;
              }
              updateStore((prev) => ({
                ...prev,
                products: prev.products.filter((p) => p.id !== id),
              }));
            }}
          />
        </>
      )}

      {previewProduct && (
        <ProductPreviewModal
          product={previewProduct}
          categories={categories}
          brands={brands}
          onClose={() => setPreviewProduct(null)}
        />
      )}

      {fbPostProduct && (
        <FacebookPostModal
          product={fbPostProduct}
          categories={categories}
          brands={brands}
          onClose={() => setFbPostProduct(null)}
        />
      )}
    </div>
  );
}
