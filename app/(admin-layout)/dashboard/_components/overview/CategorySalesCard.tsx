import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AdminCategory, AdminProduct } from "../../_lib/adminTypes";

interface CategorySalesCardProps {
  categories: AdminCategory[];
  products: AdminProduct[];
}

export default function CategorySalesCard({
  categories,
  products,
}: CategorySalesCardProps) {
  const totalAssignments = Math.max(
    products.reduce((sum, p) => sum + p.categoryIds.length, 0),
    1
  );

  const ranked = categories
    .map((cat) => {
      const linkedProducts = products.filter((p) =>
        p.categoryIds.includes(cat.id)
      );
      const count = linkedProducts.length;
      const pct = Math.round((count / totalAssignments) * 100);
      return {
        id: cat.id,
        name: cat.name,
        count,
        pct,
        subCount: cat.subcategories.length,
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <div className="flex h-full flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-6">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] pb-4">
          <div>
            <h2 className="text-[16px] font-semibold text-black">
              Multi-Category Catalog Share
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#636363]">
              Products can belong to multiple categories simultaneously
            </p>
          </div>
          <Link
            href="/dashboard/categories"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F03333] hover:underline"
          >
            <span>Manage</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 space-y-4">
          {ranked.map((item, idx) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-black">{item.name}</span>
                  <span className="text-[11px] text-[#888888]">
                    ({item.subCount} sub)
                  </span>
                </div>
                <span className="text-[12.5px] font-medium text-[#636363]">
                  {item.count} {item.count === 1 ? "item" : "items"} &middot;{" "}
                  <strong className="text-black">{item.pct}%</strong>
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#f3f3f3]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === 0 ? "bg-[#F03333]" : "bg-black"
                  }`}
                  style={{ width: `${Math.max(item.pct, 6)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-[4px] border border-[#ebebeb] bg-[#f8f9fa] px-3.5 py-2.5 text-[12px] text-[#636363]">
        Multi-category placements help products appear across{" "}
        <span className="font-medium text-black">Shop</span>,{" "}
        <span className="font-medium text-black">Mega Menu</span> &amp;{" "}
        <span className="font-medium text-black">Home Tabs</span>.
      </div>
    </div>
  );
}
