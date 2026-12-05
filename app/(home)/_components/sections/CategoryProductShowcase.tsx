"use client";

import React, { useState } from "react";
import Link from "next/link";
import DealProductCard from "../deals/DealProductCard";
import { dealsProducts } from "../deals/dealsData";

interface CategoryProductShowcaseProps {
  title: string;
  tabs: string[];
  bannerImage: string;
  bannerAlt: string;
}

export default function CategoryProductShowcase({
  title,
  tabs,
  bannerImage,
  bannerAlt,
}: CategoryProductShowcaseProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const tabIndex = tabs.indexOf(activeTab);

  const visibleProducts = [
    ...dealsProducts.slice(tabIndex % dealsProducts.length),
    ...dealsProducts.slice(0, tabIndex % dealsProducts.length),
  ].slice(0, 5);

  return (
    <section className="w-full bg-white py-6 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        {/* Header with Filter Pills */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#ebebeb]">
          <h3 className="relative pb-2.5 text-[22px] font-normal text-[#333e48] after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#FED700]">
            {title}
          </h3>

          <ul className="flex flex-wrap items-center gap-1 pb-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <li key={tab}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer rounded-full px-4 py-1 text-[14px] transition-all ${
                      isActive
                        ? "border-2 border-[#FED700] font-bold text-[#333e48]"
                        : "border-2 border-transparent text-[#4f5962] hover:text-[#333e48]"
                    }`}
                  >
                    {tab}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Left Side Banner + 5 Product Cards */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
          <Link
            href="/shop"
            className="hidden shrink-0 overflow-hidden lg:block lg:w-[200px]"
          >
            <img
              src={bannerImage}
              alt={bannerAlt}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>

          <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 xl:grid-cols-5">
            {visibleProducts.map((product) => (
              <div
                key={`${activeTab}-${product.id}`}
                className="animate-electro-fade-in-up"
                style={{ animationDuration: "280ms" }}
              >
                <DealProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
