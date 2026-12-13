"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminCoupon } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import CouponsTable from "./_components/CouponsTable";
import CouponFormModal from "./_components/CouponFormModal";

export default function CouponsPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<AdminCoupon | null>(null);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Promo Coupons"
        subtitle="Manage discount codes for Cart & Checkout with multi-category rules."
        onResetDemo={resetDemoData}
        actionButton={
          <button
            type="button"
            onClick={() => {
              setEditingCoupon(null);
              setModalOpen(true);
            }}
            className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Plus className="h-4 w-4" />
            <span>Create Coupon</span>
          </button>
        }
      />

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : (
        <CouponsTable
          coupons={data.coupons}
          categories={data.categories}
          onToggleActive={(id) =>
            updateStore((prev) => ({
              ...prev,
              coupons: prev.coupons.map((c) =>
                c.id === id ? { ...c, isActive: !c.isActive } : c
              ),
            }))
          }
          onEdit={(coupon) => {
            setEditingCoupon(coupon);
            setModalOpen(true);
          }}
          onDelete={(id) =>
            updateStore((prev) => ({
              ...prev,
              coupons: prev.coupons.filter((c) => c.id !== id),
            }))
          }
        />
      )}

      {modalOpen && (
        <CouponFormModal
          initialCoupon={editingCoupon}
          categories={data.categories}
          onClose={() => {
            setModalOpen(false);
            setEditingCoupon(null);
          }}
          onSave={(coupon, isEdit) => {
            updateStore((prev) => ({
              ...prev,
              coupons: isEdit
                ? prev.coupons.map((c) => (c.id === coupon.id ? coupon : c))
                : [coupon, ...prev.coupons],
            }));
            setModalOpen(false);
            setEditingCoupon(null);
          }}
        />
      )}
    </div>
  );
}
