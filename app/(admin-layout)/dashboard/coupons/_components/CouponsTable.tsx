"use client";

import React from "react";
import { Pencil, Trash2, Tag } from "lucide-react";
import type { AdminCategory, AdminCoupon } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface CouponsTableProps {
  coupons: AdminCoupon[];
  categories: AdminCategory[];
  onToggleActive: (id: string) => void;
  onEdit: (coupon: AdminCoupon) => void;
  onDelete: (id: string) => void;
}

export default function CouponsTable({
  coupons,
  categories,
  onToggleActive,
  onEdit,
  onDelete,
}: CouponsTableProps) {
  return (
    <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
      <table className="w-full min-w-[780px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
            <th className="px-4 py-3">Code</th>
            <th className="px-4 py-3">Discount</th>
            <th className="px-4 py-3">Scope</th>
            <th className="px-4 py-3">Usage</th>
            <th className="px-4 py-3">Expires</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
          {coupons.map((cpn) => {
            const scopeNames = cpn.applicableCategoryIds
              .map((id) => categories.find((c) => c.id === id)?.name)
              .filter(Boolean) as string[];

            return (
              <tr key={cpn.id} className="hover:bg-[#fafafa]">
                <td className="px-4 py-3.5">
                  <div className="inline-flex items-center gap-2 rounded-[4px] border border-dashed border-black/30 bg-[#fafafa] px-2.5 py-1 font-semibold tracking-wider text-black">
                    <Tag className="h-3.5 w-3.5 text-[#F03333]" />
                    <span>{cpn.code}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="font-semibold text-[#F03333]">
                    {cpn.discountType === "percentage"
                      ? `${cpn.discountValue}% OFF`
                      : `$${cpn.discountValue} OFF`}
                  </span>
                  <div className="text-[11px] text-[#767676]">
                    Min spend ${cpn.minSpend}
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  {scopeNames.length === 0 ? (
                    <span className="text-[12px] text-[#555555]">
                      All Categories
                    </span>
                  ) : (
                    <div className="flex max-w-[210px] flex-wrap gap-1">
                      {scopeNames.map((n) => (
                        <span
                          key={n}
                          className="rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2 py-0.5 text-[11px] text-black"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <span className="font-medium text-black">
                    {cpn.usageCount} / {cpn.usageLimit}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-[#555555]">{cpn.expiresAt}</td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleActive(cpn.id)}
                    className="cursor-pointer"
                  >
                    <StatusBadge
                      label={cpn.isActive ? "Active" : "Expired"}
                      tone={cpn.isActive ? "green" : "red"}
                    />
                  </button>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(cpn)}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-black hover:text-black"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete coupon "${cpn.code}"?`)) {
                          onDelete(cpn.id);
                        }
                      }}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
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
    </div>
  );
}
