"use client";

import React, { useState } from "react";
import { useAdminStore } from "../_lib/useAdminStore";
import AdminPageHeader from "../_components/AdminPageHeader";
import CategoriesTab from "./_components/CategoriesTab";
import BrandsTab from "./_components/BrandsTab";

export default function CategoriesAndBrandsPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [activeTab, setActiveTab] = useState<"categories" | "brands">(
    "categories"
  );

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Categories & Brands"
        subtitle="Configure hierarchical categories, subcategories, and storefront brands."
        onResetDemo={resetDemoData}
      />

      {/* Tab Switcher matching storefront red underline aesthetic */}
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
          Categories ({data.categories.length})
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
          Brands ({data.brands.length})
          {activeTab === "brands" && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F03333]" />
          )}
        </button>
      </div>

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : activeTab === "categories" ? (
        <CategoriesTab
          categories={data.categories}
          products={data.products}
          onSaveCategory={(category, isEdit) =>
            updateStore((prev) => ({
              ...prev,
              categories: isEdit
                ? prev.categories.map((c) =>
                    c.id === category.id ? category : c
                  )
                : [category, ...prev.categories],
            }))
          }
          onDeleteCategory={(id) =>
            updateStore((prev) => ({
              ...prev,
              categories: prev.categories.filter((c) => c.id !== id),
              products: prev.products.map((p) => ({
                ...p,
                categoryIds: p.categoryIds.filter((cid) => cid !== id),
              })),
            }))
          }
          onToggleFeatured={(id) =>
            updateStore((prev) => ({
              ...prev,
              categories: prev.categories.map((c) =>
                c.id === id ? { ...c, featured: !c.featured } : c
              ),
            }))
          }
        />
      ) : (
        <BrandsTab
          brands={data.brands}
          products={data.products}
          onSaveBrand={(brand, isEdit) =>
            updateStore((prev) => ({
              ...prev,
              brands: isEdit
                ? prev.brands.map((b) => (b.id === brand.id ? brand : b))
                : [brand, ...prev.brands],
            }))
          }
          onDeleteBrand={(id) =>
            updateStore((prev) => ({
              ...prev,
              brands: prev.brands.filter((b) => b.id !== id),
            }))
          }
          onToggleActive={(id) =>
            updateStore((prev) => ({
              ...prev,
              brands: prev.brands.map((b) =>
                b.id === id ? { ...b, isActive: !b.isActive } : b
              ),
            }))
          }
        />
      )}
    </div>
  );
}
