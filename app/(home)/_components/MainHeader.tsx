"use client";

import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { categories, homeSubLinks } from "./header/headerData";
import SidebarDrawer from "./header/SidebarDrawer";
import CartDropdown from "./header/CartDropdown";
import { Menu, ChevronDown, ChevronRight, Truck } from "lucide-react";

interface DepartmentFlyout {
  leftHeading: string;
  leftLinks: string[];
  midTopHeading: string;
  midTopLinks: string[];
  midBottomHeading: string;
  midBottomLinks: string[];
  promoBrand: string;
  promoTitle: string;
  promoSub: string;
  promoImage: string;
}

interface DepartmentItem {
  label: string;
  href: string;
  dotColor: string;
  highlight?: boolean;
  flyout?: DepartmentFlyout;
}

const DEPARTMENT_ITEMS: DepartmentItem[] = [
  {
    label: "Best Seller",
    href: "/shop",
    dotColor: "#437CFE",
    highlight: true,
  },
  {
    label: "Top 100 Products",
    href: "/shop",
    dotColor: "#42c920",
    highlight: true,
  },
  {
    label: "Handpick By Digic",
    href: "/shop",
    dotColor: "#c93ee5",
    highlight: true,
  },
  {
    label: "Computers & Laptop",
    href: "/category/computer-laptop",
    dotColor: "#d9d9d9",
    flyout: {
      leftHeading: "Computers",
      leftLinks: [
        "Computers & Tablets",
        "Data Storage",
        "Laptop Accessories",
        "Monitors",
        "Networking Products",
        "Power Strips & Surge",
        "Protectors",
        "Printers",
      ],
      midTopHeading: "Accessories",
      midTopLinks: [
        "Blank Media",
        "Blue Light Blocking",
        "Cable Security",
        "Cables & Interconnects",
      ],
      midBottomHeading: "Laptop",
      midBottomLinks: ["Samsung Electronics", "Lenovo", "Visual Land", "Xiaomi"],
      promoBrand: "CREALITY",
      promoTitle: "BEST FOR GAMING",
      promoSub: "Black case edition",
      promoImage: "/images/digic-banners/macbook-air.jpg",
    },
  },
  {
    label: "Digital Cameras",
    href: "/category/digital-cameras",
    dotColor: "#d9d9d9",
    flyout: {
      leftHeading: "Cameras",
      leftLinks: [
        "Mirrorless Cameras",
        "DSLR Cameras",
        "Action Cameras",
        "Film Photography",
        "Camera Lenses",
        "Tripods & Monopods",
      ],
      midTopHeading: "Accessories",
      midTopLinks: ["Memory Cards", "Camera Bags", "Lighting & Studio"],
      midBottomHeading: "Brands",
      midBottomLinks: ["Canon", "Sony", "Nikon", "Fujifilm"],
      promoBrand: "DIGIC CAM",
      promoTitle: "PRO PHOTOGRAPHY",
      promoSub: "4K Ultra HD Series",
      promoImage: "/images/hero/cat-camera.png",
    },
  },
  {
    label: "Audio & Video",
    href: "/category/audio-video",
    dotColor: "#d9d9d9",
    flyout: {
      leftHeading: "Audio & Sound",
      leftLinks: [
        "Home Theater",
        "Soundbars",
        "Bluetooth Speakers",
        "Microphones",
        "Audio Cables",
      ],
      midTopHeading: "Headphones",
      midTopLinks: ["Wireless Earbuds", "Over-Ear Studio", "Noise Cancelling"],
      midBottomHeading: "Top Brands",
      midBottomLinks: ["Sony", "JBL", "Bose", "Marshall"],
      promoBrand: "SOUND PRO",
      promoTitle: "PURE STUDIO AUDIO",
      promoSub: "Wireless Edition",
      promoImage: "/images/hero/cat-accessories.jpg",
    },
  },
  {
    label: "Mobiles & Tablets",
    href: "/category/mobile-tablet",
    dotColor: "#d9d9d9",
    flyout: {
      leftHeading: "Smartphones",
      leftLinks: [
        "iPhone Series",
        "Samsung Galaxy",
        "Xiaomi & Redmi",
        "Realme",
        "5G Smartphones",
      ],
      midTopHeading: "Tablets",
      midTopLinks: ["iPad Pro", "Android Tablets", "Drawing Pads"],
      midBottomHeading: "Accessories",
      midBottomLinks: ["Fast Chargers", "Screen Protectors", "Cases & Covers"],
      promoBrand: "SMART X11",
      promoTitle: "NEW ARRIVAL",
      promoSub: "Pro Max Edition",
      promoImage: "/images/digic-banners/smartphone-x11.jpg",
    },
  },
  {
    label: "TV & Home Theater",
    href: "/category/television",
    dotColor: "#d9d9d9",
  },
  {
    label: "Portable Speakers",
    href: "/category/speakers",
    dotColor: "#d9d9d9",
  },
  {
    label: "Home Appliances",
    href: "/category/accessories",
    dotColor: "#d9d9d9",
  },
  {
    label: "Music & Video Games",
    href: "/category/game-video",
    dotColor: "#d9d9d9",
  },
];

