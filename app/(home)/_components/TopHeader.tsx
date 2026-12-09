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
    <div className="w-full border-b border-[#ebebeb] bg-white font-open-sans text-[13px] text-[#333e48]">
      <div className="mx-auto flex max-w-[1430px] flex-col items-center justify-between gap-2 px-4 py-2.5 sm:px-6 md:flex-row lg:px-8">
        {/* Left: Phone & Email */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-1.5">
          <a
            href="tel:+060800801858"
            className="inline-flex items-center gap-2 text-[#333e48] transition-colors hover:text-[#0062bd]"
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
            <span>+060 (800) 801-858</span>
          </a>

          <a
            href="mailto:info@electro.com"
            className="inline-flex items-center gap-2 text-[#333e48] transition-colors hover:text-[#0062bd]"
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

        {/* Right: Store Locator, Track Your Order, Currency, Auth */}
        <div className="flex flex-wrap items-center justify-center gap-y-1.5">
          {/* Store Locator */}
          <Link
            href="/store-locator"
            className="inline-flex items-center gap-2 px-3 text-[#333e48] transition-colors hover:text-[#0062bd] first:pl-0"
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

          <span className="h-3.5 w-[1px] bg-[#dcdcdc]" aria-hidden="true" />

          {/* Track Your Order */}
          <Link
            href="/track-order"
            className="inline-flex items-center gap-2 px-3 text-[#333e48] transition-colors hover:text-[#0062bd]"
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

          <span className="h-3.5 w-[1px] bg-[#dcdcdc]" aria-hidden="true" />

          {/* Currency Dropdown */}
          <div className="relative px-3" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCurrencyOpen((prev) => !prev)}
              aria-expanded={currencyOpen}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <span className="font-bold text-[#333e48]">
                {selectedCurrency.symbol}
              </span>
              <span>{selectedCurrency.label}</span>
              <svg
                width="12"
                height="12"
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
                    className={`flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left text-[13px] transition-colors hover:bg-[#f5f5f5] ${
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
          <div className="inline-flex items-center gap-2 pl-3 text-[#333e48]">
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
                className="transition-colors hover:text-[#0062bd]"
              >
                Register
              </Link>
              <span className="text-[#9e9e9e]">or</span>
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