"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Search, Shuffle, Star } from "lucide-react";

/**
 * Exact `arrow-left` glyph extracted from Elehaus's
 * `assets/fonts/Simple-Line-Icons.svg?v=2.4.0` (.icon-arrow-left).
 */
function ElehausArrowLeftIcon({ className = "h-[16px] w-[16px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(0, 960) scale(1, -1)">
        <path d="M752.145 960c8.68457 0 17.5723 -3.43359 24.2373 -10.0986c13.3301 -13.3301 13.3301 -35.1436 0 -48.4736l-456.256 -456.458l449.591 -449.591c13.3301 -13.3301 13.3301 -35.1436 0 -48.4736c-13.3301 -13.33 -35.1426 -13.3301 -48.4727 0l-473.827 473.827 c-13.3301 13.3301 -13.3301 35.1436 0 48.4736l480.492 480.694c6.66504 6.66504 15.5518 10.0986 24.2363 10.0986z" />
      </g>
    </svg>
  );
}

/**
 * Exact `arrow-right` glyph extracted from Elehaus's
 * `assets/fonts/Simple-Line-Icons.svg?v=2.4.0` (.icon-arrow-right).
 */
function ElehausArrowRightIcon({ className = "h-[16px] w-[16px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(0, 960) scale(1, -1)">
        <path d="M271.653 -63.1924c-8.68457 0 -17.5732 3.43262 -24.2383 10.0977c-13.3301 13.3301 -13.3301 35.1436 0 48.4736l456.256 456.458l-449.591 449.591c-13.3301 13.3301 -13.3301 35.1436 0 48.4736c13.3301 13.33 35.1436 13.3301 48.4736 0l473.827 -473.827 c13.3301 -13.3301 13.3301 -35.1426 0 -48.4727l-480.492 -480.694c-6.66504 -6.66504 -15.5518 -10.0986 -24.2363 -10.0986z" />
      </g>
    </svg>
  );
}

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

type DailyTabKey = "audio-video" | "gamming" | "heahphone";

interface StaticDealItem {
  id: string;
  title: string;
  price: string;
  image: string;
  href: string;
}

const DAILY_DEAL_SLIDES: StaticDealItem[] = [
  {
    id: "deal-headphone",
    title: "Headphone Supersonic New Adi-25",
    price: "$256.00",
    image: "/images/elehaus-daily-deals/d3.jpg",
    href: "/shop",
  },
  {
    id: "deal-watch",
    title: "Android Smart Watch New DGT -256",
    price: "$256.00",
    image: "/images/elehaus-daily-deals/d4.jpg",
    href: "/shop",
  },
];

