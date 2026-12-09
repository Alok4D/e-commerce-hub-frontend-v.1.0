"use client";

import React, { useState } from "react";
import { ProductDetailData } from "./productLookup";

interface ProductTabsProps {
  product: ProductDetailData;
}

const tabs = [
  { id: "description", label: "Description" },
  { id: "additional", label: "Additional information" },
  { id: "reviews", label: "Reviews" },
  { id: "more", label: "More Products" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");

  return (
    <div className="mt-14 font-poppins text-[13px] text-[#636363]">
      {/* Tab Headers */}
      <div className="flex flex-wrap justify-center gap-6 border-b border-[#ebebeb]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const label =
            tab.id === "reviews"
              ? `${tab.label} (${product.reviews})`
              : tab.label;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative cursor-pointer pb-3.5 text-[16px] font-medium transition-colors ${
                isActive
                  ? "text-black after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#F03333]"
                  : "text-[#888888] hover:text-black"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="py-8 leading-[1.8]">
        {activeTab === "description" && (
          <div className="mx-auto max-w-4xl space-y-4">
            <p>
              {product.title} is crafted with precision engineering and sleek
              everyday usability. Built to deliver consistent performance,
              fast connectivity, and lasting durability for home, office, and
              travel.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              {product.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "additional" && (
          <div className="mx-auto max-w-3xl">
            <table className="w-full border-collapse border border-[#ebebeb]">
              <tbody>
                <tr className="border-b border-[#ebebeb]">
                  <th className="w-1/3 bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Brand
                  </th>
                  <td className="px-4 py-3">{product.brand}</td>
                </tr>
                <tr className="border-b border-[#ebebeb]">
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Category
                  </th>
                  <td className="px-4 py-3">{product.category}</td>
                </tr>
                <tr className="border-b border-[#ebebeb]">
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    SKU
                  </th>
                  <td className="px-4 py-3">{product.sku}</td>
                </tr>
                <tr>
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Warranty
                  </th>
                  <td className="px-4 py-3">1 Year Official Warranty</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[14px]">
              There are {product.reviews} customer review(s) for{" "}
              <strong className="text-black">{product.title}</strong>.
            </p>
          </div>
        )}

        {activeTab === "more" && (
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[14px]">
              More products from <strong className="text-black">{product.vendor}</strong> are available in the{" "}
              <span className="text-[#F03333]">{product.category}</span> section below.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