const HOME_DROPDOWN_LINKS = [
  { label: "Home 1", href: "/" },
  { label: "Home 2", href: "/" },
  { label: "Home 3", href: "/" },
  { label: "Home 4", href: "/" },
  { label: "Home 5", href: "/" },
  { label: "Home 6", href: "/" },
  { label: "Home 7", href: "/" },
  { label: "Home 8", href: "/" },
  { label: "Home 9", href: "/" },
  { label: "Home 10", href: "/", active: true },
  { label: "Home 11", href: "/" },
];

const SHOP_MEGA_COLUMNS = [
  {
    groups: [
      {
        title: "Shop style",
        links: [
          { label: "Shop Categories 1", href: "/shop" },
          { label: "Shop Categories 2", href: "/shop" },
          { label: "Shop Standard", href: "/shop" },
          { label: "Shop Grid Details", href: "/shop" },
          { label: "Shop List", href: "/shop" },
          { label: "Shop Background", href: "/shop" },
        ],
      },
      {
        title: "Product Layouts",
        links: [
          { label: "Default", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Full Content", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Boxed", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Sidebar", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Thumbnail Left", href: "/product/3mm-lens-portable-quick-charging" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: "Catalog Style",
        links: [
          { label: "Catalog Style 1", href: "/shop" },
          { label: "Catalog Style 2", href: "/shop" },
          { label: "Catalog Style 3", href: "/shop" },
          { label: "Catalog Style 4", href: "/shop" },
        ],
      },
      {
        title: "Product Featured",
        links: [
          { label: "Sticky ATC", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Video Popup", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Video Inner", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "360 Degree", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Countdown", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Speical Gallery", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Buy Together", href: "/product/3mm-lens-portable-quick-charging" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: "Woo Pages",
        links: [
          { label: "Shopping Cart", href: "/cart" },
          { label: "Checkout", href: "/checkout" },
          { label: "Wishlist", href: "/wishlist" },
          { label: "Order Tracking", href: "/track-order" },
          { label: "My account", href: "/my-account" },
        ],
      },
      {
        title: "Product Types",
        links: [
          { label: "Simple Product", href: "/product/3mm-lens-portable-quick-charging" },
          { label: "Group Product", href: "/product/consumer-electronics-mobile-phone" },
          { label: "Variable Color Product", href: "/shop" },
          { label: "Variable Image Product", href: "/shop" },
          { label: "External & Affiliate", href: "/shop" },
          { label: "Out of stock", href: "/shop" },
        ],
      },
    ],
  },
];

const BLOG_MEGA_COLUMNS = [
  {
    title: "Blog Layout",
    links: [
      { label: "Blog Left Sidebar", href: "/blog" },
      { label: "Blog Right Sidebar", href: "/blog" },
      { label: "Blog Without Sidebar", href: "/blog" },
      { label: "Blog List", href: "/blog" },
      { label: "Blog Grid", href: "/blog" },
      { label: "Blog Modern", href: "/blog" },
    ],
  },
  {
    title: "Post Format",
    links: [
      { label: "Post format gallery", href: "/blog" },
      { label: "Post format video", href: "/blog" },
      { label: "Post format audio", href: "/blog" },
      { label: "Single Post Sidebar", href: "/blog" },
    ],
  },
];

const PAGE_DROPDOWN_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Faq", href: "/faqs" },
  { label: "Page 404", href: "/404" },
];

const VENDOR_DROPDOWN_LINKS = [
  { label: "Store List", href: "/shop" },
  { label: "Store Detail", href: "/shop" },
];

export default function MainHeader() {
  
  const [homeOpen, setHomeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [departmentsOpen, setDepartmentsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const categoryRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const departmentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setCategoryOpen(false);
      }
      if (homeRef.current && !homeRef.current.contains(event.target as Node)) {
        setHomeOpen(false);
      }
      if (
        departmentsRef.current &&
        !departmentsRef.current.contains(event.target as Node)
      ) {
        setDepartmentsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="w-full bg-white font-open-sans text-[#333e48]">
      <div className="mx-auto flex max-w-[1430px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:flex-nowrap lg:gap-7 lg:px-8">
        {/* Left: Hamburger Icon + Logo */}
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Toggle Menu"
            aria-expanded={sidebarOpen}
            className="cursor-pointer p-1 text-[#333e48] transition-colors hover:text-[#0062bd]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <Link
            href="/"
            className="inline-flex items-baseline text-[36px] font-extrabold leading-none tracking-[-0.04em] text-[#333e48]"
          >
            electro
            <span className="ml-0.5 inline-block h-2.5 w-2.5 rounded-full bg-[#FED700]" />
          </Link>
        </div>

        {/* Center: Search Bar with Categories & Yellow Button */}
        <form
          onSubmit={handleSearchSubmit}
          className="order-3 flex w-full items-center rounded-full border-2 border-[#FED700] bg-white lg:order-2 lg:max-w-[650px] xl:max-w-[700px]"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products"
            aria-label="Search for products"
            className="h-[42px] w-full flex-1 rounded-l-full bg-transparent pl-6 pr-3 text-[14px] text-[#333e48] placeholder:text-[#7c7c7c] focus:outline-none"
          />

          {/* Category Selector */}
          <div className="relative hidden shrink-0 sm:block" ref={categoryRef}>
            <button
              type="button"
              onClick={() => setCategoryOpen((prev) => !prev)}
              aria-expanded={categoryOpen}
              className="inline-flex h-[42px] cursor-pointer items-center gap-2 px-4 text-[14px] text-[#555555] transition-colors hover:text-[#333e48]"
            >
              <span className="max-w-[140px] truncate">{selectedCategory}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-150 ${
                  categoryOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {categoryOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[4px] border border-[#e5e5e5] bg-white py-1.5 shadow-lg">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCategoryOpen(false);
                    }}
                    className={`block w-full cursor-pointer px-4 py-1.5 text-left text-[13px] transition-colors hover:bg-[#f5f5f5] ${
                      selectedCategory === cat
                        ? "font-semibold text-[#333e48]"
                        : "text-[#4f5962]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Yellow Search Button */}
          <button
            type="submit"
            aria-label="Search"
            className="flex h-[42px] w-[58px] shrink-0 cursor-pointer items-center justify-center rounded-r-full bg-[#FED700] text-[#333e48] transition-colors hover:bg-[#ebca00]"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
        </form>

        {/* Right: Nav Links + Utility Icons */}
        <div className="order-2 flex shrink-0 items-center gap-6 lg:order-3 xl:gap-9">
          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 xl:flex xl:gap-7"
          >
            {/* Home Dropdown */}
            <div className="relative" ref={homeRef}>
              <button
                type="button"
                onClick={() => setHomeOpen((prev) => !prev)}
                aria-expanded={homeOpen}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-[#dc4c46] transition-opacity hover:opacity-80"
              >
                <span>Home</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-150 ${
                    homeOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {homeOpen && homeSubLinks.length > 0 && (
                <div className="absolute left-0 top-full z-50 mt-3 w-40 rounded-[4px] border border-[#e5e5e5] bg-white py-1.5 shadow-lg">
                  {homeSubLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setHomeOpen(false)}
                      className="block px-4 py-1.5 text-[13px] text-[#333e48] transition-colors hover:bg-[#f5f5f5] hover:text-[#dc4c46]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/category/pendrives"
              className="text-[14px] font-medium text-[#333e48] transition-colors hover:text-[#dc4c46]"
            >
              Pendrives
            </Link>

            <Link
              href="/category/cameras"
              className="text-[14px] font-medium text-[#333e48] transition-colors hover:text-[#dc4c46]"
            >
              Cameras
            </Link>
          </nav>

          {/* Action Icons: Compare, Wishlist, Cart */}
          <div className="flex items-center gap-5 sm:gap-6">
            <Link
              href="/compare"
              aria-label="Compare products"
              className="text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 2l3 3-3 3" />
                <path d="M3 11v-1a5 5 0 0 1 5-5h12" />
                <path d="M7 22l-3-3 3-3" />
                <path d="M21 13v1a5 5 0 0 1-5 5H4" />
              </svg>
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </Link>

            <CartDropdown />
          </div>
        </div>
      </div>

      {/* Digic Navigation Bar: Full-bleed white left + visible 38px diagonal black slant */}
      <div className="relative w-full border-t border-[#ebebeb] bg-white font-poppins lg:bg-[linear-gradient(to_right,#ffffff_50%,#000000_50%)]">
        <div className="mx-auto flex max-w-[1440px] items-stretch px-4 sm:px-6 lg:px-8">
          {/* Left: White All Departments (280px dropdown, button 255px so slant aligns with dropdown edge) */}
          <div className="group/dept relative z-30 shrink-0" ref={departmentsRef}>
            <button
              type="button"
              onClick={() => setDepartmentsOpen((prev) => !prev)}
              aria-expanded={departmentsOpen}
              className="flex h-[50px] w-[220px] cursor-pointer items-center justify-between bg-white pr-6 text-[14px] font-medium text-black transition-colors hover:text-[#F03333] sm:w-[245px] lg:w-[255px]"
            >
              <span className="inline-flex items-center gap-3">
                <Menu className="h-4 w-4 text-[#F03333]" />
                <span>All Departments</span>
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#333333] transition-transform duration-150 group-hover/dept:rotate-180 ${
                  departmentsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              className={`absolute left-0 top-full z-50 w-[280px] border border-[#ebebeb] bg-white py-1 text-black shadow-2xl transition-all duration-200 ${
                departmentsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-2 opacity-0 group-hover/dept:visible group-hover/dept:translate-y-0 group-hover/dept:opacity-100"
              }`}
            >
              {DEPARTMENT_ITEMS.map((dept, idx) => (
                <li
                  key={dept.label}
                  className="group/item relative px-[30px]"
                >
                  <Link
                    href={dept.href}
                    onClick={() => setDepartmentsOpen(false)}
                    className={`flex items-center justify-between py-[8.5px] text-[13px] transition-colors hover:text-[#F03333] ${
                      idx < DEPARTMENT_ITEMS.length - 1
                        ? "border-b border-[#ebebeb]"
                        : ""
                    } ${dept.highlight ? "font-medium text-black" : "text-[#636363]"}`}
                  >
                    <span className="inline-flex items-center">
                      <span
                        className="mr-[15px] inline-block h-[6px] w-[6px] shrink-0 rounded-full"
                        style={{ backgroundColor: dept.dotColor }}
                      />
                      <span>{dept.label}</span>
                    </span>
                    {dept.flyout && (
                      <ChevronRight className="h-3.5 w-3.5 text-[#999999] transition-colors group-hover/item:text-[#F03333]" />
                    )}
                  </Link>

                  {/* Flyout Mega-Menu on Hover */}
                  {dept.flyout && (
                    <div className="invisible absolute left-full top-0 z-50 hidden w-[680px] translate-x-2 border border-[#ebebeb] border-t-2 border-t-[#F03333] bg-white p-7 opacity-0 shadow-2xl transition-all duration-200 group-hover/item:visible group-hover/item:translate-x-0 group-hover/item:opacity-100 lg:block">
                      <div className="grid grid-cols-12 gap-6">
                        {/* Left Column */}
                        <div className="col-span-4">
                          <h4 className="mb-3 text-[14px] font-semibold text-black">
                            {dept.flyout.leftHeading}
                          </h4>
                          <ul className="space-y-2">
                            {dept.flyout.leftLinks.map((sub) => (
                              <li key={sub}>
                                <Link
                                  href={dept.href}
                                  onClick={() => setDepartmentsOpen(false)}
                                  className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                                >
                                  {sub}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Middle Column */}
                        <div className="col-span-4 space-y-6">
                          <div>
                            <h4 className="mb-3 text-[14px] font-semibold text-black">
                              {dept.flyout.midTopHeading}
                            </h4>
                            <ul className="space-y-2">
                              {dept.flyout.midTopLinks.map((sub) => (
                                <li key={sub}>
                                  <Link
                                    href={dept.href}
                                    onClick={() => setDepartmentsOpen(false)}
                                    className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                                  >
                                    {sub}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="mb-3 text-[14px] font-semibold text-black">
                              {dept.flyout.midBottomHeading}
                            </h4>
                            <ul className="space-y-2">
                              {dept.flyout.midBottomLinks.map((sub) => (
                                <li key={sub}>
                                  <Link
                                    href={dept.href}
                                    onClick={() => setDepartmentsOpen(false)}
                                    className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                                  >
                                    {sub}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Right Promo Card */}
                        <div className="col-span-4 flex flex-col items-center justify-between rounded-[4px] bg-[#f7f7f7] p-4 text-center">
                          <div>
                            <p className="text-[12px] font-bold tracking-[0.08em] text-[#F03333]">
                              {dept.flyout.promoBrand}
                            </p>
                            <h5 className="mt-1 text-[15px] font-bold text-black">
                              {dept.flyout.promoTitle}
                            </h5>
                            <p className="mt-0.5 text-[12px] text-[#636363]">
                              {dept.flyout.promoSub}
                            </p>
                            <Link
                              href={dept.href}
                              onClick={() => setDepartmentsOpen(false)}
                              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#e0e0e0] bg-white px-4 py-1.5 text-[11px] font-medium text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                            >
                              <span>Shop now</span>
                              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#F03333] text-white">
                                <ChevronRight className="h-2.5 w-2.5" />
                              </span>
                            </Link>
                          </div>

                          <img
                            src={dept.flyout.promoImage}
                            alt={dept.flyout.promoTitle}
                            className="mt-3 h-32 w-full object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Black Nav Bar with non-clipping 40px Diagonal Slant */}
          <div className="relative z-20 flex flex-1 items-center justify-between bg-black pl-12 text-white lg:bg-transparent lg:pl-14">
            {/* Diagonal Slanted Black Background Layer (isolated so dropdowns are never clipped) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[1px] inset-x-0 top-0 -z-10 bg-black"
              style={{
                clipPath: "polygon(40px 0, 100% 0, 100% 100%, 0 100%)",
              }}
            />
            {/* Primary Nav Links with Hover Dropdowns / Mega-Menus */}
            <nav
              aria-label="Main Menu"
              className="hidden items-center gap-7 lg:flex xl:gap-8"
            >
              {/* HOME */}
              <div className="group/nav relative">
                <Link
                  href="/"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>HOME</span>
                  <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-[210px] translate-y-2 border-t-2 border-[#F03333] bg-white py-3 text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  {HOME_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`block px-6 py-1.5 text-[13px] transition-colors hover:text-[#F03333] ${
                        item.active
                          ? "font-medium text-[#F03333]"
                          : "text-[#636363]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* SHOP 3-Column 6-Group Mega Menu */}
              <div className="group/nav relative">
                <Link
                  href="/shop"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>SHOP</span>
                  <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
                </Link>
                <div className="invisible absolute -left-20 top-full z-50 w-[680px] translate-y-2 border-t-2 border-[#F03333] bg-white px-8 py-7 text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  <div className="grid grid-cols-3 gap-8">
                    {SHOP_MEGA_COLUMNS.map((col, colIdx) => (
                      <div key={colIdx} className="space-y-6">
                        {col.groups.map((group) => (
                          <div key={group.title}>
                            <h4 className="mb-3 text-[14px] font-semibold text-black">
                              {group.title}
                            </h4>
                            <ul className="space-y-2">
                              {group.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* BLOG Mega Menu */}
              <div className="group/nav relative">
                <Link
                  href="/blog"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>BLOG</span>
                  <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-[440px] translate-y-2 border-t-2 border-[#F03333] bg-white px-7 py-6 text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  <div className="grid grid-cols-2 gap-6">
                    {BLOG_MEGA_COLUMNS.map((col) => (
                      <div key={col.title}>
                        <h4 className="mb-3 text-[14px] font-semibold text-black">
                          {col.title}
                        </h4>
                        <ul className="space-y-2">
                          {col.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                className="block text-[12.5px] text-[#636363] transition-colors hover:text-[#F03333]"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* PAGE */}
              <div className="group/nav relative">
                <Link
                  href="/about"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>PAGE</span>
                  <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-[200px] translate-y-2 border-t-2 border-[#F03333] bg-white py-3 text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  {PAGE_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-6 py-1.5 text-[13px] text-[#636363] transition-colors hover:text-[#F03333]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* VENDOR */}
              <div className="group/nav relative">
                <Link
                  href="/shop"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>VENDOR</span>
                  <ChevronDown className="ml-[5px] h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover/nav:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-[200px] translate-y-2 border-t-2 border-[#F03333] bg-white py-3 text-black opacity-0 shadow-2xl transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                  {VENDOR_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-6 py-1.5 text-[13px] text-[#636363] transition-colors hover:text-[#F03333]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Right Shipping Promo */}
            <div className="ml-auto hidden items-center gap-2 text-[13px] font-normal text-white sm:flex">
              <Truck className="h-4 w-4 text-white" />
              <span>Free Shipping on Orders $300</span>
            </div>
          </div>
        </div>
      </div>

      <SidebarDrawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}
