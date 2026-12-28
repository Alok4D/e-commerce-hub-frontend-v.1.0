"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";
import { splitBannerTwoLines } from "../_lib/storefrontMappers";

const FALLBACK_PROMO_BANNERS = [
  {
    id: "smart-watch-android",
    subtitle: "Sparing Sales Coming",
    titleLine1: "Smart Watch",
    titleLine2: "Android",
    ctaLabel: "Shop Now",
    image: "/images/elehaus-banners/banner-13.jpg",
    alt: "Smart Watch Android",
    bgColor: "#646bc2",
    href: "/shop",
  },
  {
    id: "new-smart-phone-touch",
    subtitle: "Sparing Sales Coming",
    titleLine1: "New Smart Phone",
    titleLine2: "With Touch",
    ctaLabel: "Shop Now",
    image: "/images/elehaus-banners/banner-14.jpg",
    alt: "New Smart Phone With Touch",
    bgColor: "#111111",
    href: "/shop",
  },
  {
    id: "smart-phone-pen",
    subtitle: "Sparing Sales Coming",
    titleLine1: "Smart Phone",
    titleLine2: "With Pen",
    ctaLabel: "Shop Now",
    image: "/images/elehaus-banners/banner-15.jpg",
    alt: "Smart Phone With Pen",
    bgColor: "#646bc2",
    href: "/shop",
  },
];

export default function ElehausPromoBannersSection({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const items =
    banners && banners.length > 0
      ? banners.slice(0, 3).map((b) => {
          const [line1, line2] = splitBannerTwoLines(b.title);
          return {
            id: b._id || b.key,
            subtitle: b.subtitle || "Sparing Sales Coming",
            titleLine1: line1 || b.title,
            titleLine2: line2,
            ctaLabel: b.ctaLabel || "Shop Now",
            image: b.image,
            alt: b.title.replace(/\n/g, " "),
            bgColor: b.accentColor || "#646bc2",
            href: b.ctaHref || "/shop",
          };
        })
      : FALLBACK_PROMO_BANNERS;

  return (
    <section
      aria-label="Promotional banners"
      className="w-full bg-white pb-[70px] font-work-sans lg:pb-[90px] xl:pb-[100px]"
    >
      <div className="mx-auto max-w-[1780px] px-[15px]">
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 xl:grid-cols-3">
          {items.map((banner, index) => (
            <div
              key={banner.id}
              className={
                index === 2
                  ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)] xl:col-span-1 xl:mx-0 xl:w-full"
                  : ""
              }
            >
              <div
                style={{ backgroundColor: banner.bgColor }}
                className="group relative z-[1] overflow-hidden before:pointer-events-none before:absolute before:left-[-280px] before:top-[-50%] before:z-10 before:h-[200%] before:w-[80px] before:rotate-[35deg] before:bg-white/[0.09] before:transition-all before:duration-[2000ms] before:ease-[cubic-bezier(0.19,1,0.22,1)] before:content-[''] after:pointer-events-none after:absolute after:left-[180%] after:top-[-50%] after:z-10 after:h-[200%] after:w-[80px] after:rotate-[35deg] after:bg-white/[0.09] after:transition-all after:duration-[2000ms] after:ease-[cubic-bezier(0.19,1,0.22,1)] after:content-[''] hover:before:left-[180%] hover:after:left-[-280px]"
              >
                <Link
                  href={banner.href}
                  aria-label={`${banner.titleLine1} ${banner.titleLine2}`.trim()}
                  className="block"
                >
                  <img
                    src={banner.image}
                    width={566}
                    height={330}
                    alt={banner.alt}
                    className="aspect-[566/330] w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.15]"
                  />
                </Link>

                {/* Exact Elehaus .product-banner-five-content overlay */}
                <div className="pointer-events-none absolute left-0 top-1/2 z-20 max-w-[60%] -translate-y-1/2 px-[15px] py-[27px] text-center sm:max-w-[56%] sm:px-[24px] xl:px-[40px] xl:pb-[27px] xl:pt-[32px]">
                  <h5 className="mb-[6px] text-[14px] font-medium leading-[1.3] text-white xl:mb-[8px] xl:text-[16px]">
                    {banner.subtitle}
                  </h5>

                  <h2 className="mb-[8px] text-[22px] font-semibold leading-[1.2] text-white sm:text-[24px] md:text-[26px] xl:mb-[21px] xl:text-[30px]">
                    {banner.titleLine1}
                    {banner.titleLine2 && (
                      <span className="block">{banner.titleLine2}</span>
                    )}
                  </h2>

                  <Link
                    href={banner.href}
                    className="pointer-events-auto inline-flex items-center gap-[6px] text-[12px] font-semibold uppercase tracking-[0.02em] text-white no-underline transition-colors duration-300 hover:text-[#e73c17] xl:text-[14px]"
                  >
                    <span>{banner.ctaLabel}</span>
                    <ArrowRight
                      className="h-[12px] w-[12px] transition-transform duration-300 group-hover:translate-x-[2px]"
                      strokeWidth={2.4}
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
