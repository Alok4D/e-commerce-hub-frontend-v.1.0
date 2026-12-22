"use client";

import React, { useMemo, useState } from "react";
import { Search, Eye, X } from "lucide-react";
import {
  type VendorOrderRecord,
  useGetVendorOrdersQuery,
  useUpdateVendorOrderStatusMutation,
} from "@/lib/feature/vendor/vendorApi";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

const ORDER_TABS = [
  "All",
  "Pending",
  "Processing",
  "Shipped",
  "Completed",
  "Cancelled",
] as const;

export default function VendorOrdersPage() {
  const { data: res, isLoading } = useGetVendorOrdersQuery();
  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateVendorOrderStatusMutation();

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<VendorOrderRecord | null>(
    null
  );

  const orders = useMemo(() => res?.data || [], [res]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "All" && o.vendorOrderStatus !== statusFilter) {
        return false;
      }
      if (
        q &&
        !o.orderNumber.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q) &&
        !o.customerPhone.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  const handleStatusChange = async (
    orderId: string,
    nextStatus: "Processing" | "Shipped" | "Completed"
  ) => {
    await updateOrderStatus({ id: orderId, orderStatus: nextStatus }).unwrap();
    if (selectedOrder && selectedOrder._id === orderId) {
      setSelectedOrder({ ...selectedOrder, vendorOrderStatus: nextStatus });
    }
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="My Store Orders"
        subtitle="Manage fulfillment for orders containing your products and view net earnings after commission."
      />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[#ebebeb] bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {ORDER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`cursor-pointer rounded-[4px] px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                statusFilter === tab
                  ? "bg-black text-white"
                  : "border border-[#e4e4e4] bg-white text-[#636363] hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Order ID, name, phone..."
            className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] pl-9 pr-3 text-[12.5px] text-black outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-[13px] text-[#767676]">
            Loading orders...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-[13px] text-[#767676]">
            No orders found for this filter.
          </div>
        ) : (
          <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11px] font-semibold uppercase tracking-[0.05em] text-black">
                <th className="px-4 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Your Items</th>
                <th className="px-4 py-3.5">Gross / Net</th>
                <th className="px-4 py-3.5">Payment</th>
                <th className="px-4 py-3.5">Fulfillment</th>
                <th className="px-4 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              {filtered.map((o) => {
                const first = o.items[0];
                return (
                  <tr key={o._id} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-3.5 font-semibold text-black">
                      #{o.orderNumber}
                      <p className="text-[11px] font-normal text-[#888888]">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-black">{o.customerName}</p>
                      <p className="text-[11.5px] text-[#767676]">
                        {o.customerPhone} · {o.shippingAddress?.district}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      {first && (
                        <div className="flex items-center gap-2.5">
                          <img
                            src={first.image}
                            alt={first.title}
                            className="h-10 w-10 shrink-0 rounded border border-[#ebebeb] object-contain p-0.5"
                          />
                          <div className="min-w-0">
                            <p className="max-w-[190px] truncate font-medium text-black">
                              {first.title}
                            </p>
                            <p className="text-[11px] text-[#888888]">
                              {o.items.length > 1
                                ? `+${o.items.length - 1} more item`
                                : `Qty: ${first.qty}`}
                            </p>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-black">
                        ${o.vendorNet.toFixed(2)} net
                      </p>
                      <p className="text-[11px] text-[#767676]">
                        ${o.vendorSubtotal.toFixed(2)} − ${o.vendorCommission.toFixed(2)} fee
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-[11.5px] text-[#636363]">
                        {o.paymentMethod}
                      </p>
                      <StatusBadge label={o.paymentStatus} />
                    </td>
                    <td className="px-4 py-3.5">
                      {o.vendorOrderStatus === "Cancelled" ||
                      o.vendorOrderStatus === "Completed" ? (
                        <StatusBadge label={o.vendorOrderStatus} />
                      ) : (
                        <select
                          disabled={isUpdating}
                          value={o.vendorOrderStatus}
                          onChange={(e) =>
                            void handleStatusChange(
                              o._id,
                              e.target.value as "Processing" | "Shipped" | "Completed"
                            )
                          }
                          className="h-[34px] rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 text-[12px] font-medium text-black focus:border-black focus:outline-none"
                        >
                          <option value="Pending" disabled>
                            Pending
                          </option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Completed">Completed</option>
                        </select>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(o)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11.5px] font-medium text-black hover:border-black"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#ebebeb] pb-4">
              <div>
                <h2 className="text-[18px] font-semibold text-black">
                  Order #{selectedOrder.orderNumber}
                </h2>
                <p className="text-[12px] text-[#767676]">
                  Placed on{" "}
                  {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="cursor-pointer rounded p-1 text-[#767676] hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded border border-[#ebebeb] bg-[#fafafa] p-4 text-[13px]">
                <p className="text-[11px] font-semibold uppercase text-[#767676]">
                  Shipping Address
                </p>
                <p className="mt-1.5 font-semibold text-black">
                  {selectedOrder.customerName}
                </p>
                <p>{selectedOrder.customerPhone}</p>
                <p className="mt-1">
                  {selectedOrder.shippingAddress.streetAddress},{" "}
                  {selectedOrder.shippingAddress.upazila}
                </p>
                <p>
                  {selectedOrder.shippingAddress.district},{" "}
                  {selectedOrder.shippingAddress.division}
                </p>
              </div>

              <div className="rounded border border-[#ebebeb] bg-[#fafafa] p-4 text-[13px]">
                <p className="text-[11px] font-semibold uppercase text-[#767676]">
                  Your Earnings Breakdown
                </p>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between">
                    <span>Gross Items Total</span>
                    <span className="font-medium text-black">
                      ${selectedOrder.vendorSubtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#F03333]">
                    <span>Platform Commission</span>
                    <span>-${selectedOrder.vendorCommission.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#e5e5e5] pt-1.5 font-semibold text-black">
                    <span>Net Vendor Credit</span>
                    <span className="text-[#16a34a]">
                      ${selectedOrder.vendorNet.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 divide-y divide-[#f2f2f2] rounded border border-[#ebebeb]">
              {selectedOrder.items.map((item) => (
                <div
                  key={`${item.product}-${item.title}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-11 w-11 rounded border border-[#ebebeb] object-contain p-0.5"
                    />
                    <div>
                      <p className="font-medium text-black">{item.title}</p>
                      <p className="text-[11.5px] text-[#767676]">
                        Qty: {item.qty} × ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-black">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
