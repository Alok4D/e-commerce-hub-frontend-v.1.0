"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  useGetCategoriesQuery,
  useGetBrandsQuery,
  useGetProductsQuery,
} from "@/lib/feature/catalog/catalogApi";
import {
  useGetAllOrdersAdminQuery,
  useGetAllReviewsAdminQuery,
  useGetAllCouponsAdminQuery,
  useGetContactMessagesAdminQuery,
} from "@/lib/feature/commerce/commerceApi";
import { useGetAllUsersAdminQuery } from "@/lib/feature/auth/authApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "./_lib/useAdminStore";
import { mapBackendProductToAdmin } from "./_lib/adminMappers";
import type { AdminStoreData } from "./_lib/adminTypes";
import AdminPageHeader from "./_components/AdminPageHeader";
import RevenueBarChart from "./_components/RevenueBarChart";
import OverviewStatsGrid from "./_components/overview/OverviewStatsGrid";
import CategorySalesCard from "./_components/overview/CategorySalesCard";
import RecentOrdersCard from "./_components/overview/RecentOrdersCard";
import LowStockAlertsCard from "./_components/overview/LowStockAlertsCard";

export default function DashboardOverview() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, resetDemoData } = useAdminStore();
  const { data: apiCats } = useGetCategoriesQuery(undefined, { skip: !isAdminAuth });
  const { data: apiBrands } = useGetBrandsQuery(undefined, { skip: !isAdminAuth });
  const { data: apiProds } = useGetProductsQuery({ includeDrafts: true, limit: 100 }, { skip: !isAdminAuth });
  const { data: apiOrders } = useGetAllOrdersAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiUsers } = useGetAllUsersAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiCoupons } = useGetAllCouponsAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiReviews } = useGetAllReviewsAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiMsgs } = useGetContactMessagesAdminQuery(undefined, { skip: !isAdminAuth });

  const effectiveData: AdminStoreData = useMemo(() => {
    if (!isAdminAuth || !apiCats?.data || !apiProds?.data) {
      return localData;
    }

    return {
      categories: apiCats.data.map((c) => ({
        id: c._id,
        name: c.name,
        slug: c.slug,
        image: c.image,
        subcategories: c.subcategories || [],
        featured: Boolean(c.featured),
      })),
      brands:
        apiBrands?.data?.map((b) => ({
          id: b._id,
          name: b.name,
          slug: b.slug,
          logo: b.logo,
          website: b.website,
          isActive: Boolean(b.isActive),
        })) ?? localData.brands,
      products: apiProds.data.map(mapBackendProductToAdmin),
      orders:
        apiOrders?.data?.map((o) => ({
          id: o.orderNumber || o._id,
          customerName: o.customerName,
          customerEmail: o.customerEmail,
          customerPhone: o.customerPhone,
          shippingAddress: o.shippingAddress,
          paymentMethod: o.paymentMethod as AdminStoreData["orders"][number]["paymentMethod"],
          paymentStatus: o.paymentStatus,
          orderStatus: o.orderStatus,
          shippingMethod: o.shippingMethod,
          subtotal: o.subtotal,
          shippingCost: o.shippingCost,
          discountAmount: o.discountAmount,
          totalAmount: o.totalAmount,
          couponCode: o.couponCode,
          items: o.items.map((it) => ({
            productId:
              typeof it.product === "string"
                ? it.product
                : it.product?._id || "",
            title: it.title,
            image: it.image,
            qty: it.qty,
            price: it.price,
            categoriesLabel: it.categoriesLabel,
          })),
          createdAt: o.createdAt?.slice(0, 10) || "",
        })) ?? localData.orders,
      users:
        apiUsers?.data?.map((u) => {
          const matchingOrders = (apiOrders?.data ?? []).filter(
            (o) =>
              o.orderStatus !== "Cancelled" &&
              (o.user === u._id ||
                o.customerEmail?.toLowerCase() === u.email?.toLowerCase())
          );
          return {
            id: u._id,
            name: u.name,
            email: u.email,
            phone: u.phone || "—",
            role: u.role,
            authProvider: u.authProvider || "local",
            status: u.status || "active",
            ordersCount: matchingOrders.length,
            totalSpent: matchingOrders.reduce(
              (sum, o) => sum + Number(o.totalAmount || 0),
              0
            ),
            joinedAt: u.createdAt?.slice(0, 10) || "",
          };
        }) ?? localData.users,
      coupons:
        apiCoupons?.data?.map((c) => ({
          id: c._id,
          code: c.code,
          discountType: c.discountType,
          discountValue: c.discountValue,
          minSpend: c.minSpend,
          applicableCategoryIds: [],
          usageCount: c.usageCount,
          usageLimit: c.usageLimit,
          expiresAt: c.expiresAt?.slice(0, 10) || "",
          isActive: c.isActive,
        })) ?? localData.coupons,
      reviews:
        apiReviews?.data?.map((r) => ({
          id: r._id,
          productTitle:
            typeof r.product === "string" || !r.product
              ? "Product"
              : r.product.title || "Product",
          productImage:
            typeof r.product === "string" || !r.product
              ? "/images/digic-deals/p1-front.jpg"
              : r.product.frontImage || "/images/digic-deals/p1-front.jpg",
          customerName: r.customerName,
          customerEmail: r.customerEmail,
          rating: r.rating,
          comment: r.comment,
          status: r.status,
          adminReply: r.adminReply,
          createdAt: r.createdAt?.slice(0, 10) || "",
        })) ?? localData.reviews,
      messages:
        apiMsgs?.data?.map((m) => ({
          id: m._id,
          name: m.name,
          email: m.email,
          subject: m.subject,
          message: m.message,
          status: m.status,
          replyText: m.replyText,
          createdAt: m.createdAt?.slice(0, 10) || "",
        })) ?? localData.messages,
    };
  }, [
    isAdminAuth,
    apiCats,
    apiBrands,
    apiProds,
    apiOrders,
    apiUsers,
    apiCoupons,
    apiReviews,
    apiMsgs,
    localData,
  ]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Dashboard Overview"
        subtitle="Electro store performance, product catalog metrics, and live MongoDB activity."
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

      {!hydrated ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-36 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white"
            />
          ))}
        </div>
      ) : (
        <>
          <OverviewStatsGrid data={effectiveData} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RevenueBarChart orders={effectiveData.orders} />
            </div>
            <div className="lg:col-span-1">
              <CategorySalesCard
                categories={effectiveData.categories}
                products={effectiveData.products}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RecentOrdersCard orders={effectiveData.orders} />
            </div>
            <div className="lg:col-span-1">
              <LowStockAlertsCard
                products={effectiveData.products}
                messages={effectiveData.messages}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
