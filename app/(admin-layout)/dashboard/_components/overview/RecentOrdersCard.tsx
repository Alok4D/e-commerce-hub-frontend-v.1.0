import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AdminOrder } from "../../_lib/adminTypes";
import StatusBadge from "../StatusBadge";

interface RecentOrdersCardProps {
  orders: AdminOrder[];
}

export default function RecentOrdersCard({ orders }: RecentOrdersCardProps) {
  const recent = orders.slice(0, 5);

  return (
    <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
      <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] pb-4">
        <div>
          <h2 className="text-[16px] font-semibold text-black">
            Recent Store Orders
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#636363]">
            Latest customer checkouts across Electro storefront
          </p>
        </div>
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F03333] hover:underline"
        >
          <span>View All Orders</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#f0f0f0] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              <th className="py-2.5 pr-3">Order</th>
              <th className="py-2.5 pr-3">Customer</th>
              <th className="py-2.5 pr-3">Payment</th>
              <th className="py-2.5 pr-3">Status</th>
              <th className="py-2.5 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f5f5f5] text-[13px]">
            {recent.map((order) => (
              <tr key={order.id} className="hover:bg-[#fafafa]">
                <td className="py-3 pr-3 font-medium text-black">
                  <Link
                    href="/dashboard/orders"
                    className="hover:text-[#F03333]"
                  >
                    #{order.id}
                  </Link>
                  <div className="text-[11px] text-[#888888]">
                    {order.createdAt}
                  </div>
                </td>
                <td className="py-3 pr-3">
                  <div className="font-medium text-black">
                    {order.customerName}
                  </div>
                  <div className="text-[11.5px] text-[#767676]">
                    {order.shippingAddress.district},{" "}
                    {order.shippingAddress.division}
                  </div>
                </td>
                <td className="py-3 pr-3">
                  <StatusBadge label={order.paymentStatus} />
                </td>
                <td className="py-3 pr-3">
                  <StatusBadge label={order.orderStatus} />
                </td>
                <td className="py-3 text-right font-semibold text-black">
                  ${order.totalAmount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
