"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Search, Shuffle, Star } from "lucide-react";

type BestsellerTabKey = "audio-video" | "gamming" | "heahphone";
type BadgeType = "sale" | "new" | "sold-out" | "hot";

interface StaticBestsellerItem {
  id: string;
  title: string;
  price: string;
  image: string;
  badgeLabel: string;
  badgeType: BadgeType;
  href: string;
}

const BADGE_BG: Record<BadgeType, string> = {
  sale: "bg-[#e73c17]",
  "sold-out": "bg-[#e73c17]",
  new: "bg-[#12a05c]",
  hot: "bg-[#ff9900]",
};

/**
 * Exact `handbag` (U+E035) glyph extracted from Elehaus's
 * `assets/fonts/Simple-Line-Icons.svg?v=2.4.0` (.icon-handbag).
 */
function ElehausHandbagIcon({ className = "h-[21px] w-[21px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(0, 960) scale(1, -1)">
        <path d="M1022.74 17.3604l-83.4072 503.777c-7.44043 65.3115 -66.9766 118.432 -132.721 118.432h-70.6562v85.2803c0 130.16 -92.8477 236.032 -222.976 236.032c-130.096 0 -224.943 -105.872 -224.943 -236.032v-85.2803h-76.6719 c-65.7441 0 -125.28 -53.1201 -132.528 -117.056l-77.2803 -504.16c-2.97559 -26.5596 2.22461 -47.5039 15.4082 -62.2881c12.4316 -13.9043 30.5273 -20.9766 53.7432 -20.9766h873.568c32.9121 0 51.7764 13.2158 61.8408 24.3203 c9.21582 10.208 19.6475 28.1436 16.623 57.9512zM352.049 724.865c0 94.8477 66.127 172.031 160.943 172.031c94.816 0 158.977 -77.1836 158.977 -172.031v-85.2803h-319.92zM947.168 -0.446289l-872.498 -0.449219c-5.50391 0 -11.0078 2.94434 -9.71191 10.6885 l77.248 504.096c3.83984 33.4404 35.5039 61.6807 69.1523 61.6807h76.6885v-72.9277c-19.0723 -11.0723 -32.0479 -31.4883 -32.0479 -55.1367c0 -35.3438 28.6562 -64 64 -64s64 28.6562 64 64c0 23.6162 -12.9277 44 -31.9521 55.0879v72.9922h319.904v-72.9922 c-19.0078 -11.0879 -31.9521 -31.4883 -31.9521 -55.0879c0 -35.3438 28.6562 -64 64 -64s64 28.6562 64 64c0 23.6484 -12.9756 44.0645 -32.0479 55.1523v72.9277h70.6562c33.6641 0 65.3125 -28.2559 69.4082 -63.4395l83.3438 -503.28 c0.400391 -4.0957 -2.81543 -9.31152 -12.1914 -9.31152z" />
      </g>
    </svg>
  );
}

