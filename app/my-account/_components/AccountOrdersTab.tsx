"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Truck } from "lucide-react";
import { AccountOrder, OrderDeliveryStatus } from "./myAccountData";

interface AccountOrdersTabProps {
  orders: AccountOrder[];
  customerEmail?: string;
  onCancelOrder: (orderId: string) => void;
  onReorder?: (order: AccountOrder) => void;
}

const STATUS_BADGE_MAP: Record<OrderDeliveryStatus, string> = {
  Pending: "border-[#e4e4e4] bg-[#fafafa] text-black",
  Processing: "border-black bg-black text-white",
  Shipped: "border-[#0062bd] bg-blue-50 text-[#0062bd]",
  Completed: "border-[#e4e4e4] bg-[#f4f4f4] text-black",
  Cancelled: "border-[#F03333] bg-[#F03333] text-white",
};

export default function AccountOrdersTab({
  orders,
  customerEmail,
  onCancelOrder,
  onReorder,
}: AccountOrdersTabProps) {
  const [selectedOrder, setSelectedOrder] = useState<AccountOrder | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#ebebeb] pb-4">
        <h2 className="text-[22px] font-semibold text-black">My Orders</h2>
        <p className="mt-1 text-[13.5px] text-[#636363]">
          View your order IDs, product details, payment status, track shipments,
          or cancel pending orders.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e9e9e9] bg-[#fafafa] p-6 text-[14px]">
          <span>No order has been made yet.</span>
          <Link
            href="/shop"
            className="bg-black px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#e9e9e9] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#e9e9e9] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.05em] text-black">
                <th className="px-4 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Product Information</th>
                <th className="px-4 py-3.5">Order Date</th>
                <th className="px-4 py-3.5">Total Amount</th>
                <th className="px-4 py-3.5">Payment Status</th>
                <th className="px-4 py-3.5">Order Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              {orders.map((order) => {
                const canCancel =
                  order.orderStatus === "Pending" ||
                  order.orderStatus === "Processing";
                const firstProduct = order.products[0];

                return (
                  <tr key={order.id} className="hover:bg-[#fafafa]">
                    <td className="px-4 py-4 font-semibold text-black">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="cursor-pointer transition-colors hover:text-[#F03333]"
                      >
                        {order.id}
                      </button>
                    </td>

                    <td className="px-4 py-4">
                      {firstProduct ? (
                        <div className="flex items-center gap-3">
                          <Link
                            href={firstProduct.href || "/shop"}
                            className="h-12 w-12 shrink-0 bg-[#f4f4f4]"
                          >
                            <img
                              src={firstProduct.image}
                              alt={firstProduct.title}
                              className="h-full w-full object-contain"
                            />
                          </Link>
                          <div className="min-w-0">
                            <Link
                              href={firstProduct.href || "/shop"}
                              className="line-clamp-1 font-medium text-black transition-colors hover:text-[#F03333]"
                            >
                              {firstProduct.title}
                            </Link>
                            <div className="text-[11.5px] text-[#999999]">
                              {order.products.length > 1
                                ? `+${order.products.length - 1} more item`
                                : `Qty: ${firstProduct.qty}`}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[12px] text-[#999999]">
                          No items
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-[#636363]">{order.date}</td>

                    <td className="px-4 py-4 font-semibold text-black">
                      {order.totalAmount}
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-block border border-[#e4e4e4] bg-white px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.03em] text-black">
                        {order.paymentStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-block border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.03em] ${
                          STATUS_BADGE_MAP[order.orderStatus]
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/track-order?orderId=${encodeURIComponent(order.id.replace(/^#/, ""))}&email=${encodeURIComponent(customerEmail || "")}`}
                          className="inline-flex items-center gap-1 bg-black px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#F03333]"
                        >
                          <Truck className="h-3 w-3" />
                          <span>Track</span>
                        </Link>

                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(order.id)}
                            className="cursor-pointer border border-[#e4e4e4] bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.04em] text-[#F03333] transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Cancel Order Confirmation Dialog */}
      {confirmCancelId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[420px] border border-[#e9e9e9] bg-white p-6 shadow-xl">
            <h3 className="text-[17px] font-semibold text-black">
              Cancel Order {confirmCancelId}?
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#636363]">
              Are you sure you want to cancel this order? Cancelled orders
              cannot be restored.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmCancelId(null)}
                className="h-[40px] cursor-pointer border border-[#e4e4e4] bg-white px-5 text-[12px] font-medium uppercase tracking-[0.05em] text-[#636363] hover:border-black hover:text-black"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={() => {
                  onCancelOrder(confirmCancelId);
                  setConfirmCancelId(null);
                  if (selectedOrder?.id === confirmCancelId) {
                    setSelectedOrder(null);
                  }
                }}
                className="h-[40px] cursor-pointer bg-[#F03333] px-5 text-[12px] font-medium uppercase tracking-[0.05em] text-white hover:bg-black"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Panel */}
      {selectedOrder && (
        <div className="border border-[#e9e9e9] bg-[#fafafa] p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#e9e9e9] pb-3">
            <h3 className="text-[16px] font-semibold text-black">
              Order {selectedOrder.id} Summary
            </h3>
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close order details"
              className="cursor-pointer p-1 text-[#636363] hover:text-[#F03333]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 border-b border-[#e9e9e9] pb-4 text-[13.5px]">
            {selectedOrder.products.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3"
              >
                  <div className="flex items-center gap-3">
                    <Link
                      href={item.href || "/shop"}
                      className="h-11 w-11 shrink-0 border border-[#e9e9e9] bg-white p-1"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </Link>
                    <Link
                      href={item.href || "/shop"}
                      className="font-medium text-black transition-colors hover:text-[#F03333]"
                    >
                      {item.title}{" "}
                      <span className="font-normal text-[#888888]">
                        × {item.qty}
                      </span>
                    </Link>
                  </div>
                <span className="font-semibold text-black">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#636363]">
            <span>
              Payment:{" "}
              <strong className="text-black">
                {selectedOrder.paymentStatus}
              </strong>{" "}
              | Delivery:{" "}
              <strong className="text-black">
                {selectedOrder.shippingMethod}
              </strong>
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {onReorder && (
                <button
                  type="button"
                  onClick={() => onReorder(selectedOrder)}
                  className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-[#F03333]"
                >
                  Re-order Items
                </button>
              )}
              <Link
                href={`/track-order?orderId=${encodeURIComponent(selectedOrder.id.replace(/^#/, ""))}&email=${encodeURIComponent(customerEmail || "")}`}
                className="font-medium text-[#F03333] underline underline-offset-2 hover:text-black"
              >
                Track Shipment
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
