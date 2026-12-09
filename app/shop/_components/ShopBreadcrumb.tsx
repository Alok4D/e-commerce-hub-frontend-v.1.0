import React from "react";
import Link from "next/link";

export default function ShopBreadcrumb() {
  return (
    <div
      className="mb-[35px] w-full bg-cover bg-center bg-no-repeat py-[30px] font-poppins"
      style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
          <Link href="/" className="transition-colors hover:text-[#F03333]">
            Home
          </Link>
          <span className="text-[#999999]">&gt;</span>
          <span className="text-[#F03333]">Shop</span>
        </div>
      </div>
    </div>
  );
}
