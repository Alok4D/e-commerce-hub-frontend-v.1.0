"use client";

import { Search, Eye } from "lucide-react";
import type { AdminOrder, AdminOrderStatus } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface OrderTableProps {
  orders: AdminOrder[];
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: "All" | AdminOrderStatus;
  onStatusFilterChange: (val: "All" | AdminOrderStatus) => void;
  onViewOrder: (order: AdminOrder) => void;
}

const ORDER_TABS: Array<"All" | AdminOrderStatus> = [
  "All",
  "Pending",
  "Processing",
  "Shipped",
  "Completed",
  "Cancelled",
];

export default function OrderTable({
  orders,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onViewOrder,
}: OrderTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 rounded-[6px] border border-[#ebebeb] bg-white p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {ORDER_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onStatusFilterChange(tab)}
                className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-[#e4e4e4] bg-[#fafafa] text-[#636363] hover:border-black hover:text-black"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Order ID, name, phone..."
            className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] pl-9 pr-3 text-[13px] text-black focus:border-black focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-[13.5px] text-[#767676]"
                >
                  No orders found for the selected filter.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#fafafa]">
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-black">
                      #{order.id}
                    </span>
                    <div className="text-[11px] text-[#767676]">
                      {order.createdAt}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-black">
                      {order.customerName}
                    </div>
                    <div className="text-[11.5px] text-[#767676]">
                      {order.customerPhone} &middot;{" "}
                      {order.shippingAddress.district}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="relative flex shrink-0 items-center">
                        <img
                          src={
                            order.items[0]?.image ||
                            "/images/shop/cat-accessories.jpg"
                          }
                          alt={order.items[0]?.title || "Ordered product"}
                          onError={(e) => {
                            e.currentTarget.src =
                              "/images/shop/cat-accessories.jpg";
                          }}
                          className="h-10 w-10 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-contain p-0.5"
                        />
                        {order.items.length > 1 && (
                          <span className=" -bottom-1 -right-1 absolute flex h-4 min-w-[16px] items-center justify-center rounded-full bg-black px-1 text-[9.5px] font-semibold text-white">
                            +{order.items.length - 1}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-black">
                          {order.items.reduce((sum, i) => sum + i.qty, 0)} item(s)
                        </div>
                        <div className="max-w-[180px] truncate text-[11px] text-[#767676]">
                          {order.items.map((i) => i.title).join(", ")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="mb-1 text-[11.5px] text-[#636363]">
                      {order.paymentMethod}
                    </div>
                    <StatusBadge label={order.paymentStatus} />
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge label={order.orderStatus} />
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-black">
                    ${order.totalAmount.toFixed(2)}
                    {order.couponCode && (
                      <div className="text-[10.5px] font-normal text-[#F03333]">
                        Coupon: {order.couponCode}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onViewOrder(order)}
                      className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[11.5px] font-medium text-black hover:border-black hover:bg-black hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
