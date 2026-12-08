"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

const ELECTRONIC_COLUMNS = [
  {
    title: "Accessories",
    shopAllHref: "/category/accessories",
    links: [
      { label: "Electronics", href: "/category/accessories" },
      { label: "Furniture", href: "/shop" },
      { label: "Accessories", href: "/category/accessories" },
      { label: "Divided", href: "/shop" },
      { label: "Everyday Fashion", href: "/shop" },
      { label: "Modern Classic", href: "/shop" },
      { label: "Party", href: "/shop" },
    ],
  },
  {
    title: "Laptop And Computer",
    shopAllHref: "/category/computer-laptop",
    links: [
      { label: "Networking & Internet Devices", href: "/category/computer-laptop" },
      { label: "Laptops, Desktops & Monitors", href: "/category/computer-laptop" },
      { label: "Hard Drives & Memory Cards", href: "/category/computer-laptop" },
      { label: "Printers & Ink", href: "/category/computer-laptop" },
      { label: "Monitors & Displays", href: "/category/computer-laptop" },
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
    ],
  },
  {
    title: "Home Audio",
    shopAllHref: "/category/speakers",
    links: [
      { label: "Home Theater Systems", href: "/category/audio-video" },
      { label: "Receivers & Amplifiers", href: "/category/audio-video" },
      { label: "Speakers", href: "/category/speakers" },
      { label: "CD Players & Turntables", href: "/category/audio-video" },
      { label: "High-Resolution Audio", href: "/category/audio-video" },
      { label: "4K Ultra HD TVs", href: "/category/television" },
    ],
  },
];

const ELECTRONIC_PROMOS = [
  {
    image: "/images/mega-menu/submenu-01.png",
    alt: "Experience The Pictures SUHD TV",
    href: "/category/television",
  },
  {
    image: "/images/mega-menu/submenu-02.png",
    alt: "Music Where You Want It",
    href: "/category/headphone",
  },
];

export default function ElectronicMegaMenu() {
  return (
    <div className="group/nav relative">
      <Link
        href="/shop"
        className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
      >
        <span>ELECTRONIC</span>
        <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
      </Link>

      {/* 4-Column + 2 Bottom Promo Banners Mega-Menu */}
      <div className="invisible absolute -left-[220px] top-full z-50 w-[860px] translate-y-2 rounded-b-[6px] border-t-2 border-[#F03333] bg-white px-8 py-7 font-poppins text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 xl:-left-[240px] xl:w-[940px]">
        {/* Top 4 Category Columns */}
        <div className="grid grid-cols-4 gap-7">
          {ELECTRONIC_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3.5 text-[14px] font-semibold text-black">
                {col.title}
              </h4>

              <ul className="space-y-2">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={col.shopAllHref}
                className="mt-3 inline-block text-[12.5px] font-semibold text-[#F03333] transition-colors hover:text-black"
              >
                Shop All
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom 2 Promo Banners */}
        <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#f0f0f0] pt-6">
          {ELECTRONIC_PROMOS.map((promo) => (
            <Link
              key={promo.alt}
              href={promo.href}
              className="group/banner block overflow-hidden rounded-[8px] transition-shadow duration-200 hover:shadow-md"
            >
              <img
                src={promo.image}
                alt={promo.alt}
                className="w-full object-cover transition-transform duration-300 group-hover/banner:scale-[1.02]"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