const DAILY_DEAL_TABS: Array<{
  key: DailyTabKey;
  label: string;
  items: StaticDealItem[];
}> = [
  {
    key: "audio-video",
    label: "Audio & Video",
    items: [
      {
        id: "av-1",
        title: "D-Phone Android Latest UI New XP",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p7.jpg",
        href: "/shop",
      },
      {
        id: "av-2",
        title: "Digital Lens Camera HYU-259Xl",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p8.jpg",
        href: "/shop",
      },
      {
        id: "av-3",
        title: "Vivi Movi Box Black HK With Eye Protect",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p9.jpg",
        href: "/shop",
      },
      {
        id: "av-4",
        title: "Bluetooth Speaker Without Cable",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p10.jpg",
        href: "/shop",
      },
      {
        id: "av-5",
        title: "Headphone Supersonic New Adi-25",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p11.jpg",
        href: "/shop",
      },
      {
        id: "av-6",
        title: "Game Triger Finger New Insulated PH-X",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p12.jpg",
        href: "/shop",
      },
    ],
  },
  {
    key: "gamming",
    label: "Gamming",
    items: [
      {
        id: "gm-1",
        title: "Vivi Movi Box Black HK With Eye Protect",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p9.jpg",
        href: "/shop",
      },
      {
        id: "gm-2",
        title: "Bluetooth Speaker Without Cable",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p10.jpg",
        href: "/shop",
      },
      {
        id: "gm-3",
        title: "D-Phone Android Latest UI New XP",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p7.jpg",
        href: "/shop",
      },
      {
        id: "gm-4",
        title: "Digital Lens Camera HYU-259Xl",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p8.jpg",
        href: "/shop",
      },
      {
        id: "gm-5",
        title: "Headphone Supersonic New Adi-25",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p11.jpg",
        href: "/shop",
      },
      {
        id: "gm-6",
        title: "Game Triger Finger New Insulated PH-X",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p12.jpg",
        href: "/shop",
      },
    ],
  },
  {
    key: "heahphone",
    label: "Heahphone",
    items: [
      {
        id: "hp-1",
        title: "Headphone Supersonic New Adi-25",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p11.jpg",
        href: "/shop",
      },
      {
        id: "hp-2",
        title: "Game Triger Finger New Insulated PH-X",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p12.jpg",
        href: "/shop",
      },
      {
        id: "hp-3",
        title: "D-Phone Android Latest UI New XP",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p7.jpg",
        href: "/shop",
      },
      {
        id: "hp-4",
        title: "Digital Lens Camera HYU-259Xl",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p8.jpg",
        href: "/shop",
      },
      {
        id: "hp-5",
        title: "Vivi Movi Box Black HK With Eye Protect",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p9.jpg",
        href: "/shop",
      },
      {
        id: "hp-6",
        title: "Bluetooth Speaker Without Cable",
        price: "$256.00",
        image: "/images/elehaus-daily-deals/p10.jpg",
        href: "/shop",
      },
    ],
  },
];

const INITIAL_COUNTDOWN_SECONDS = 14 * 3600 + 35 * 60 + 48;

