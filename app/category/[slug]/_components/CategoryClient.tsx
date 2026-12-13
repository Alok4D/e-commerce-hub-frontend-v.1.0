"use client";

import React, { useState, useMemo } from "react";
import { shopProducts } from "@/app/shop/_components/shopData";
import ShopSidebar from "@/app/shop/_components/ShopSidebar";
import ShopToolbar, {
  ViewMode,
  SortOption,
} from "@/app/shop/_components/ShopToolbar";
import ShopListCard from "@/app/shop/_components/ShopListCard";
import DigicDealCard from "@/app/(home)/_components/digic-deals/DigicDealCard";

interface CategoryClientProps {
  initialCategory: string;
}

export default function CategoryClient({
  initialCategory,
}: CategoryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedWarranty, setSelectedWarranty] = useState("All");
  const [selectedMoq, setSelectedMoq] = useState<"all" | "1" | "5+" | "10+">(
    "all"
  );
  const [maxPrice, setMaxPrice] = useState(350);
  const [viewMode, setViewMode] = useState<ViewMode>("grid-4");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [perPage, setPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const list = shopProducts.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "All" && p.brand !== selectedBrand) {
        return false;
      }
      if (selectedColor && p.color !== selectedColor) {
        return false;
      }
      if (selectedRating !== null && Math.floor(p.rating) < selectedRating) {
        return false;
      }
      if (selectedWarranty !== "All" && p.warranty !== selectedWarranty) {
        return false;
      }
      if (selectedMoq === "1" && p.moq !== 1) return false;
      if (selectedMoq === "5+" && p.moq < 5) return false;
      if (selectedMoq === "10+" && p.moq < 10) return false;
      if (p.numericPrice > maxPrice) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "popularity") {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.numericPrice - a.numericPrice);
    }
    return sorted;
  }, [
    selectedCategory,
    selectedBrand,
    selectedColor,
    selectedRating,
    selectedWarranty,
    selectedMoq,
    maxPrice,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSelectedColor("");
    setSelectedRating(null);
    setSelectedWarranty("All");
    setSelectedMoq("all");
    setMaxPrice(350);
    setSortBy("default");
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 font-poppins sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <ShopSidebar
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setCurrentPage(1);
            }}
            selectedBrand={selectedBrand}
            onSelectBrand={(brand) => {
              setSelectedBrand(brand);
              setCurrentPage(1);
            }}
            selectedColor={selectedColor}
            onSelectColor={(c) => {
              setSelectedColor(c);
              setCurrentPage(1);
            }}
            selectedRating={selectedRating}
            onSelectRating={(r) => {
              setSelectedRating(r);
              setCurrentPage(1);
            }}
            selectedWarranty={selectedWarranty}
            onSelectWarranty={(w) => {
              setSelectedWarranty(w);
              setCurrentPage(1);
            }}
            selectedMoq={selectedMoq}
            onSelectMoq={(m) => {
              setSelectedMoq(m);
              setCurrentPage(1);
            }}
            maxPrice={maxPrice}
            onChangeMaxPrice={(price) => {
              setMaxPrice(price);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <div className="relative z-10 h-full w-[300px] max-w-[85vw] overflow-y-auto bg-white p-4 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-[#ebebeb] pb-3">
                <span className="text-[16px] font-medium text-black">
                  Filters
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="cursor-pointer text-[18px] text-black"
                >
                  ×
                </button>
              </div>
              <ShopSidebar
                selectedCategory={selectedCategory}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                  setMobileFiltersOpen(false);
                }}
                selectedBrand={selectedBrand}
                onSelectBrand={(brand) => {
                  setSelectedBrand(brand);
                  setCurrentPage(1);
                  setMobileFiltersOpen(false);
                }}
                selectedColor={selectedColor}
                onSelectColor={(c) => {
                  setSelectedColor(c);
                  setCurrentPage(1);
                }}
                selectedRating={selectedRating}
                onSelectRating={(r) => {
                  setSelectedRating(r);
                  setCurrentPage(1);
                }}
                selectedWarranty={selectedWarranty}
                onSelectWarranty={(w) => {
                  setSelectedWarranty(w);
                  setCurrentPage(1);
                }}
                selectedMoq={selectedMoq}
                onSelectMoq={(m) => {
                  setSelectedMoq(m);
                  setCurrentPage(1);
                }}
                maxPrice={maxPrice}
                onChangeMaxPrice={(price) => {
                  setMaxPrice(price);
                  setCurrentPage(1);
                }}
                onResetFilters={handleResetFilters}
              />
            </div>
          </div>
        )}

        {/* Main Product Grid */}
        <div className="min-w-0 flex-1">
          <ShopToolbar
            totalResults={filteredProducts.length}
            showingCount={paginatedProducts.length}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            sortBy={sortBy}
            onChangeSortBy={(s) => {
              setSortBy(s);
              setCurrentPage(1);
            }}
            perPage={perPage}
            onChangePerPage={(count) => {
              setPerPage(count);
              setCurrentPage(1);
            }}
            onToggleMobileFilters={() => setMobileFiltersOpen(true)}
          />

          {paginatedProducts.length === 0 ? (
            <div className="border border-[#ebebeb] bg-[#fafafa] py-16 text-center">
              <p className="text-[15px] text-[#636363]">
                No products found in this category with the selected filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 cursor-pointer bg-[#F03333] px-6 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
              >
                Show All Products
              </button>
            </div>
          ) : viewMode === "list" ? (
            <div className="space-y-4">
              {paginatedProducts.map((product) => (
                <ShopListCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div
              className={`grid grid-cols-2 gap-4 ${
                viewMode === "grid-3"
                  ? "md:grid-cols-3"
                  : "md:grid-cols-3 xl:grid-cols-4"
              }`}
            >
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="animate-electro-fade-in-up"
                  style={{ animationDuration: "280ms" }}
                >
                  <DigicDealCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isActive = safePage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center border text-[13px] transition-colors ${
                      isActive
                        ? "border-[#F03333] bg-[#F03333] font-medium text-white"
                        : "border-[#e5e5e5] bg-white text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
