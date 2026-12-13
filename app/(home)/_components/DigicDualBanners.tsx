import React from "react";
import Link from "next/link";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";
import { splitBannerTwoLines } from "../_lib/storefrontMappers";

const dualBanners = [
  {
    id: "ipad-air",
    title: "iPad Air",
    line1: "$49.91/mo.per month for",
    line2: "12 months",
    image: "/images/digic-banners/ipad-air.jpg",
    href: "/shop",
  },
  {
    id: "airpods-max",
    title: "AirPods Max",
    line1: "$49.91/mo.per month for",
    line2: "12 months",
    image: "/images/digic-banners/airpods-max.jpg",
    href: "/shop",
  },
];

export default function DigicDualBanners({
  banners,
}: {
  banners?: BackendBanner[];
}) {
  const apiDual = (banners || []).filter((b) => b.slot === "dual");
  const items =
    apiDual.length >= 2
      ? apiDual.slice(0, 2).map((b) => {
          const [l1, l2] = splitBannerTwoLines(
            b.subtitle || "$49.91/mo. per month for 12 months"
          );
          return {
            id: b._id || b.key,
            title: b.title,
            line1: l1,
            line2: l2,
            image: b.image,
            href: b.ctaHref || "/shop",
          };
        })
      : dualBanners;

  return (
    <section className="mb-[80px] w-full bg-white font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2">
          {items.map((banner) => (
            <div
              key={banner.id}
              className="group relative overflow-hidden bg-[#f5f5f5]"
            >
              <Link href={banner.href} className="block">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>

              {/* Overlay Content (.bwp-widget-banner.layout-11 .banner-wrapper-infor) */}
              <div className="pointer-events-none absolute left-0 top-1/2 w-full -translate-y-1/2 px-[24px] sm:px-[40px] lg:px-[60px] xl:px-[80px]">
                <h3 className="mb-[5px] text-[22px] font-medium leading-[1.2] text-black sm:text-[26px] xl:mb-[10px] xl:text-[36px]">
                  {banner.title}
                </h3>

                <div className="mb-[12px] text-[13px] leading-[1.5] text-[#636363] xl:mb-[20px]">
                  {banner.line1}
                  <br />
                  {banner.line2}
                </div>

                <Link
                  href={banner.href}
                  className="group/btn pointer-events-auto inline-flex h-[28px] items-center rounded-[15px] bg-white pl-[12px] pr-[6px] text-[12px] font-medium text-black transition-all duration-200 hover:bg-[#F03333] hover:text-white"
                >
                  <span>Shop now</span>
                  <span className="ml-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F03333] text-white transition-all duration-200 group-hover/btn:bg-white group-hover/btn:text-[#F03333]">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
