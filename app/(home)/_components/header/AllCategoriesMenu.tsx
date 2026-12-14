"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, ArrowRight } from "lucide-react";

interface FlyoutColumn {
  title: string;
  shopAllHref: string;
  links: { label: string; href: string }[];
}

interface CategoryMenuItem {
  label: string;
  href: string;
  icon: string;
  flyout?: [FlyoutColumn, FlyoutColumn];
}

const FLYOUT_BANNERS = [
  {
    title: "Headphones",
    href: "/category/headphone",
    image: "/images/mega-menu/menu-01.png",
  },
  {
    title: "TV & Audio",
    href: "/category/television",
    image: "/images/mega-menu/menu-02.png",
  },
  {
    title: "Computers",
    href: "/category/computer-laptop",
    image: "/images/mega-menu/menu-03.png",
  },
];

const ALL_CATEGORIES_ITEMS: CategoryMenuItem[] = [
  {
    label: "Laptops & Mac",
    href: "/category/computer-laptop",
    icon: "/images/mega-menu/icons/01.png",
    flyout: [
      {
        title: "Laptop And Mac",
        shopAllHref: "/category/computer-laptop",
        links: [
          { label: "Networking & Internet Devices", href: "/category/computer-laptop" },
          { label: "Laptops, Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/computer-laptop" },
          { label: "Computer Accessories", href: "/category/accessories" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
      {
        title: "Audio & Video",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Headphones & Speakers", href: "/category/headphone" },
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
    ],
  },
  {
    label: "Mobile & Tablet",
    href: "/category/mobile-tablet",
    icon: "/images/mega-menu/icons/02.png",
    flyout: [
      {
        title: "Laptop And Computer",
        shopAllHref: "/category/mobile-tablet",
        links: [
          { label: "Networking & Internet Devices", href: "/category/mobile-tablet" },
          { label: "Laptops, Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Printers & Ink", href: "/category/accessories" },
          { label: "Smartphones & 5G Phones", href: "/category/mobile-tablet" },
          { label: "Tablet Accessories", href: "/category/mobile-tablet" },
        ],
      },
      {
        title: "Audio & Video",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Headphones & Speakers", href: "/category/headphone" },
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
        ],
      },
    ],
  },
  {
    label: "Home Devices",
    href: "/category/accessories",
    icon: "/images/mega-menu/icons/03.png",
    flyout: [
      {
        title: "Home Devices",
        shopAllHref: "/category/accessories",
        links: [
          { label: "Internet Devices", href: "/category/accessories" },
          { label: "Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Networking", href: "/category/accessories" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
      {
        title: "Audio",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
    ],
  },
  {
    label: "Software",
    href: "/category/computer-laptop",
    icon: "/images/mega-menu/icons/04.png",
  },
  {
    label: "TV & Audio",
    href: "/category/television",
    icon: "/images/mega-menu/icons/05.png",
  },
  {
    label: "Sports & Fitness",
    href: "/category/accessories",
    icon: "/images/mega-menu/icons/06.png",
  },
  {
    label: "Games & Toys",
    href: "/category/game-video",
    icon: "/images/mega-menu/icons/07.png",
    flyout: [
      {
        title: "Games & Toys",
        shopAllHref: "/category/game-video",
        links: [
          { label: "Internet Devices", href: "/category/game-video" },
          { label: "Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Networking", href: "/category/game-video" },
          { label: "Software", href: "/category/game-video" },
        ],
      },
      {
        title: "Audio",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
          { label: "Gaming Headsets", href: "/category/headphone" },
        ],
      },
    ],
  },
  {
    label: "Video Cameras",
    href: "/category/digital-cameras",
    icon: "/images/mega-menu/icons/08.png",
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    icon: "/images/mega-menu/icons/09.png",
    flyout: [
      {
        title: "Accessories",
        shopAllHref: "/category/accessories",
        links: [
          { label: "Internet Devices", href: "/category/accessories" },
          { label: "Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Networking", href: "/category/accessories" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
      {
        title: "Audio",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
    ],
  },
  {
    label: "Security",
    href: "/category/accessories",
    icon: "/images/mega-menu/icons/10.png",
    flyout: [
      {
        title: "Security",
        shopAllHref: "/category/accessories",
        links: [
          { label: "Internet Devices", href: "/category/accessories" },
          { label: "Desktops & Monitors", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Networking", href: "/category/accessories" },
          { label: "Software", href: "/category/computer-laptop" },
        ],
      },
      {
        title: "Audio",
        shopAllHref: "/category/audio-video",
        links: [
          { label: "Home Entertainment Systems", href: "/category/audio-video" },
          { label: "MP3 & Media Players", href: "/category/audio-video" },
          { label: "Software", href: "/category/computer-laptop" },
          { label: "Hard Drives & Memory Cards", href: "/category/accessories" },
          { label: "Networking", href: "/category/accessories" },
        ],
      },
    ],
  },
];

export default function AllCategoriesMenu() {
  const [open, setOpen] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
        setHoveredLabel(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeFlyoutItem =
    ALL_CATEGORIES_ITEMS.find(
      (item) => item.label === hoveredLabel && Boolean(item.flyout)
    ) ?? null;

  return (
    <div
      className="group/dept relative z-30 shrink-0 font-poppins"
      ref={menuRef}
      onMouseLeave={() => setHoveredLabel(null)}
    >
      {/* Trigger Button with Exact Digic 22px/13px/29px Red 3-Bar Icon */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="relative z-20 flex h-[50px] w-[220px] cursor-pointer items-center bg-white pr-4 text-[14px] font-medium text-black transition-colors hover:text-[#F03333] sm:w-[245px] lg:w-[255px]"
      >
        {/* Exact Digic .categories-vertical-menu .widget-title i (top: 22px, mid: 13px, bottom: 29px) */}
        <span
          aria-hidden="true"
          className="relative mr-[22px] inline-flex h-[14px] w-[29px] shrink-0 flex-col justify-between"
        >
          <span className="block h-[2px] w-[22px] bg-[#f03333]" />
          <span className="block h-[2px] w-[13px] bg-[#f03333]" />
          <span className="block h-[2px] w-[29px] bg-[#f03333]" />
        </span>

        <span>All Departments</span>

        <ChevronDown
          className={`ml-[6px] h-3.5 w-3.5 text-[#333333] transition-transform duration-300 ease-in-out group-hover/dept:rotate-180 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Main Vertical Dropdown */}
      <div
        className={`absolute left-0 top-full z-10 w-[265px] transition-all duration-200 ease-out ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 group-hover/dept:visible group-hover/dept:translate-y-0 group-hover/dept:opacity-100"
        }`}
      >
        <ul className="w-[265px] rounded-b-[8px] border border-[#dcdcdc] border-t-2 border-t-[#F03333] bg-white text-black shadow-2xl">
          {ALL_CATEGORIES_ITEMS.map((item, idx) => {
            const isLast = idx === ALL_CATEGORIES_ITEMS.length - 1;
            const isActiveRow = hoveredLabel === item.label;
            return (
              <li
                key={item.label}
                onMouseEnter={() =>
                  setHoveredLabel(item.flyout ? item.label : null)
                }
              >
                <Link
                  href={item.href}
                  onClick={() => {
                    setOpen(false);
                    setHoveredLabel(null);
                  }}
                  className={`flex h-[50px] items-center justify-between px-[24px] text-[13.5px] transition-colors duration-150 ${
                    !isLast ? "border-b border-[#e5e5e5]" : ""
                  } ${isActiveRow ? "bg-[#fafafa]" : "bg-white hover:bg-[#fafafa]"}`}
                >
                  <span className="inline-flex items-center">
                    <span className="mr-[18px] inline-flex min-w-[30px] items-center justify-center">
                      <img
                        src={item.icon}
                        alt=""
                        className={`max-h-[24px] w-auto object-contain transition-transform duration-150 ${
                          isActiveRow
                            ? "scale-105 opacity-100"
                            : "opacity-80"
                        }`}
                      />
                    </span>
                    <span
                      className={`transition-colors duration-150 ${
                        isActiveRow
                          ? "font-medium text-[#F03333]"
                          : "text-[#484848]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>

                  {item.flyout && (
                    <ChevronRight
                      className={`h-3.5 w-3.5 transition-all duration-150 ${
                        isActiveRow
                          ? "translate-x-0.5 text-[#F03333]"
                          : "text-[#484848]"
                      }`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Single Opaque Flyout Panel (prevents overlapping transitions & hero bleed-through) */}
        {activeFlyoutItem?.flyout && (
          <div className="absolute left-[calc(100%+6px)] top-0 z-40 hidden min-h-[502px] w-[820px] rounded-[10px] border border-[#ebebeb] border-t-2 border-t-[#F03333] bg-white py-[27px] pr-[18px] shadow-2xl before:absolute before:-left-3 before:inset-y-0 before:w-3 lg:block xl:w-[875px]">
            <div className="grid h-full grid-cols-3">
              {/* Columns 1 & 2: Sub-category Lists + Animated "Shop All" */}
              {activeFlyoutItem.flyout.map((col, colIdx) => (
                <div
                  key={col.title}
                  className={
                    colIdx === 0
                      ? "pl-[38px] pr-[15px]"
                      : "pl-[24px] pr-[15px]"
                  }
                >
                  <h4 className="mb-[20px] text-[16px] font-semibold text-[#F03333]">
                    {col.title}
                  </h4>

                  <ul className="space-y-[8px]">
                    {col.links.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          onClick={() => {
                            setOpen(false);
                            setHoveredLabel(null);
                          }}
                          className="block text-[13px] text-[#484848] transition-colors duration-150 hover:text-[#F03333]"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <Link
                      href={col.shopAllHref}
                      onClick={() => {
                        setOpen(false);
                        setHoveredLabel(null);
                      }}
                      className="relative inline-block text-[13px] font-semibold text-[#F03333] after:absolute after:-bottom-1 after:right-0 after:h-[2px] after:w-0 after:bg-[#F03333] after:transition-[width] after:duration-200 after:ease-[cubic-bezier(0.29,0.18,0.26,0.83)] hover:after:left-0 hover:after:w-full"
                    >
                      Shop All
                    </Link>
                  </div>
                </div>
              ))}

              {/* Column 3: 3 Stacked Promo Banner Cards */}
              <div className="pl-[12px] pr-[8px]">
                <ul className="space-y-[18px]">
                  {FLYOUT_BANNERS.map((banner) => (
                    <li key={banner.title}>
                      <Link
                        href={banner.href}
                        onClick={() => {
                          setOpen(false);
                          setHoveredLabel(null);
                        }}
                        className="group/card flex h-[110px] items-center justify-between rounded-[5px] border-2 border-[#e5e5e5] bg-[#ebebeb] px-[18px] transition-all duration-200 ease-in-out hover:border-[#F03333]/40 hover:bg-white"
                      >
                        <div>
                          <div className="text-[17px] font-bold text-[#F03333]">
                            {banner.title}
                          </div>
                          <span className="mt-1.5 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#484848] transition-colors group-hover/card:text-black">
                            <span>Shop Now</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-1" />
                          </span>
                        </div>

                        <img
                          src={banner.image}
                          alt={banner.title}
                          className="max-h-[76px] w-auto object-contain transition-transform duration-200 group-hover/card:scale-105"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
