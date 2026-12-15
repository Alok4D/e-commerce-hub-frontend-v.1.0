"use client";

import React from "react";
import { X, MapPin, CreditCard, CheckCircle2 } from "lucide-react";
import type {
  AdminOrder,
  AdminOrderStatus,
  AdminPaymentStatus,
} from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface OrderDetailModalProps {
  order: AdminOrder;
  onClose: () => void;
  onUpdateStatus: (
    orderId: string,
    orderStatus: AdminOrderStatus,
    paymentStatus: AdminPaymentStatus
  ) => void;
}

const TIMELINE_STEPS: AdminOrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Completed",
];

export default function OrderDetailModal({
  order,
  onClose,
  onUpdateStatus,
}: OrderDetailModalProps) {
  const currentStepIdx = TIMELINE_STEPS.indexOf(order.orderStatus);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-[6px] border border-[#ebebeb] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ebebeb] px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[18px] font-semibold text-black">
              Order #{order.id}
            </h2>
            <StatusBadge label={order.orderStatus} />
            <StatusBadge label={order.paymentStatus} />
            {order.otpVerified && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                OTP Verified
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Tracking Timeline */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-4">
            <p className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#636363]">
              Storefront Tracking Progress
            </p>
            {order.orderStatus === "Cancelled" ? (
              <p className="text-[13px] font-semibold text-[#F03333]">
                This order has been cancelled.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {TIMELINE_STEPS.map((step, idx) => {
                  const done = idx <= currentStepIdx;
                  return (
                    <div key={step} className="flex flex-col items-start gap-1">
                      <div
                        className={`h-1.5 w-full rounded-full ${
                          done ? "bg-[#F03333]" : "bg-[#e4e4e4]"
                        }`}
                      />
                      <div className="flex items-center gap-1 text-[11.5px] font-medium">
                        {done && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#F03333]" />
                        )}
                        <span className={done ? "text-black" : "text-[#888888]"}>
                          {step}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Customer & Shipping */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[6px] border border-[#ebebeb] p-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
                <MapPin className="h-4 w-4 text-[#F03333]" />
                <span>Customer &amp; Delivery Address</span>
              </div>
              <div className="mt-3 space-y-1 text-[13px] text-[#555555]">
                <p className="font-semibold text-black">
                  {order.customerName}
                </p>
                <p>{order.customerEmail}</p>
                <p>{order.customerPhone}</p>
                <p className="pt-1 text-black">
                  {order.shippingAddress.streetAddress},{" "}
                  {order.shippingAddress.upazila}
                </p>
                <p>
                  {order.shippingAddress.district},{" "}
                  {order.shippingAddress.division}
                </p>
                {order.orderNotes && (
                  <p className="mt-2 rounded border border-[#ebebeb] bg-[#fafafa] p-2 text-[12px] text-[#444444]">
                    <strong className="text-black">Order Note:</strong>{" "}
                    {order.orderNotes}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-[6px] border border-[#ebebeb] p-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
                <CreditCard className="h-4 w-4 text-[#F03333]" />
                <span>Status &amp; Payment Controls</span>
              </div>

              <div className="mt-3 space-y-3">
                <div>
                  <label className="mb-1 block text-[11.5px] font-medium text-[#636363]">
                    Order Status
                  </label>
                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      onUpdateStatus(
                        order.id,
                        e.target.value as AdminOrderStatus,
                        order.paymentStatus
                      )
                    }
                    className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-medium text-[#636363]">
                    Payment Status ({order.paymentMethod})
                  </label>
                  <select
                    value={order.paymentStatus}
                    onChange={(e) =>
                      onUpdateStatus(
                        order.id,
                        order.orderStatus,
                        e.target.value as AdminPaymentStatus
                      )
                    }
                    className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Unpaid (COD)">Unpaid (COD)</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                    <option value="Refunded">Refunded</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white">
            <div className="border-b border-[#f0f0f0] px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
              Ordered Items ({order.items.length})
            </div>
            <div className="divide-y divide-[#f2f2f2]">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-11 w-11 shrink-0 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-contain p-1"
                    />
                    <div>
                      <p className="text-[13.5px] font-medium text-black">
                        {item.title}
                      </p>
                      <p className="text-[11.5px] text-[#767676]">
                        {item.categoriesLabel} &middot; Qty: {item.qty}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-black">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 border-t border-[#ebebeb] bg-[#fafafa] px-4 py-3 text-[13px]">
              <div className="flex justify-between text-[#636363]">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#636363]">
                <span>Shipping ({order.shippingMethod})</span>
                <span>${order.shippingCost.toFixed(2)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-[#F03333]">
                  <span>Discount ({order.couponCode})</span>
                  <span>-${order.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#e9e9e9] pt-2 text-[15px] font-semibold text-black">
                <span>Grand Total</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