const CATALOG: Record<string, Omit<StaticBestsellerItem, "id">> = {
  b7: {
    title: "Game Triger Finger New Insulated PH-X",
    price: "$256.00",
    image: "/images/elehaus-bestseller/b7.jpg",
    badgeLabel: "-10%",
    badgeType: "sale",
    href: "/shop",
  },
  b8: {
    title: "Headphone Supersonic Pew Adi -25",
    price: "$258.00",
    image: "/images/elehaus-bestseller/b8.jpg",
    badgeLabel: "New",
    badgeType: "new",
    href: "/shop",
  },
  b9: {
    title: "Bluetooth Speaker New Without Cable",
    price: "$268.00",
    image: "/images/elehaus-bestseller/b9.jpg",
    badgeLabel: "Sold Out",
    badgeType: "sold-out",
    href: "/shop",
  },
  b10: {
    title: "Game Triger Finger New Insulated PH-X",
    price: "$298.00",
    image: "/images/elehaus-bestseller/b10.jpg",
    badgeLabel: "HOT",
    badgeType: "hot",
    href: "/shop",
  },
  b11: {
    title: "Android Television Super New DGT -256",
    price: "$260.00",
    image: "/images/elehaus-bestseller/b11.jpg",
    badgeLabel: "-10%",
    badgeType: "sale",
    href: "/shop",
  },
  b5: {
    title: "Game Triger Finger New Insulated PH-X",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b5.jpg",
    badgeLabel: "New",
    badgeType: "new",
    href: "/shop",
  },
  b12: {
    title: "Android Television Super New DGT -256",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b12.jpg",
    badgeLabel: "-10%",
    badgeType: "sale",
    href: "/shop",
  },
  b2: {
    title: "Android Tablet 8.1 Mini Old - 256Gj",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b2.jpg",
    badgeLabel: "New",
    badgeType: "new",
    href: "/shop",
  },
  b3: {
    title: "Headphone Supersonic Pew Adi -25",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b3.jpg",
    badgeLabel: "Sold Out",
    badgeType: "sold-out",
    href: "/shop",
  },
  b13: {
    title: "Bluetooth Speaker New Without Cable",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b13.jpg",
    badgeLabel: "HOT",
    badgeType: "hot",
    href: "/shop",
  },
  b14: {
    title: "Game Triger Finger New Insulated PH-X",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b14.jpg",
    badgeLabel: "-10%",
    badgeType: "sale",
    href: "/shop",
  },
  b15: {
    title: "Android Television Super New DGT -256",
    price: "$265.00",
    image: "/images/elehaus-bestseller/b15.jpg",
    badgeLabel: "New",
    badgeType: "new",
    href: "/shop",
  },
};

const pickItems = (tab: BestsellerTabKey, keys: string[]): StaticBestsellerItem[] =>
  keys.map((k, idx) => ({ id: `${tab}-${k}-${idx}`, ...CATALOG[k] }));

const BESTSELLER_TABS: Array<{
  key: BestsellerTabKey;
  label: string;
  items: StaticBestsellerItem[];
}> = [
  {
    key: "audio-video",
    label: "Audio & Video",
    items: pickItems("audio-video", [
      "b7",
      "b8",
      "b9",
      "b10",
      "b11",
      "b5",
      "b12",
      "b2",
      "b3",
      "b13",
      "b14",
      "b15",
    ]),
  },
  {
    key: "gamming",
    label: "Gamming",
    items: pickItems("gamming", [
      "b11",
      "b15",
      "b7",
      "b8",
      "b9",
      "b10",
      "b5",
      "b12",
      "b2",
      "b3",
      "b13",
      "b14",
    ]),
  },
  {
    key: "heahphone",
    label: "Heahphone",
    items: pickItems("heahphone", [
      "b10",
      "b11",
      "b7",
      "b8",
      "b9",
      "b5",
      "b12",
      "b2",
      "b3",
      "b13",
      "b14",
      "b15",
    ]),
  },
];

