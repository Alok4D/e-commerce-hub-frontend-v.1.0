"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Truck } from "lucide-react";
import { AccountOrder, OrderDeliveryStatus } from "./myAccountData";

interface AccountOrdersTabProps {
  orders: AccountOrder[];
  onCancelOrder: (orderId: string) => void;
}

const STATUS_BADGE_MAP: Record<OrderDeliveryStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Processing: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-[#F03333]",
};

export default function AccountOrdersTab({
  orders,
  onCancelOrder,
}: AccountOrdersTabProps) {
  const [selectedOrder, setSelectedOrder] = useState<AccountOrder | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#ebebeb] pb-4">
        <h2 className="text-[20px] font-semibold text-black">My Orders</h2>
        <p className="mt-0.5 text-[13px] text-[#636363]">
          View your order history, payment status, track shipments, or cancel
          pending orders.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-6 text-[14px]">
          <span>No order has been made yet.</span>
          <Link
            href="/shop"
            className="rounded-[4px] bg-black px-5 py-2.5 text-[12px] font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#F03333]"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[12px] font-semibold uppercase tracking-wide text-black">
                <th className="px-4 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Product Information</th>
                <th className="px-4 py-3.5">Order Date</th>
                <th className="px-4 py-3.5">Total Amount</th>
                <th className="px-4 py-3.5">Payment Status</th>
                <th className="px-4 py-3.5">Order Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebebeb]">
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
                        className="cursor-pointer hover:text-[#F03333]"
                      >
                        {order.id}
                      </button>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={firstProduct.image}
                          alt={firstProduct.title}
                          className="h-11 w-11 shrink-0 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                        />
                        <div className="min-w-0">
                          <div className="line-clamp-1 font-medium text-black">
                            {firstProduct.title}
                          </div>
                          <div className="text-[11.5px] text-[#767676]">
                            {order.products.length > 1
                              ? `+${order.products.length - 1} more item`
                              : `Qty: ${firstProduct.qty}`}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-[#636363]">{order.date}</td>

                    <td className="px-4 py-4 font-semibold text-black">
                      {order.totalAmount}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-block rounded-[4px] px-2.5 py-0.5 text-[11.5px] font-medium ${
                          order.paymentStatus === "Paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-[#f5f5f5] text-[#636363]"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${
                          STATUS_BADGE_MAP[order.orderStatus]
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href="/track-order"
                          className="inline-flex items-center gap-1 rounded-[4px] border border-black bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-black transition-colors hover:bg-black hover:text-white"
                        >
                          <Truck className="h-3 w-3" />
                          <span>Track</span>
                        </Link>

                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(order.id)}
                            className="cursor-pointer rounded-[4px] border border-[#F03333] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#F03333] transition-colors hover:bg-[#F03333] hover:text-white"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-[420px] rounded-[6px] bg-white p-6 shadow-xl">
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
                className="h-[40px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-5 text-[12.5px] font-medium text-[#636363] hover:border-black hover:text-black"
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
                className="h-[40px] cursor-pointer rounded-[4px] bg-[#F03333] px-5 text-[12.5px] font-medium text-white hover:bg-black"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Panel */}
      {selectedOrder && (
        <div className="rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#ebebeb] pb-3">
            <h3 className="text-[16px] font-semibold text-black">
              Order {selectedOrder.id} Summary
            </h3>
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close order details"
              className="cursor-pointer p-1 text-[#636363] hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 border-b border-[#ebebeb] pb-4 text-[13.5px]">
            {selectedOrder.products.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-10 w-10 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                  />
                  <span className="font-medium text-black">
                    {item.title}{" "}
                    <span className="font-normal text-[#636363]">
                      × {item.qty}
                    </span>
                  </span>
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
            <Link
              href="/track-order"
              className="font-medium text-[#F03333] underline underline-offset-2 hover:text-black"
            >
              Track Shipment
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
