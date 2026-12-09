"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const currencies = [
  { code: "USD", label: "Dollar (US)", symbol: "$" },
  { code: "EUR", label: "Euro (EU)", symbol: "€" },
  { code: "GBP", label: "Pound (UK)", symbol: "£" },
];

export default function TopHeader() {
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full border-b border-[#ebebeb] bg-white font-open-sans text-[12px] text-[#333e48] lg:text-[13px]">
      <div className="mx-auto flex max-w-[1430px] items-center justify-between gap-2 px-3.5 py-2 sm:px-6 lg:px-8 lg:py-2.5">
        {/* Left Section: Compact Call + Track Order on mobile, Phone + Email on desktop */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-4 lg:gap-7">
          <a
            href="tel:+060800801858"
            aria-label="Call +060 (800) 801-858"
            className="inline-flex shrink-0 items-center gap-1.5 text-[#333e48] transition-colors hover:text-[#0062bd] lg:gap-2"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#FED700"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
            <span className="hidden whitespace-nowrap sm:inline">
              +060 (800) 801-858
            </span>
          </a>

          {/* Mobile-only quick Track Order link so left side stays balanced in 1 row */}
          <span
            className="h-3 w-[1px] bg-[#dcdcdc] md:hidden"
            aria-hidden="true"
          />
          <Link
            href="/track-order"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#333e48] transition-colors hover:text-[#0062bd] md:hidden"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#4f5962]"
            >
              <path d="M10 17h4V5H4v12h2" />
              <path d="M14 9h4l3 3v5h-3" />
              <circle cx="7.5" cy="17.5" r="2" />
              <circle cx="17.5" cy="17.5" r="2" />
            </svg>
            <span>Track Order</span>
          </Link>

          {/* Desktop Email */}
          <a
            href="mailto:info@electro.com"
            className="hidden items-center gap-2 whitespace-nowrap text-[#333e48] transition-colors hover:text-[#0062bd] lg:inline-flex"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FED700"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 6-10 7L2 6" />
            </svg>
            <span>info@electro.com</span>
          </a>
        </div>

        {/* Right Section: Store Locator, Track Your Order, Currency, Auth */}
        <div className="flex shrink-0 items-center">
          {/* Store Locator (md and up) */}
          <Link
            href="/store-locator"
            className="hidden items-center gap-2 whitespace-nowrap pr-3 text-[#333e48] transition-colors hover:text-[#0062bd] md:inline-flex"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#4f5962]"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Store Locator</span>
          </Link>

          <span
            className="hidden h-3.5 w-[1px] bg-[#dcdcdc] md:inline-block"
            aria-hidden="true"
          />

          {/* Track Your Order (md and up) */}
          <Link
            href="/track-order"
            className="hidden items-center gap-2 whitespace-nowrap px-3 text-[#333e48] transition-colors hover:text-[#0062bd] md:inline-flex"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#4f5962]"
            >
              <path d="M10 17h4V5H4v12h2" />
              <path d="M14 9h4l3 3v5h-3" />
              <circle cx="7.5" cy="17.5" r="2" />
              <circle cx="17.5" cy="17.5" r="2" />
              <path d="M1 8h3" />
              <path d="M2 11h2" />
            </svg>
            <span>Track Your Order</span>
          </Link>

          <span
            className="hidden h-3.5 w-[1px] bg-[#dcdcdc] md:inline-block"
            aria-hidden="true"
          />

          {/* Currency Dropdown (single ref works across mobile & desktop) */}
          <div className="relative pr-2.5 md:px-3" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCurrencyOpen((prev) => !prev)}
              aria-expanded={currencyOpen}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-[#333e48] transition-colors hover:text-[#0062bd] lg:gap-1.5"
            >
              <span className="font-bold text-[#333e48]">
                {selectedCurrency.symbol}
              </span>
              <span className="lg:hidden">{selectedCurrency.code}</span>
              <span className="hidden lg:inline">{selectedCurrency.label}</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`ml-0.5 transition-transform duration-150 ${
                  currencyOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {currencyOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-36 rounded-[4px] border border-[#e5e5e5] bg-white py-1 shadow-md">
                {currencies.map((currency) => (
                  <button
                    key={currency.code}
                    type="button"
                    onClick={() => {
                      setSelectedCurrency(currency);
                      setCurrencyOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left text-[12.5px] transition-colors hover:bg-[#f5f5f5] lg:text-[13px] ${
                      selectedCurrency.code === currency.code
                        ? "font-semibold text-[#333e48]"
                        : "text-[#4f5962]"
                    }`}
                  >
                    <span className="w-3 font-bold">{currency.symbol}</span>
                    <span>{currency.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="h-3.5 w-[1px] bg-[#dcdcdc]" aria-hidden="true" />

          {/* Register or Sign in */}
          <div className="inline-flex items-center gap-1.5 whitespace-nowrap pl-2.5 text-[#333e48] md:gap-2 md:pl-3">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#4f5962]"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M20 21a8 8 0 1 0-16 0" />
            </svg>
            <div className="inline-flex items-center gap-1">
              <Link
                href="/register"
                className="hidden transition-colors hover:text-[#0062bd] min-[360px]:inline"
              >
                Register
              </Link>
              <span className="hidden text-[#9e9e9e] min-[360px]:inline">
                or
              </span>
              <Link
                href="/login"
                className="transition-colors hover:text-[#0062bd]"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
