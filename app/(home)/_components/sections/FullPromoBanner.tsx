import React from "react";
import Link from "next/link";

export default function FullPromoBanner() {
  return (
    <section className="w-full bg-white py-4 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="group relative block bg-cover bg-right bg-no-repeat md:bg-[length:100%_auto] md:bg-top"
          style={{ backgroundImage: "url('/images/sections/full-banner-1.jpg')" }}
        >
          <div className="flex w-full flex-wrap items-center gap-4 px-6 pb-6 pt-8 md:flex-nowrap md:px-[56px] md:pb-[24px] md:pt-[56px]">
            <h2 className="text-[22px] font-light leading-[1.2] text-[#333e48] sm:text-[28px] lg:text-[32px]">
              SHOP AND <strong className="font-bold">SAVE BIG</strong> ON
              HOTTEST TABLETS
            </h2>

            <div className="shrink-0 rounded-lg bg-[#FED700] px-6 py-2 text-[#333e48] transition-transform duration-200 group-hover:scale-[1.02] md:ml-8">
              <em className="block text-[13px] font-light not-italic">
                STARTING AT
              </em>
              <div className="text-[28px] font-bold leading-none sm:text-[30px]">
                <sup className="text-[16px] font-bold">$</sup>79
                <sup className="text-[16px] font-bold">99</sup>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
