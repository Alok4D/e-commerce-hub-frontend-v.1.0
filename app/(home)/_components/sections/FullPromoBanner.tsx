import React from "react";
import Link from "next/link";

export default function FullPromoBanner() {
  return (
    <section className="w-full bg-white py-4 font-open-sans text-[#333e48]">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="group relative block overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/images/sections/full-banner-1.jpg')" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-10 md:py-9 lg:px-14">
            <h2 className="text-[22px] font-light leading-[1.25] text-[#333e48] sm:text-[28px] lg:text-[32px]">
              SHOP AND <strong className="font-bold">SAVE BIG</strong> ON
              HOTTEST TABLETS
            </h2>

            <div className="shrink-0 rounded-lg bg-[#FED700] px-6 py-2.5 text-[#333e48] transition-transform duration-200 group-hover:scale-[1.02]">
              <em className="block text-[13px] font-light not-italic">
                STARTING AT
              </em>
              <div className="text-[28px] font-bold leading-none sm:text-[32px]">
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
