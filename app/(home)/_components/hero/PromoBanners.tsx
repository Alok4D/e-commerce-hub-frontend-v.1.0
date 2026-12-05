import React from "react";
import Link from "next/link";
import { promoBanners } from "./heroData";

export default function PromoBanners() {
  return (
    <div className="grid w-full shrink-0 grid-cols-1 bg-white md:grid-cols-3 xl:h-[516px] xl:w-[240px] xl:grid-cols-1 xl:grid-rows-3">
      {promoBanners.map((banner, index) => (
        <Link
          key={banner.id}
          href={banner.href}
          className={`group relative flex min-h-[168px] items-center overflow-hidden border-t border-[#ebebeb] bg-white px-5 py-5 transition-shadow hover:z-10 hover:shadow-[0_0_20px_rgba(0,0,0,0.08)] xl:h-full xl:border-l ${
            index === 0 ? "xl:border-t-0" : ""
          }`}
        >
          <div className="relative z-10 w-[68%]">
            <div className="text-[17px] font-light leading-[1.3] tracking-[-0.01em] text-[#333e48]">
              CATCH BIG <strong className="font-bold">DEALS</strong> ON THE CAMERAS
            </div>
            <div className="mt-3 inline-flex items-center gap-2 text-[14px] font-bold text-[#333e48]">
              <span>Shop now</span>
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#FED700] text-[#333e48] transition-transform group-hover:translate-x-0.5">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </div>
          </div>

          <img
            src={banner.image}
            alt={banner.alt}
            className="pointer-events-none absolute -bottom-2 -right-3 h-[118px] w-[118px] -rotate-12 object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>
      ))}
    </div>
  );
}
