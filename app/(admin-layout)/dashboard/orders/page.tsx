"use client";

import React, { useMemo, useState } from "react";
import { useAdminStore } from "../_lib/useAdminStore";
import type {
  AdminOrder,
  AdminOrderStatus,
  AdminPaymentStatus,
} from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import OrderTable from "./_components/OrderTable";
import OrderDetailModal from "./_components/OrderDetailModal";

export default function OrdersPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | AdminOrderStatus>(
    "All"
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.orders.filter((o) => {
      if (statusFilter !== "All" && o.orderStatus !== statusFilter) {
        return false;
      }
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
  }, [data.orders, search, statusFilter]);

  const activeOrder: AdminOrder | null =
    data.orders.find((o) => o.id === selectedOrderId) ?? null;

  const handleUpdateStatus = (
    orderId: string,
    orderStatus: AdminOrderStatus,
    paymentStatus: AdminPaymentStatus
  ) => {
    updateStore((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, orderStatus, paymentStatus } : o
      ),
    }));
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Orders Management"
        subtitle="Track checkouts, BD division/district addresses, payment status & order fulfillment."
        onResetDemo={resetDemoData}
      />

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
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
