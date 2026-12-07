import React from "react";
import Link from "next/link";

interface CategoryBreadcrumbProps {
  title: string;
  description: string;
}

export default function CategoryBreadcrumb({
  title,
  description,
}: CategoryBreadcrumbProps) {
  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat py-8 font-poppins"
      style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[13px] text-[#636363]">
          <Link href="/" className="transition-colors hover:text-[#F03333]">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="transition-colors hover:text-[#F03333]">
            Shop
          </Link>
          <span>/</span>
          <span className="font-medium text-black">{title}</span>
        </div>
        <h1 className="mt-1.5 text-[28px] font-medium text-black sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-1 max-w-2xl text-[13px] text-[#636363]">
          {description}
        </p>
      </div>
    </div>
  );
}
