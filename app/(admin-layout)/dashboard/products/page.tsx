"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetBrandsQuery,
  useDeleteProductMutation,
  useApproveOrRejectProductMutation,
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
  const [approveOrRejectProduct, { isLoading: moderating }] =
    useApproveOrRejectProductMutation();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "out-of-stock">("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "published" | "pending_approval" | "rejected" | "draft"
  >("all");
  const [previewProduct, setPreviewProduct] = useState<AdminProduct | null>(null);
  const [fbPostProduct, setFbPostProduct] = useState<AdminProduct | null>(null);
  const [rejectProductTarget, setRejectProductTarget] = useState<AdminProduct | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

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
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      return true;
    });
  }, [products, search, categoryFilter, brandFilter, stockFilter, statusFilter]);

  const handleApproveProduct = async (product: AdminProduct) => {
    if (!isAdminAuth) return;
    try {
      await approveOrRejectProduct({ id: product.id, status: "published" }).unwrap();
      setFeedback({ type: "success", text: `"${product.title}" approved and published.` });
      setTimeout(() => setFeedback(null), 4000);
    } catch {
      setFeedback({ type: "error", text: "Failed to approve product." });
    }
  };

  const handleConfirmRejectProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectProductTarget || !isAdminAuth) return;
    try {
      await approveOrRejectProduct({
        id: rejectProductTarget.id,
        status: "rejected",
        rejectionReason: rejectReason.trim() || "Needs updates before publishing.",
      }).unwrap();
      setFeedback({
        type: "success",
        text: `"${rejectProductTarget.title}" marked as rejected.`,
      });
      setTimeout(() => setFeedback(null), 4000);
      setRejectProductTarget(null);
      setRejectReason("");
    } catch {
      setFeedback({ type: "error", text: "Failed to reject product." });
    }
  };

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

      {feedback && (
        <div
          className={`rounded-[6px] border px-4 py-3 text-[13px] font-medium ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
          }`}
        >
          {feedback.text}
        </div>
      )}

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
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onPreview={(product) => setPreviewProduct(product)}
            onPostFacebook={(product) => setFbPostProduct(product)}
            onApproveProduct={handleApproveProduct}
            onRejectProduct={(product) => {
              setRejectProductTarget(product);
              setRejectReason(product.rejectionReason || "");
            }}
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

      {rejectProductTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[8px] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#ebebeb] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                Reject Product
              </h3>
              <button
                type="button"
                onClick={() => setRejectProductTarget(null)}
                className="text-[#767676] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmRejectProduct} className="mt-4 space-y-4">
              <p className="text-[13px] font-medium text-[#555555]">
                Product: <span className="font-semibold text-black">{rejectProductTarget.title}</span>
              </p>
              <div>
                <label className="mb-1.5 block text-[12.5px] font-semibold text-black">
                  Rejection Reason (shown to vendor)
                </label>
                <textarea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Describe why this listing cannot be published yet..."
                  className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectProductTarget(null)}
                  className="h-9 cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12.5px] font-semibold text-[#555555]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={moderating}
                  className="h-9 cursor-pointer rounded-[4px] bg-[#F03333] px-4 text-[12.5px] font-semibold text-white hover:bg-black"
                >
                  {moderating ? "Saving..." : "Confirm Rejection"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
