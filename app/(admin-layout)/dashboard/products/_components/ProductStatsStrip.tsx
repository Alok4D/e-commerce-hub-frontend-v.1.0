import React from "react";
import type { AdminProduct } from "../../_lib/adminTypes";

interface ProductStatsStripProps {
  products: AdminProduct[];
}

export default function ProductStatsStrip({
  products,
}: ProductStatsStripProps) {
  const published = products.filter((p) => p.status === "published").length;
  const pendingApproval = products.filter((p) => p.status === "pending_approval").length;
  const inStock = products.filter((p) => p.stock > 0).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const hot = products.filter((p) => p.isHot).length;

  const cards = [
    { label: "Total Products", value: products.length, accent: "text-black" },
    { label: "Published", value: published, accent: "text-emerald-700" },
    { label: "Pending Approval", value: pendingApproval, accent: "text-amber-700" },
    { label: "In Stock", value: inStock, accent: "text-black" },
    { label: "Out Of Stock", value: outOfStock, accent: "text-[#F03333]" },
    { label: "Hot Badges", value: hot, accent: "text-black" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {cards.map((item) => (
        <div
          key={item.label}
          className="rounded-[6px] border border-[#ebebeb] bg-white px-4 py-3.5"
        >
          <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#767676]">
            {item.label}
          </p>
          <p className={`mt-1 text-[22px] font-semibold ${item.accent}`}>
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
