"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { categories } from "./header/headerData";
import SidebarDrawer from "./header/SidebarDrawer";
import CartDropdown from "./header/CartDropdown";
import ElectronicMegaMenu from "./header/ElectronicMegaMenu";
import AllCategoriesMenu from "./header/AllCategoriesMenu";
import { ChevronDown, Truck } from "lucide-react";
import { useCompare } from "@/app/compare/_components/CompareContext";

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
      { label: "Blog Left Sidebar", href: "/blog?sidebar=left" },
      { label: "Blog Right Sidebar", href: "/blog?sidebar=right" },
      { label: "Blog Without Sidebar", href: "/blog?sidebar=full" },
      { label: "Blog List", href: "/blog?view=list" },
      { label: "Blog Grid", href: "/blog?sidebar=full&view=grid" },
      { label: "Blog Modern", href: "/blog?view=grid" },
    ],
  },
  {
    title: "Post Format",
    links: [
      { label: "Post format gallery", href: "/blog/post-format-gallery-blogs" },
      { label: "Post format video", href: "/blog/post-format-video-blogs" },
      { label: "Post format audio", href: "/blog/post-format-audio-blogs" },
      {
        label: "Single Post Sidebar",
        href: "/blog/kitchen-inspired-on-japanese",
      },
    ],
  },
];

const VENDOR_DROPDOWN_LINKS = [
  { label: "Store List", href: "/shop" },
  { label: "Store Detail", href: "/shop" },
];

export default function MainHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const { items: compareItems } = useCompare();

  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setCategoryOpen(false);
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
                className={`transition-transform duration-150 ${categoryOpen ? "rotate-180" : ""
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
                    className={`block w-full cursor-pointer px-4 py-1.5 text-left text-[13px] transition-colors hover:bg-[#f5f5f5] ${selectedCategory === cat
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

        {/* Right: Utility Icons */}
        <div className="order-2 flex shrink-0 items-center gap-6 lg:order-3">
          {/* Action Icons: Compare, Wishlist, Cart */}
          <div className="flex items-center gap-5 sm:gap-6">
            <Link
              href="/compare"
              aria-label="Compare products"
              className="relative text-[#333e48] transition-colors hover:text-[#0062bd]"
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
              {compareItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F03333] px-1 text-[10px] font-semibold text-white">
                  {compareItems.length}
                </span>
              )}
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
          {/* Left: White All Categories with Techno Store Hover & Flyout Animations */}
          <AllCategoriesMenu />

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
              <Link
                href="/"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                HOME
              </Link>

                  {/* ABOUT US */}
              <Link
                href="/about"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                ABOUT US
              </Link>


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

              {/* ELECTRONIC 4-Column + 2 Promo Banners Mega Menu */}
              <ElectronicMegaMenu />

              {/* BLOG Mega Menu */}
              <div className="group/nav relative">
                <Link
                  href="/blog"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>BLOG</span>
                </Link>
             
              </div>

              {/* CONTACT */}
              <Link
                href="/contact"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                CONTACT
              </Link>

          
        
             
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
