"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";
import type { AdminCategory, AdminCoupon } from "../../_lib/adminTypes";

interface CouponFormModalProps {
  initialCoupon: AdminCoupon | null;
  categories: AdminCategory[];
  onClose: () => void;
  onSave: (coupon: AdminCoupon, isEdit: boolean) => void;
}

export default function CouponFormModal({
  initialCoupon,
  categories,
  onClose,
  onSave,
}: CouponFormModalProps) {
  const isEdit = Boolean(initialCoupon);
  const [code, setCode] = useState(initialCoupon?.code ?? "");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">(
    initialCoupon?.discountType ?? "percentage"
  );
  const [discountValue, setDiscountValue] = useState(
    initialCoupon ? String(initialCoupon.discountValue) : "10"
  );
  const [minSpend, setMinSpend] = useState(
    initialCoupon ? String(initialCoupon.minSpend) : "100"
  );
  const [usageLimit, setUsageLimit] = useState(
    initialCoupon ? String(initialCoupon.usageLimit) : "100"
  );
  const [expiresAt, setExpiresAt] = useState(
    initialCoupon?.expiresAt ?? "2027-01-31"
  );
  const [applicableCategoryIds, setApplicableCategoryIds] = useState<string[]>(
    initialCoupon?.applicableCategoryIds ?? []
  );
  const [isActive, setIsActive] = useState(initialCoupon?.isActive ?? true);
  const [error, setError] = useState("");

  const toggleCat = (id: string) => {
    setApplicableCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedCode = code.trim().toUpperCase().replace(/\s+/g, "");
    if (!cleanedCode) {
      setError("Coupon code is required.");
      return;
    }
    const val = Number(discountValue) || 0;
    if (val <= 0) {
      setError("Discount value must be greater than 0.");
      return;
    }
    if (discountType === "percentage" && val > 95) {
      setError("Percentage discount cannot exceed 95%.");
      return;
    }

    onSave(
      {
        id: initialCoupon?.id ?? `cpn-${Date.now()}`,
        code: cleanedCode,
        discountType,
        discountValue: val,
        minSpend: Math.max(0, Number(minSpend) || 0),
        applicableCategoryIds,
        usageCount: initialCoupon?.usageCount ?? 0,
        usageLimit: Math.max(1, Number(usageLimit) || 100),
        expiresAt,
        isActive,
      },
      isEdit
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
      <div className="w-full max-w-lg rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
          <h3 className="text-[17px] font-semibold text-black">
            {isEdit ? "Edit Coupon" : "Create Discount Coupon"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] p-1 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <p className="rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 px-3 py-2 text-[12.5px] text-[#F03333]">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Coupon Code *
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="ELECTRO20"
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] font-semibold uppercase tracking-wider text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Discount Type
              </label>
              <select
                value={discountType}
                onChange={(e) =>
                  setDiscountType(e.target.value as "percentage" | "fixed")
                }
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Value ({discountType === "percentage" ? "%" : "$"})
              </label>
              <input
                type="number"
                min="1"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Min Spend ($)
              </label>
              <input
                type="number"
                min="0"
                value={minSpend}
                onChange={(e) => setMinSpend(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Usage Limit
              </label>
              <input
                type="number"
                min="1"
                value={usageLimit}
                onChange={(e) => setUsageLimit(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
              Expiration Date
            </label>
            <input
              type="date"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
              Applicable Categories (leave empty for All Categories)
            </label>
            <div className="flex flex-wrap gap-1.5 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-3">
              {categories.map((cat) => {
                const selected = applicableCategoryIds.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCat(cat.id)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11.5px] font-medium ${
                      selected
                        ? "border-black bg-black text-white"
                        : "border-[#e4e4e4] bg-white text-[#555555]"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3 text-[#F03333]" />}
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-black">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 accent-[#F03333]"
            />
            <span>Active coupon on Cart &amp; Checkout</span>
          </label>

          <div className="flex justify-end gap-2.5 border-t border-[#f0f0f0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[40px] cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12px] font-medium text-[#636363] hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[40px] cursor-pointer rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              {isEdit ? "Update Coupon" : "Create Coupon"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
