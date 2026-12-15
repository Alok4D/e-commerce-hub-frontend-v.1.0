"use client";

import { useMemo, useState } from "react";
import {
  useGetAllOrdersAdminQuery,
  useUpdateOrderStatusAdminMutation,
} from "@/lib/feature/commerce/commerceApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import type {
  AdminOrder,
  AdminOrderStatus,
  AdminPaymentStatus,
} from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import OrderTable from "./_components/OrderTable";
import OrderDetailModal from "./_components/OrderDetailModal";
import { AdminTableSkeleton } from "@/components/skeletons/CommerceSkeletons";

export default function OrdersPage() {

  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const { data: apiOrders, isLoading: loadingOrders } =
    useGetAllOrdersAdminQuery(undefined, { skip: !isAdminAuth });
  const [updateOrderStatus] = useUpdateOrderStatusAdminMutation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | AdminOrderStatus>("All");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const orders: AdminOrder[] = useMemo(() => {
    if (isAdminAuth && apiOrders?.data) {
      return apiOrders.data.map((o) => ({
        id: o.orderNumber || o._id,
        rawId: o._id,
        customerName: o.customerName,
        customerEmail: o.customerEmail,
        customerPhone: o.customerPhone,
        shippingAddress: o.shippingAddress,
        paymentMethod: o.paymentMethod as AdminOrder["paymentMethod"],
        paymentStatus: o.paymentStatus,
        orderStatus: o.orderStatus,
        shippingMethod: o.shippingMethod,
        subtotal: o.subtotal,
        shippingCost: o.shippingCost,
        discountAmount: o.discountAmount,
        totalAmount: o.totalAmount,
        couponCode: o.couponCode,
        otpVerified: Boolean(o.otpVerified),
        orderNotes: o.orderNotes || "",
        items: o.items.map((it) => ({
          productId:
            typeof it.product === "string"
              ? it.product
              : it.product?._id || "",
          title: it.title,
          image: it.image || "/images/shop/cat-accessories.jpg",
          qty: it.qty,
          price: it.price,
          categoriesLabel: it.categoriesLabel,
        })),
        createdAt: o.createdAt?.slice(0, 10) || "",
      }));
    }
    return localData.orders;
  }, [isAdminAuth, apiOrders, localData.orders]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "All" && o.orderStatus !== statusFilter) return false;
      if (
        q &&
        !o.id.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q) &&
        !o.customerPhone.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  const activeOrder: AdminOrder | null =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  const handleUpdateStatus = async (
    orderId: string,
    orderStatus: AdminOrderStatus,
    paymentStatus: AdminPaymentStatus
  ) => {
    const target = orders.find((o) => o.id === orderId);
    const resolvedPayment: AdminPaymentStatus =
      orderStatus === "Completed" &&
      target?.paymentMethod === "Cash on delivery" &&
      paymentStatus === "Unpaid (COD)"
        ? "Paid"
        : paymentStatus;

    if (isAdminAuth) {
      await updateOrderStatus({
        id: target?.rawId || orderId,
        orderStatus,
        paymentStatus: resolvedPayment,
      });
      return;
    }
    updateStore((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? { ...o, orderStatus, paymentStatus: resolvedPayment }
          : o
      ),
    }));
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Orders Management"
        subtitle="Track OTP-verified checkouts, shipping addresses, payment status & order fulfillment."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
      />

      {!hydrated || (isAdminAuth && loadingOrders && !apiOrders) ? (
        <AdminTableSkeleton />
      ) : (
        <OrderTable
          orders={filteredOrders}
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onViewOrder={(order) => setSelectedOrderId(order.id)}
        />
      )}

      {activeOrder && (
        <OrderDetailModal
          order={activeOrder}
          onClose={() => setSelectedOrderId(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}
