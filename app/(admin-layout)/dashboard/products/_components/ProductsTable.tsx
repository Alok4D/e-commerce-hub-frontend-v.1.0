"use client";

import Link from "next/link";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Flame,
  Share2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import type {
  AdminBrand,
  AdminCategory,
  AdminProduct,
} from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface ProductsTableProps {
  products: AdminProduct[];
  categories: AdminCategory[];
  brands: AdminBrand[];
  search: string;
  onSearchChange: (val: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (val: string) => void;
  brandFilter: string;
  onBrandFilterChange: (val: string) => void;
  stockFilter: "all" | "in-stock" | "out-of-stock";
  onStockFilterChange: (
    val: "all" | "in-stock" | "out-of-stock"
  ) => void;
  statusFilter: "all" | "published" | "pending_approval" | "rejected" | "draft";
  onStatusFilterChange: (
    val: "all" | "published" | "pending_approval" | "rejected" | "draft"
  ) => void;
  onPreview: (product: AdminProduct) => void;
  onPostFacebook: (product: AdminProduct) => void;
  onApproveProduct?: (product: AdminProduct) => void;
  onRejectProduct?: (product: AdminProduct) => void;
  onDelete: (id: string) => void;
}

export default function ProductsTable({
  products,
  categories,
  brands,
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  brandFilter,
  onBrandFilterChange,
  stockFilter,
  onStockFilterChange,
  statusFilter,
  onStatusFilterChange,
  onPreview,
  onPostFacebook,
  onApproveProduct,
  onRejectProduct,
  onDelete,
}: ProductsTableProps) {
  return (
    <div className="space-y-4">
      {/* Search & Multi-Facet Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-[6px] border border-[#ebebeb] bg-white p-4 md:grid-cols-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search SKU or title..."
            className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] pl-9 pr-3 text-[13px] text-black focus:border-black focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => onCategoryFilterChange(e.target.value)}
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={brandFilter}
          onChange={(e) => onBrandFilterChange(e.target.value)}
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(e) =>
            onStockFilterChange(
              e.target.value as "all" | "in-stock" | "out-of-stock"
            )
          }
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Inventory</option>
          <option value="in-stock">In Stock Only</option>
          <option value="out-of-stock">Out Of Stock Only</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(
              e.target.value as
                | "all"
                | "published"
                | "pending_approval"
                | "rejected"
                | "draft"
            )
          }
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="pending_approval">Pending Approval</option>
          <option value="rejected">Rejected</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        <table className="w-full min-w-[840px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-[13.5px] text-[#767676]"
                >
                  No products match your current filter.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const brandName =
                  brands.find((b) => b.id === product.brandId)?.name ?? "—";
                const catNames = product.categoryIds
                  .map((id) => categories.find((c) => c.id === id)?.name)
                  .filter(Boolean) as string[];

                return (
                  <tr key={product.id} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.frontImage}
                          alt={product.title}
                          className="h-12 w-12 shrink-0 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="max-w-[230px] truncate font-semibold text-black">
                              {product.title}
                            </p>
                            {product.isHot && (
                              <Flame className="h-3.5 w-3.5 shrink-0 text-[#F03333]" />
                            )}
                          </div>
                          <p className="text-[11px] text-[#767676]">
                            SKU: {product.sku} &middot;{" "}
                            {product.sellerName || "Admin Store"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex max-w-[230px] flex-wrap gap-1">
                        {catNames.map((name) => (
                          <span
                            key={name}
                            className={`rounded-[4px] border px-2 py-0.5 text-[11px] font-medium ${
                              catNames.length > 1
                                ? "border-black/20 bg-black text-white"
                                : "border-[#e4e4e4] bg-[#fafafa] text-[#555555]"
                            }`}
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 font-medium text-[#555555]">
                      {brandName}
                    </td>

                    <td className="px-4 py-3.5">
                      {product.salePrice ? (
                        <div>
                          <span className="font-semibold text-[#F03333]">
                            ${product.salePrice.toFixed(2)}
                          </span>
                          <span className="ml-1.5 text-[11.5px] text-[#999999] line-through">
                            ${product.regularPrice.toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <span className="font-semibold text-black">
                          ${product.regularPrice.toFixed(2)}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3.5">
                      <StatusBadge
                        label={
                          product.stock === 0
                            ? "Out Of Stock"
                            : product.stock <= 5
                            ? `Low (${product.stock})`
                            : `${product.stock} in stock`
                        }
                        tone={
                          product.stock === 0
                            ? "red"
                            : product.stock <= 5
                            ? "amber"
                            : "green"
                        }
                      />
                    </td>

                    <td className="px-4 py-3.5">
                      <StatusBadge label={product.status} />
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {onApproveProduct &&
                          (product.status === "pending_approval" ||
                            product.status === "rejected") && (
                            <button
                              type="button"
                              onClick={() => onApproveProduct(product)}
                              title="Approve & Publish Product"
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                              aria-label={`Approve ${product.title}`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        {onRejectProduct && product.status === "pending_approval" && (
                          <button
                            type="button"
                            onClick={() => onRejectProduct(product)}
                            title="Reject Product"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333] hover:bg-[#F03333] hover:text-white"
                            aria-label={`Reject ${product.title}`}
                          >
                            <XCircle className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onPreview(product)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-black hover:text-black"
                          aria-label={`Preview ${product.title}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onPostFacebook(product)}
                          title={
                            product.fbPostId
                              ? "Posted on Facebook — Click to share again"
                              : "Post to Facebook Page with AI"
                          }
                          className={`relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border transition-colors ${
                            product.fbPostId
                              ? "border-[#1877F2]/40 bg-blue-50 text-[#1877F2] hover:bg-[#1877F2] hover:text-white"
                              : "border-[#e4e4e4] text-[#636363] hover:border-[#1877F2] hover:text-[#1877F2]"
                          }`}
                          aria-label={`Post ${product.title} to Facebook`}
                        >
                          <Share2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href={`/dashboard/products/${product.id}/edit`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-black hover:text-black"
                          aria-label={`Edit ${product.title}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              window.confirm(
                                `Delete product "${product.title}"?`
                              )
                            ) {
                              onDelete(product.id);
                            }
                          }}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
                          aria-label={`Delete ${product.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
