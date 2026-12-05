"use client";

import React from "react";
import DepartmentsSidebar from "./hero/DepartmentsSidebar";
import HeroSlider from "./hero/HeroSlider";
import CategoryStrip from "./hero/CategoryStrip";
import PromoBanners from "./hero/PromoBanners";

export default function HeroSection() {
  return (
    <section className="w-full bg-[#f5f5f5] pb-5 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row xl:items-stretch">
          <DepartmentsSidebar />

          <div className="flex min-w-0 flex-1 flex-col">
            <HeroSlider />
            <CategoryStrip />
          </div>

          <PromoBanners />
        </div>
      </div>
    </section>
  );
}
