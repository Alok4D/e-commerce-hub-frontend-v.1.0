import React from "react";
import Link from "next/link";

export default function ShopBreadcrumb() {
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
          <span className="font-medium text-black">Shop</span>
        </div>
        <h1 className="mt-1.5 text-[28px] font-medium text-black sm:text-[32px]">
          Shop
        </h1>
      </div>
    </div>
  );
}
