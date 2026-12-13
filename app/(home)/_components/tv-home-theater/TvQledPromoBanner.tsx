import React from "react";
import Link from "next/link";
import type { BackendBanner } from "@/lib/feature/catalog/catalogApi";
import { splitBannerTwoLines } from "../../_lib/storefrontMappers";

export default function TvQledPromoBanner({
  banner,
}: {
  banner?: BackendBanner;
}) {
  const bgImage = banner?.image || "/images/tv-home-theater/qled-banner.jpg";
  const kicker = banner?.accentWord || "Qled";
  const [line1, line2] = splitBannerTwoLines(
    banner?.title || "Reality in\nscreen resolution"
  );
  const subtitle =
    banner?.subtitle || "Real 8K resolution with Quantum Processor 8K";
  const href = banner?.ctaHref || "/shop";
  const ctaLabel = banner?.ctaLabel || "Shop now";

  return (
    <div className="group relative flex min-h-[520px] w-full flex-col items-center overflow-hidden px-[15px] pb-[230px] text-center lg:min-h-full lg:pb-[40px]">
      {/* Background Overlay Image (.elementor-element-4a2925d > .elementor-element-populated > .elementor-background-overlay) */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-300 group-hover:contrast-75"
        style={{
          backgroundImage: `url('${bgImage}')`,
        }}
      />

      {/* Overlay Typography & CTA (5011581, 8047d09, 9c1fe68, 5a91953) */}
      <div className="relative z-10 flex flex-col items-center">
        <h2 className="mt-[60px] mb-[10px] text-[40px] font-medium uppercase leading-[1.1] text-white">
          {kicker}
        </h2>

        <h3 className="mb-[8px] text-[23px] font-medium leading-[25px] text-white xl:text-[30px] xl:leading-[35px]">
          {line1}
          {line2 && (
            <>
              {" "}
              <br />
              {line2}
            </>
          )}
        </h3>

        <p className="mb-[18px] text-[13px] leading-[1.5] text-white">
          {subtitle}
        </p>

        {/* Exact .btn-style-1 Shop now button */}
        <Link
          href={href}
          className="group/btn inline-flex h-[28px] items-center rounded-[20px] bg-white pl-[10px] pr-[6px] text-[12px] font-medium leading-[28px] text-black transition-all duration-200 hover:bg-[#F03333] hover:text-white"
        >
          <span>{ctaLabel}</span>
          <span className="ml-[5px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F03333] text-white transition-all duration-200 group-hover/btn:bg-white group-hover/btn:text-[#F03333]">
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
  );
}