export default function ElehausDailyDealsSection() {
  const [activeTab, setActiveTab] = useState<DailyTabKey>("audio-video");
  const [dealSlide, setDealSlide] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const initTimer = setTimeout(
      () => setSecondsLeft(INITIAL_COUNTDOWN_SECONDS),
      0
    );
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_COUNTDOWN_SECONDS));
    }, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, []);

  const currentTab =
    DAILY_DEAL_TABS.find((t) => t.key === activeTab) ?? DAILY_DEAL_TABS[0];

  const totalSlides = DAILY_DEAL_SLIDES.length;
  const activeSlideIndex = dealSlide % totalSlides;

  const handlePrev = () => {
    setDealSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setDealSlide((prev) => (prev + 1) % totalSlides);
  };

  const hrs = Math.floor(secondsLeft / 3600) % 24;
  const min = Math.floor((secondsLeft % 3600) / 60);
  const sec = secondsLeft % 60;

  const countdownUnits = [
    { value: hrs, label: "HRS" },
    { value: min, label: "MIN" },
    { value: sec, label: "SEC" },
  ];

  const renderStars = (sizeClass = "h-[13px] w-[13px]") => (
    <div className="flex items-center gap-[2px] text-[#ff9923]">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={sizeClass} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );

  return (
    <section
      aria-label="Daily Deals"
      className="w-full bg-white py-[80px] font-work-sans text-[#3f3f3f] lg:py-[90px] xl:py-[110px]"
    >
      <div className="mx-auto max-w-[1780px] px-[15px]">
        <div className="grid grid-cols-1 gap-[36px] xl:grid-cols-12 xl:gap-[30px]">
          {/* ================= LEFT: Daily Deals! Slider (.daily-deals-style2) ================= */}
          <div className="xl:col-span-5 2xl:col-span-4">
            <div className="rounded-[3px]">
              {/* Red Header Bar (height ~52px: padding 18px 15px, line-height 1) */}
              <div className="relative z-10 flex items-center justify-between rounded-t-[3px] bg-[#e73c17] px-[24px] py-[17px]">
                <h3 className="m-0 text-[18px] font-medium leading-none text-white 2xl:text-[20px]">
                  Daily Deals!
                </h3>
                <div className="flex items-center gap-[7px]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous daily deal"
                    className="cursor-pointer text-white transition-colors duration-300 hover:text-[#cccccc]"
                  >
                    <ElehausArrowLeftIcon className="h-[16px] w-[16px]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next daily deal"
                    className="cursor-pointer text-white transition-colors duration-300 hover:text-[#cccccc]"
                  >
                    <ElehausArrowRightIcon className="h-[16px] w-[16px]" />
                  </button>
                </div>
              </div>

              {/* Bordered Carousel Body (Horizontal Side-by-Side Layout) */}
              <div className="overflow-hidden rounded-b-[3px] border-2 border-t-0 border-[#e73c17] bg-white">
                <div
                  className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{
                    transform: `translate3d(-${activeSlideIndex * 100}%, 0, 0)`,
                  }}
                >
                  {DAILY_DEAL_SLIDES.map((deal) => (
                    <div
                      key={deal.id}
                      className="group relative flex w-full shrink-0 flex-col items-center sm:flex-row"
                    >
                      {/* Floating Hover Actions (.product-item-action) */}
                      <div className="absolute right-[12px] top-[12px] z-20 flex flex-col gap-[6px]">
                        <button
                          type="button"
                          aria-label="Add to wishlist"
                          className="flex h-[36px] w-[36px] -translate-y-2 cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <Heart className="h-[15px] w-[15px]" strokeWidth={1.8} />
                        </button>
                        <button
                          type="button"
                          aria-label="Compare"
                          className="flex h-[36px] w-[36px] -translate-y-2 cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 delay-75 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <Shuffle className="h-[15px] w-[15px]" strokeWidth={1.8} />
                        </button>
                        <button
                          type="button"
                          aria-label="Quick view"
                          className="flex h-[36px] w-[36px] -translate-y-2 cursor-pointer items-center justify-center rounded-full border border-[#eaebec] bg-[#f0f2f5] text-black opacity-0 transition-all duration-300 delay-150 hover:border-[#e73c17] hover:bg-[#e73c17] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <Search className="h-[15px] w-[15px]" strokeWidth={1.8} />
                        </button>
                      </div>

                      {/* Left Side: Countdown + Info (exact Elehaus 251x313, padding 50px 0 50px 40px) */}
                      <div className="w-full min-w-0 px-[20px] pb-[16px] pt-[30px] sm:flex-1 sm:py-[40px] sm:pl-[30px] sm:pr-0 2xl:py-[50px] 2xl:pl-[40px] 2xl:pr-0">
                        {/* Double-Ring Countdown (.countdown1: outer 50x50, inner ::before 40x40) */}
                        <div className="mb-[24px] flex items-center justify-center gap-[14px] sm:justify-start 2xl:gap-[18px]">
                          {countdownUnits.map((unit) => (
                            <div key={unit.label} className="text-center">
                              <span className="relative mb-[8px] flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-[#e73c17] text-[18px] font-medium leading-none text-black before:absolute before:inset-[3px] before:h-[40px] before:w-[40px] before:rounded-full before:border before:border-[#e2e2e2] before:content-['']">
                                {unit.value}
                              </span>
                              <span className="block text-[13px] font-semibold uppercase leading-none text-black 2xl:text-[14px]">
                                {unit.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        <h5 className="mb-[7px] text-[16px] font-medium leading-[1.5625] text-[#353535]">
                          <Link
                            href={deal.href}
                            className="inline-block transition-colors duration-200 hover:text-[#e73c17]"
                          >
                            {deal.title}
                          </Link>
                        </h5>

                        <div className="relative pr-[60px]">
                          <div className="mb-[17px] font-poppins text-[18px] font-medium leading-none text-[#e73c17]">
                            {deal.price}
                          </div>

                          {renderStars("h-[14px] w-[14px]")}

                          <Link
                            href={deal.href}
                            aria-label="Add to cart"
                            className="absolute right-0 top-[calc(50%+6px)] flex h-[40px] w-[60px] -translate-y-1/2 items-center justify-center rounded-[30px] border-2 border-[#f0f2f5] bg-transparent px-[6px] py-[1px] text-[#4a4a4a] transition-all duration-300 hover:bg-[#f0f2f5] hover:text-[#e73c17]"
                          >
                            <ElehausHandbagIcon className="h-[21px] w-[21px]" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Side: Product Image (exact Elehaus 308x328, flush zero padding) */}
                      <Link
                        href={deal.href}
                        className="flex w-[260px] shrink-0 items-center justify-center overflow-hidden p-0 sm:w-[250px] md:w-[308px] xl:w-[220px] 2xl:h-[328px] 2xl:w-[308px]"
                      >
                        <img
                          src={deal.image}
                          alt={deal.title}
                          width={308}
                          height={328}
                          className="h-auto w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[1.03] 2xl:h-[328px] 2xl:w-[308px]"
                        />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT: Tabbed 3x2 Product List (.product-tab3-content) ================= */}
          <div className="xl:col-span-7 2xl:col-span-8">
            <div className="product-tab3-content">
              {/* Grey Rounded Tab Header Bar */}
              <ul
                role="tablist"
                aria-label="Daily Deals categories"
                className="mb-[36px] flex flex-wrap items-center justify-center gap-x-[24px] rounded-t-[5px] bg-[#f0f2f5] px-[12px] sm:gap-x-[54px] lg:mb-[50px]"
              >
                {DAILY_DEAL_TABS.map((tab) => {
                  const isActive = tab.key === activeTab;
                  return (
                    <li key={tab.key}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.key)}
                        className={`cursor-pointer border-b-2 bg-transparent pb-[13px] pt-[12px] text-[15px] font-medium transition-all duration-300 sm:text-[18px] ${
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

              {/* 3x2 Grid Matching Screenshot */}
              <div
                key={activeTab}
                className="grid animate-[electroFadeInUp_0.3s_ease-out_forwards] grid-cols-1 gap-x-[16px] gap-y-[30px] sm:grid-cols-2 lg:gap-y-[38px] xl:grid-cols-3"
              >
                {currentTab.items.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-center bg-white"
                  >
                    <Link
                      href={item.href}
                      className="flex h-[96px] w-[96px] shrink-0 items-center justify-center overflow-hidden bg-white p-[4px] 2xl:h-[107px] 2xl:w-[107px]"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        width={107}
                        height={107}
                        className="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[1.05]"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 pl-[14px] pr-[10px] 2xl:pl-[18px] 2xl:pr-[18px]">
                      <h5 className="mb-[8px] text-[14px] font-medium leading-[1.45] text-[#353535] 2xl:text-[15px]">
                        <Link
                          href={item.href}
                          className="line-clamp-2 transition-colors duration-200 hover:text-[#e73c17]"
                        >
                          {item.title}
                        </Link>
                      </h5>

                      <div className="relative pr-[50px] 2xl:pr-[58px]">
                        <div className="mb-[12px] font-poppins text-[15px] font-medium leading-none text-[#e73c17] 2xl:text-[17px]">
                          {item.price}
                        </div>

                        {renderStars("h-[12px] w-[12px]")}

                        <Link
                          href={item.href}
                          aria-label="Add to cart"
                          className="absolute right-0 top-[calc(50%+7px)] flex h-[32px] w-[45px] -translate-y-1/2 items-center justify-center rounded-[30px] border-2 border-[#f0f2f5] bg-transparent px-[6px] py-[1px] text-[#4a4a4a] transition-all duration-300 hover:bg-[#f0f2f5] hover:text-[#e73c17] 2xl:h-[40px] 2xl:w-[60px]"
                        >
                          <ElehausHandbagIcon className="h-[17px] w-[17px] 2xl:h-[21px] 2xl:w-[21px]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