export default function ElehausBestsellerProductsSection() {
  const [activeTab, setActiveTab] = useState<BestsellerTabKey>("audio-video");

  const currentTab =
    BESTSELLER_TABS.find((t) => t.key === activeTab) ?? BESTSELLER_TABS[0];

  return (
    <section
      aria-label="Bestseller Products"
      className="w-full bg-white pb-[40px] pt-[32px] font-work-sans text-[#3f3f3f] lg:pb-[50px] lg:pt-[42px] xl:pb-[60px] xl:pt-[52px]"
    >
      <div className="mx-auto max-w-[1780px] px-[15px]">
        {/* Exact Elehaus Heading + Negative-Margin Right-Aligned Tabs */}
        <h2 className="-mt-2 mb-[32px] text-center text-[24px] font-semibold leading-[1.2] text-[#222222] lg:text-left xl:text-[30px]">
          Bestseller Products!
        </h2>

        <div className="product-tab-content">
          <ul
            role="tablist"
            aria-label="Bestseller Products categories"
            className="mb-[30px] mt-0 flex flex-wrap items-center justify-center border-b-2 border-[#f0f2f5] md:mb-[36px] lg:-mt-[60px] lg:justify-end"
          >
            {BESTSELLER_TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <li
                  key={tab.key}
                  className="mx-[8px] first:ml-0 last:mr-0 sm:mx-[29px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`-mb-[2px] cursor-pointer border-b-2 pb-[10px] text-[15px] font-medium transition-all duration-300 md:pb-[15px] md:text-[18px] ${
                      isActive
                        ? "border-[#e73c17] text-black"
                        : "border-transparent text-[#646464] hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* 6x2 Bordered Grid (.product-two-items) */}
          <div
            key={activeTab}
            className="grid animate-[electroFadeInUp_0.3s_ease-out_forwards] grid-cols-1 border-b border-r border-[#f0f2f5] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6"
          >
            {currentTab.items.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col overflow-hidden border-l border-t border-[#f0f2f5] bg-white"
              >
                {/* Badge (.badges.rounded-0) */}
                <span
                  className={`absolute left-[10px] top-[10px] z-10 inline-block min-w-[45px] px-[8px] text-center font-work-sans text-[12px] font-medium uppercase leading-[18px] text-white ${BADGE_BG[item.badgeType]}`}
                >
                  {item.badgeLabel}
                </span>

                {/* Floating Hover Actions (.product-item-action: 36x126 at right 15px top 12px) */}
                <div className="absolute right-[15px] top-[12px] z-20 flex flex-col">
                  <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="invisible my-[3px] flex h-[36px] w-[36px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 hover:text-[#e73c17] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Heart className="h-[15px] w-[15px]" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    aria-label="Compare"
                    className="invisible my-[3px] flex h-[36px] w-[36px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 delay-75 hover:text-[#e73c17] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Shuffle className="h-[15px] w-[15px]" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    aria-label="Quick view"
                    className="invisible my-[3px] flex h-[36px] w-[36px] -translate-y-[15px] cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 delay-150 hover:text-[#e73c17] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Search className="h-[15px] w-[15px]" strokeWidth={1.8} />
                  </button>
                </div>

                {/* Product Image (290x248) */}
                <Link
                  href={item.href}
                  className="block overflow-hidden bg-white"
                >
                  <img
                    src={item.image}
                    width={290}
                    height={248}
                    alt={item.title}
                    className="aspect-[290/248] w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
                  />
                </Link>

                {/* Product Info (.product-item-info: exact padding 0 30px 40px, height ~151px) */}
                <div className="flex flex-1 flex-col px-[20px] pb-[34px] pt-0 xl:px-[30px] xl:pb-[40px] xl:pt-0">
                  <h5 className="mb-[7px] text-[15px] font-medium leading-[1.5625] text-[#353535] xl:text-[16px]">
                    <Link
                      href={item.href}
                      className="line-clamp-2 transition-colors duration-200 hover:text-[#e73c17]"
                    >
                      {item.title}
                    </Link>
                  </h5>

                  <div className="relative mt-auto pr-[60px]">
                    <div className="mb-[17px] font-poppins text-[16px] font-medium leading-none text-[#e73c17] xl:text-[18px]">
                      {item.price}
                    </div>

                    <div className="flex items-center gap-[2px] text-[#ff9923]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-[13px] w-[13px]"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ))}
                    </div>

                    <Link
                      href={item.href}
                      aria-label="Add to cart"
                      className="absolute right-0 top-[calc(50%+6px)] flex h-[34px] w-[48px] -translate-y-1/2 items-center justify-center rounded-[30px] border-2 border-[#f0f2f5] bg-transparent px-[6px] py-[1px] text-[#4a4a4a] transition-all duration-300 hover:bg-[#f0f2f5] hover:text-[#e73c17] sm:h-[40px] sm:w-[60px]"
                    >
                      <ElehausHandbagIcon className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
