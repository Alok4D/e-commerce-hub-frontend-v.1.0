"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { categories } from "./header/headerData";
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
        {/* Left: Exact Electro Vector SVG Logo */}
        <div className="flex shrink-0 items-center">
          <Link href="/" aria-label="Electro" className="inline-block">
            <svg
              version="1.1"
              x="0px"
              y="0px"
              width="175.748px"
              height="42.52px"
              viewBox="0 0 175.748 42.52"
              className="h-[36px] w-auto sm:h-[42px]"
            >
              <ellipse
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#FDD700"
                cx="170.05"
                cy="36.341"
                rx="5.32"
                ry="5.367"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#333E48"
                d="M30.514,0.71c-0.034,0.003-0.066,0.008-0.056,0.056C30.263,0.995,29.876,1.181,29.79,1.5c-0.148,0.548,0,1.568,0,2.427v36.459c0.265,0.221,0.506,0.465,0.725,0.734h6.187c0.2-0.25,0.423-0.477,0.669-0.678V1.387C37.124,1.185,36.9,0.959,36.701,0.71H30.514z M117.517,12.731c-0.232-0.189-0.439-0.64-0.781-0.734c-0.754-0.209-2.039,0-3.121,0h-3.176V4.435c-0.232-0.189-0.439-0.639-0.781-0.733c-0.719-0.2-1.969,0-3.01,0h-3.01c-0.238,0.273-0.625,0.431-0.725,0.847c-0.203,0.852,0,2.399,0,3.725c0,1.393,0.045,2.748-0.055,3.725h-6.41c-0.184,0.237-0.629,0.434-0.725,0.791c-0.178,0.654,0,1.813,0,2.765v2.766c0.232,0.188,0.439,0.64,0.779,0.733c0.777,0.216,2.109,0,3.234,0c1.154,0,2.291-0.045,3.176,0.057v21.277c0.232,0.189,0.439,0.639,0.781,0.734c0.719,0.199,1.969,0,3.01,0h3.01c1.008-0.451,0.725-1.889,0.725-3.443c-0.002-6.164-0.047-12.867,0.055-18.625h6.299c0.182-0.236,0.627-0.434,0.725-0.79c0.176-0.653,0-1.813,0-2.765V12.731z M135.851,18.262c0.201-0.746,0-2.029,0-3.104v-3.104c-0.287-0.245-0.434-0.637-0.781-0.733c-0.824-0.229-1.992-0.044-2.898,0c-2.158,0.104-4.506,0.675-5.74,1.411c-0.146-0.362-0.451-0.853-0.893-0.96c-0.693-0.169-1.859,0-2.842,0h-2.842c-0.258,0.319-0.625,0.42-0.725,0.79c-0.223,0.82,0,2.338,0,3.443c0,8.109-0.002,16.635,0,24.381c0.232,0.189,0.439,0.639,0.779,0.734c0.707,0.195,1.93,0,2.955,0h3.01c0.918-0.463,0.725-1.352,0.725-2.822V36.21c-0.002-3.902-0.242-9.117,0-12.473c0.297-4.142,3.836-4.877,8.527-4.686C135.312,18.816,135.757,18.606,135.851,18.262z M14.796,11.376c-5.472,0.262-9.443,3.178-11.76,7.056c-2.435,4.075-2.789,10.62-0.501,15.126c2.043,4.023,5.91,7.115,10.701,7.9c6.051,0.992,10.992-1.219,14.324-3.838c-0.687-1.1-1.419-2.664-2.118-3.951c-0.398-0.734-0.652-1.486-1.616-1.467c-1.942,0.787-4.272,2.262-7.134,2.145c-3.791-0.154-6.659-1.842-7.524-4.91h19.452c0.146-2.793,0.22-5.338-0.279-7.563C26.961,15.728,22.503,11.008,14.796,11.376z M9,23.284c0.921-2.508,3.033-4.514,6.298-4.627c3.083-0.107,4.994,1.976,5.685,4.627C17.119,23.38,12.865,23.38,9,23.284z M52.418,11.376c-5.551,0.266-9.395,3.142-11.76,7.056c-2.476,4.097-2.829,10.493-0.557,15.069c1.997,4.021,5.895,7.156,10.646,7.957c6.068,1.023,11-1.227,14.379-3.781c-0.479-0.896-0.875-1.742-1.393-2.709c-0.312-0.582-1.024-2.234-1.561-2.539c-0.912-0.52-1.428,0.135-2.23,0.508c-0.564,0.262-1.223,0.523-1.672,0.676c-4.768,1.621-10.372,0.268-11.537-4.176h19.451c0.668-5.443-0.419-9.953-2.73-13.037C61.197,13.388,57.774,11.12,52.418,11.376z M46.622,23.343c0.708-2.553,3.161-4.578,6.242-4.686c3.08-0.107,5.08,1.953,5.686,4.686H46.622z M160.371,15.497c-2.455-2.453-6.143-4.291-10.869-4.064c-2.268,0.109-4.297,0.65-6.02,1.524c-1.719,0.873-3.092,1.957-4.234,3.217c-2.287,2.519-4.164,6.004-3.902,11.007c0.248,4.736,1.979,7.813,4.627,10.326c2.568,2.439,6.148,4.254,10.867,4.064c4.457-0.18,7.889-2.115,10.199-4.684c2.469-2.746,4.012-5.971,3.959-11.063C164.949,21.134,162.732,17.854,160.371,15.497z M149.558,33.952c-3.246-0.221-5.701-2.615-6.41-5.418c-0.174-0.689-0.26-1.25-0.4-2.166c-0.035-0.234,0.072-0.523-0.045-0.77c0.682-3.698,2.912-6.257,6.799-6.547c2.543-0.189,4.258,0.735,5.52,1.863c1.322,1.182,2.303,2.715,2.451,4.967C157.789,30.669,154.185,34.267,149.558,33.952z M88.812,29.55c-1.232,2.363-2.9,4.307-6.13,4.402c-4.729,0.141-8.038-3.16-8.025-7.563c0.004-1.412,0.324-2.65,0.947-3.726c1.197-2.061,3.507-3.688,6.633-3.612c3.222,0.079,4.966,1.708,6.632,3.668c1.328-1.059,2.529-1.948,3.9-2.99c0.416-0.315,1.076-0.688,1.227-1.072c0.404-1.031-0.365-1.502-0.891-2.088c-2.543-2.835-6.66-5.377-11.704-5.137c-6.02,0.288-10.218,3.697-12.484,7.846c-1.293,2.365-1.951,5.158-1.729,8.408c0.209,3.053,1.191,5.496,2.619,7.508c2.842,4.004,7.385,6.973,13.656,6.377c5.976-0.568,9.574-3.936,11.816-8.354c-0.141-0.271-0.221-0.604-0.336-0.902C92.929,31.364,90.843,30.485,88.812,29.55z"
              />
            </svg>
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
              href="/my-account"
              aria-label="My Account"
              className="text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <svg
                width="22.5"
                height="22.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
                <circle cx="12" cy="11" r="4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </Link>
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
    </div>
  );
}
