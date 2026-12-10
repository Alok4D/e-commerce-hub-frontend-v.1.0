"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { AccountOrder } from "./myAccountData";

interface AccountOrdersTabProps {
  orders: AccountOrder[];
}

export default function AccountOrdersTab({ orders }: AccountOrdersTabProps) {
  const [selectedOrder, setSelectedOrder] = useState<AccountOrder | null>(null);

  if (orders.length === 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#f03333] bg-[#f5f5f5] p-5 text-[14px]">
        <span>No order has been made yet.</span>
        <Link
          href="/shop"
          className="bg-black px-5 py-2 text-[12px] font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#f03333]"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto border border-[#ebebeb]">
        <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#f5f5f5] text-[12px] font-semibold uppercase tracking-wide text-black">
              <th className="px-4 py-3.5">Order</th>
              <th className="px-4 py-3.5">Date</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Total</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebebeb]">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-[#fafafa]">
                <td className="px-4 py-3.5 font-medium text-[#f03333]">
                  {order.id}
                </td>
                <td className="px-4 py-3.5 text-[#636363]">{order.date}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${
                      order.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 font-medium text-black">
                  {order.total}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="cursor-pointer bg-[#f03333] px-3.5 py-1.5 text-[11.5px] font-bold uppercase text-white transition-colors hover:bg-black"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Inline Order Details Drawer */}
      {selectedOrder && (
        <div className="border border-[#ebebeb] bg-[#fafafa] p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#ebebeb] pb-3">
            <h3 className="text-[16px] font-semibold text-black">
              Order {selectedOrder.id} Details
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

          <p className="mb-4 text-[13px] text-[#636363]">
            Order <strong className="text-black">{selectedOrder.id}</strong> was
            placed on{" "}
            <strong className="text-black">{selectedOrder.date}</strong> and is
            currently{" "}
            <strong className="text-black">{selectedOrder.status}</strong>.
          </p>

          <div className="space-y-2 border-y border-[#ebebeb] py-3 text-[13.5px]">
            {selectedOrder.items.map((item) => (
              <div key={item.name} className="flex justify-between">
                <span className="text-black">
                  {item.name}{" "}
                  <strong className="font-medium text-[#636363]">
                    × {item.qty}
                  </strong>
                </span>
                <span className="font-medium text-black">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <span>
              Shipping: <strong className="text-black">{selectedOrder.shippingMethod}</strong> | Payment:{" "}
              <strong className="text-black">{selectedOrder.paymentMethod}</strong>
            </span>
            <Link
              href="/track-order"
              className="font-medium text-[#f03333] underline underline-offset-2 hover:text-black"
            >
              Track Order
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
