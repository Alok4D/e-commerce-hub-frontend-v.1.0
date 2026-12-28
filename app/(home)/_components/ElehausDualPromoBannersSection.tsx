"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";
import { splitBannerTwoLines } from "../_lib/storefrontMappers";

const FALLBACK_DUAL_BANNERS = [
  {
    id: "smart-tv-pen",
    subtitle: "Get 50% Off",
    titleLine1: "Smart Television",
    titleLine2: "With Pen",
    ctaLabel: "Shop Now",
    image: "/images/elehaus-banners/banner-16.jpg",
    alt: "Smart Television With Pen",
    bgColor: "#534b7a",
    href: "/shop",
  },
  {
    id: "smart-phone-pen-dual",
    subtitle: "Get 50% Off",
    titleLine1: "Smart Phone",
    titleLine2: "With Pen",
    ctaLabel: "Shop Now",
    image: "/images/elehaus-banners/banner-17.jpg",
    alt: "Smart Phone With Pen",
    bgColor: "#8f1523",
    href: "/shop",
  },
];

export default function ElehausDualPromoBannersSection({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const items =
    banners && banners.length > 0
      ? banners.slice(0, 2).map((b) => {
          const [line1, line2] = splitBannerTwoLines(b.title);
          return {
            id: b._id || b.key,
            subtitle: b.subtitle || "Get 50% Off",
            titleLine1: line1 || b.title,
            titleLine2: line2,
            ctaLabel: b.ctaLabel || "Shop Now",
            image: b.image,
            alt: b.title.replace(/\n/g, " "),
            bgColor: b.accentColor || "#534b7a",
            href: b.ctaHref || "/shop",
          };
        })
      : FALLBACK_DUAL_BANNERS;

  return (
    <section
      aria-label="Featured promotional banners"
      className="w-full bg-white pt-[70px] font-work-sans lg:pt-[85px] xl:pt-[100px]"
    >
      <div className="mx-auto max-w-[1780px] px-[15px]">
        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[30px]">
          {items.map((banner) => (
            <div
              key={banner.id}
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
                  width={860}
                  height={357}
                  alt={banner.alt}
                  className="aspect-[860/357] w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.15]"
                />
              </Link>

              {/* Exact Elehaus .product-banner-six-content overlay */}
              <div className="pointer-events-none absolute left-0 top-1/2 z-20 max-w-[60%] -translate-y-1/2 px-[24px] py-[27px] text-center sm:px-[36px] lg:max-w-[58%] xl:px-[60px] 2xl:px-[100px] 2xl:pb-[27px] 2xl:pt-[32px]">
                <h5 className="mb-[6px] text-[14px] font-medium leading-[1.3] text-white sm:text-[16px] xl:mb-[10px]">
                  {banner.subtitle}
                </h5>

                <h2 className="mb-[14px] text-[20px] font-semibold uppercase leading-[1.3] text-white sm:mb-[20px] sm:text-[24px] xl:text-[32px] 2xl:mb-[32px] 2xl:text-[36px] 2xl:leading-[39px]">
                  {banner.titleLine1}
                  {banner.titleLine2 && (
                    <span className="block">{banner.titleLine2}</span>
                  )}
                </h2>

                <Link
                  href={banner.href}
                  className="pointer-events-auto hidden min-h-[34px] items-center justify-center gap-[8px] rounded-[4px] bg-[#e73c17] px-[14px] text-[12px] font-semibold uppercase leading-[34px] text-white no-underline transition-colors duration-300 hover:bg-white hover:text-black sm:inline-flex xl:min-h-[38px] xl:min-w-[130px] xl:text-[14px] xl:leading-[36px]"
                >
                  <span>{banner.ctaLabel}</span>
                  <ArrowRight className="h-[13px] w-[13px]" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
