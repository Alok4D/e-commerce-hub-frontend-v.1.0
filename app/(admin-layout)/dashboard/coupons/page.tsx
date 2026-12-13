"use client";

import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import {
  useGetAllCouponsAdminQuery,
  useCreateCouponAdminMutation,
  useUpdateCouponAdminMutation,
  useDeleteCouponAdminMutation,
} from "@/lib/feature/commerce/commerceApi";
import { useGetCategoriesQuery } from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminCategory, AdminCoupon } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import CouponsTable from "./_components/CouponsTable";
import CouponFormModal from "./_components/CouponFormModal";

export default function CouponsPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const { data: apiCoupons } = useGetAllCouponsAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const [createCoupon] = useCreateCouponAdminMutation();
  const [updateCoupon] = useUpdateCouponAdminMutation();
  const [deleteCoupon] = useDeleteCouponAdminMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<AdminCoupon | null>(null);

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

  const coupons: AdminCoupon[] = useMemo(() => {
    if (isAdminAuth && apiCoupons?.data) {
      return apiCoupons.data.map((c) => ({
        id: c._id,
        code: c.code,
        discountType: c.discountType,
        discountValue: c.discountValue,
        minSpend: c.minSpend,
        applicableCategoryIds: (c.applicableCategoryIds || []).map((cat) =>
          typeof cat === "string" ? cat : cat._id
        ),
        usageCount: c.usageCount,
        usageLimit: c.usageLimit,
        expiresAt: c.expiresAt?.slice(0, 10) || "",
        isActive: c.isActive,
      }));
    }
    return localData.coupons;
  }, [isAdminAuth, apiCoupons, localData.coupons]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Promo Coupons"
        subtitle="Manage discount codes for Cart & Checkout synced with MongoDB."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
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
          coupons={coupons}
          categories={categories}
          onToggleActive={async (id) => {
            const target = coupons.find((c) => c.id === id);
            if (!target) return;
            if (isAdminAuth) {
              await updateCoupon({ id, body: { isActive: !target.isActive } });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              coupons: prev.coupons.map((c) =>
                c.id === id ? { ...c, isActive: !c.isActive } : c
              ),
            }));
          }}
          onEdit={(coupon) => {
            setEditingCoupon(coupon);
            setModalOpen(true);
          }}
          onDelete={async (id) => {
            if (isAdminAuth) {
              await deleteCoupon(id);
              return;
            }
            updateStore((prev) => ({
              ...prev,
              coupons: prev.coupons.filter((c) => c.id !== id),
            }));
          }}
        />
      )}

      {modalOpen && (
        <CouponFormModal
          initialCoupon={editingCoupon}
          categories={categories}
          onClose={() => {
            setModalOpen(false);
            setEditingCoupon(null);
          }}
          onSave={async (coupon, isEdit) => {
            if (isAdminAuth) {
              const payload = {
                code: coupon.code,
                discountType: coupon.discountType,
                discountValue: coupon.discountValue,
                minSpend: coupon.minSpend,
                applicableCategoryIds: coupon.applicableCategoryIds,
                usageLimit: coupon.usageLimit,
                expiresAt: coupon.expiresAt,
                isActive: coupon.isActive,
              };
              if (isEdit) {
                await updateCoupon({ id: coupon.id, body: payload });
              } else {
                await createCoupon(payload);
              }
              setModalOpen(false);
              setEditingCoupon(null);
              return;
            }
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
