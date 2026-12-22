"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import {
  useDeleteProductMutation,
  useGetVendorProductsQuery,
} from "@/lib/feature/catalog/catalogApi";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "pending_approval", label: "Pending Approval" },
  { key: "rejected", label: "Rejected" },
  { key: "draft", label: "Draft" },
] as const;

export default function VendorProductsPage() {
  const { data: res, isLoading } = useGetVendorProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const [statusTab, setStatusTab] = useState<string>("all");
  const [search, setSearch] = useState("");

  const vendor = res?.data?.vendor;
  const products = useMemo(() => res?.data?.data || [], [res]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (statusTab !== "all" && p.status !== statusTab) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [products, statusTab, search]);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" from your store?`)) return;
    await deleteProduct(id);
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="My Products"
        subtitle="Submit new products for Admin approval and manage stock or pricing."
        actionButton={
          vendor?.status === "approved" ? (
            <Link
              href="/vendor-dashboard/products/new"
              className="inline-flex h-[40px] items-center gap-2 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </Link>
          ) : (
            <span className="rounded-[4px] border border-amber-200 bg-amber-50 px-3 py-2 text-[11.5px] font-medium text-amber-800">
              Store approval pending before adding products
            </span>
          )
        }
      />

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[#ebebeb] bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setStatusTab(t.key)}
              className={`cursor-pointer rounded-[4px] px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                statusTab === t.key
                  ? "bg-black text-white"
                  : "border border-[#e4e4e4] bg-white text-[#636363] hover:text-black"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or SKU..."
            className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] pl-9 pr-3 text-[12.5px] text-black outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-[13px] text-[#767676]">
            Loading your products...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-[13px] text-[#767676]">
            No products found matching this filter.
          </div>
        ) : (
          <table className="w-full min-w-[780px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11px] font-semibold uppercase tracking-[0.05em] text-black">
                <th className="px-4 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5">Approval Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              {filtered.map((p) => {
                const catName =
                  typeof p.category === "string"
                    ? p.category
                    : p.category?.name || "Electronics";
                return (
                  <tr key={p._id} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.frontImage}
                          alt={p.title}
                          className="h-12 w-12 shrink-0 rounded border border-[#ebebeb] bg-white object-contain p-1"
                        />
                        <div className="min-w-0">
                          <p className="line-clamp-1 font-medium text-black">
                            {p.title}
                          </p>
                          <p className="text-[11px] text-[#888888]">
                            SKU: {p.sku} · MOQ: {p.moq}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#636363]">{catName}</td>
                    <td className="px-4 py-3.5 font-semibold text-black">
                      ${Number(p.effectivePrice ?? p.regularPrice).toFixed(2)}
                    </td>
                    <td className="px-4 py-3.5">{p.stock}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge label={p.status} />
                      {p.status === "rejected" && p.rejectionReason && (
                        <p className="mt-1 max-w-[220px] truncate text-[11px] text-[#F03333]">
                          {p.rejectionReason}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/vendor-dashboard/products/${p._id}/edit`}
                          className="inline-flex items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 py-1.5 text-[11.5px] font-medium text-black hover:border-black"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p._id, p.title)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 py-1.5 text-[11.5px] font-medium text-[#F03333] hover:border-[#F03333]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
