import React from "react";
import Link from "next/link";

export default function BottomPromoBanners() {
  return (
    <section className="w-full bg-white py-5 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="bg-[#f4f4f4] lg:col-span-8">
            <Link
              href="/shop"
              className="grid h-full grid-cols-1 items-center gap-4 px-6 py-6 md:grid-cols-2 md:px-10 md:py-0"
            >
              <div>
                <h2 className="max-w-[270px] text-[22px] font-normal leading-[1.2] text-[#333e48] lg:text-[28px]">
                  G9 Laptops with Ultra 4K HD Display
                </h2>
                <p className="mt-2 text-[15px] font-light text-[#333e48] lg:text-[18px]">
                  and the fastest Intel Core i7 processor ever
                </p>
                <div className="mt-3 leading-none">
                  <span className="mr-2 text-[15px] font-light lg:text-[18px]">
                    from
                  </span>
                  <span className="text-[32px] font-semibold lg:text-[44px]">
                    <sup className="text-[20px]">$</sup>399
                  </span>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/images/sections/bottom-banner-1.jpg"
                  alt="G9 Laptops"
                  className="max-h-[240px] w-auto object-contain"
                />
              </div>
            </Link>
          </div>

          <div className="lg:col-span-4">
            <Link
              href="/shop"
              className="block h-full overflow-hidden transition-opacity hover:opacity-95"
            >
              <img
                src="/images/sections/bottom-banner-3.jpg"
                alt="Promo deal"
                className="h-full w-full object-cover"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
