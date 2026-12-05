"use client";

import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { categories, homeSubLinks } from "./header/headerData";
import SidebarDrawer from "./header/SidebarDrawer";
import CartDropdown from "./header/CartDropdown";

export default function MainHeader() {

  const [homeOpen, setHomeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const categoryRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);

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
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle search submission here
  };

  return (
    <div className="w-full border-b border-[#ebebeb] bg-white font-open-sans text-[#333e48]">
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

              {homeOpen && (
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

      <SidebarDrawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}
