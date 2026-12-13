"use client";

import { useState } from "react";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useGetProductsQuery,
} from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminBrand, AdminCategory, AdminProduct } from "../_lib/adminTypes";
import { mapBackendProductToAdmin } from "../_lib/adminMappers";
import AdminPageHeader from "../_components/AdminPageHeader";
import CategoriesTab from "./_components/CategoriesTab";
import BrandsTab from "./_components/BrandsTab";

export default function CategoriesAndBrandsPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [activeTab, setActiveTab] = useState<"categories" | "brands">("categories");

  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const { data: apiBrands } = useGetBrandsQuery(undefined, { skip: !isAdminAuth });
  const { data: apiProds } = useGetProductsQuery({ includeDrafts: true, limit: 100 }, { skip: !isAdminAuth });

  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [createBrand] = useCreateBrandMutation();
  const [updateBrand] = useUpdateBrandMutation();
  const [deleteBrand] = useDeleteBrandMutation();

  const categories: AdminCategory[] =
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

  const brands: AdminBrand[] =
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

  const products: AdminProduct[] =
    isAdminAuth && apiProds?.data
      ? apiProds.data.map(mapBackendProductToAdmin)
      : localData.products;

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Categories & Brands"
        subtitle="Configure hierarchical categories, subcategories, and storefront brands synced to MongoDB."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
      />

      <div className="flex items-center gap-6 border-b border-[#ebebeb]">
        <button
          type="button"
          onClick={() => setActiveTab("categories")}
          className={`relative cursor-pointer pb-3 text-[14px] font-semibold transition-colors ${
            activeTab === "categories"
              ? "text-black"
              : "text-[#767676] hover:text-black"
          }`}
        >
          Categories ({categories.length})
          {activeTab === "categories" && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F03333]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("brands")}
          className={`relative cursor-pointer pb-3 text-[14px] font-semibold transition-colors ${
            activeTab === "brands"
              ? "text-black"
              : "text-[#767676] hover:text-black"
          }`}
        >
          Brands ({brands.length})
          {activeTab === "brands" && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F03333]" />
          )}
        </button>
      </div>

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : activeTab === "categories" ? (
        <CategoriesTab
          categories={categories}
          products={products}
          onSaveCategory={async (category, isEdit) => {
            if (isAdminAuth) {
              if (isEdit) {
                await updateCategory({
                  id: category.id,
                  body: {
                    name: category.name,
                    slug: category.slug,
                    image: category.image,
                    subcategories: category.subcategories,
                    featured: category.featured,
                  },
                });
              } else {
                await createCategory({
                  name: category.name,
                  slug: category.slug,
                  image: category.image,
                  subcategories: category.subcategories,
                  featured: category.featured,
                });
              }
              return;
            }
            updateStore((prev) => ({
              ...prev,
              categories: isEdit
                ? prev.categories.map((c) => (c.id === category.id ? category : c))
                : [category, ...prev.categories],
            }));
          }}
          onDeleteCategory={async (id) => {
            if (isAdminAuth) {
              await deleteCategory(id);
              return;
            }
            updateStore((prev) => ({
              ...prev,
              categories: prev.categories.filter((c) => c.id !== id),
            }));
          }}
          onToggleFeatured={async (id) => {
            const target = categories.find((c) => c.id === id);
            if (!target) return;
            if (isAdminAuth) {
              await updateCategory({ id, body: { featured: !target.featured } });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              categories: prev.categories.map((c) =>
                c.id === id ? { ...c, featured: !c.featured } : c
              ),
            }));
          }}
        />
      ) : (
        <BrandsTab
          brands={brands}
          products={products}
          onSaveBrand={async (brand, isEdit) => {
            if (isAdminAuth) {
              if (isEdit) {
                await updateBrand({
                  id: brand.id,
                  body: {
                    name: brand.name,
                    slug: brand.slug,
                    logo: brand.logo,
                    website: brand.website,
                    isActive: brand.isActive,
                  },
                });
              } else {
                await createBrand({
                  name: brand.name,
                  slug: brand.slug,
                  logo: brand.logo,
                  website: brand.website,
                  isActive: brand.isActive,
                });
              }
              return;
            }
            updateStore((prev) => ({
              ...prev,
              brands: isEdit
                ? prev.brands.map((b) => (b.id === brand.id ? brand : b))
                : [brand, ...prev.brands],
            }));
          }}
          onDeleteBrand={async (id) => {
            if (isAdminAuth) {
              await deleteBrand(id);
              return;
            }
            updateStore((prev) => ({
              ...prev,
              brands: prev.brands.filter((b) => b.id !== id),
            }));
          }}
          onToggleActive={async (id) => {
            const target = brands.find((b) => b.id === id);
            if (!target) return;
            if (isAdminAuth) {
              await updateBrand({ id, body: { isActive: !target.isActive } });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              brands: prev.brands.map((b) =>
                b.id === id ? { ...b, isActive: !b.isActive } : b
              ),
            }));
          }}
        />
      )}
    </div>
  );
}
