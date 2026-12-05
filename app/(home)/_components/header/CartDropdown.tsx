"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { cartItems } from "./headerData";

export default function CartDropdown() {
  const [cartOpen, setCartOpen] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={cartRef}>
      <button
        type="button"
        onClick={() => setCartOpen((prev) => !prev)}
        aria-expanded={cartOpen}
        className="inline-flex cursor-pointer items-center gap-3 text-[#333e48] transition-colors hover:text-[#0062bd]"
      >
        <div className="relative">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 7h12l1 13H5L6 7Z" />
            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="absolute -bottom-2 -right-2.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#FED700] text-[11px] font-bold text-[#333e48]">
            2
          </span>
        </div>
        <span className="hidden text-[15px] font-bold text-[#333e48] sm:inline">
          $1785.00
        </span>
      </button>

      {cartOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-[320px] rounded-[4px] border border-[#e5e5e5] bg-white p-4 shadow-xl">
          <ul className="divide-y divide-[#ebebeb]">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 py-3 first:pt-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 border border-[#ebebeb] object-contain p-1"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#0062bd]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#333e48]">
                    {item.qty} × <span className="font-bold">{item.price}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-[#ebebeb] pt-3 text-[14px]">
            <span className="text-[#4f5962]">Subtotal:</span>
            <span className="font-bold text-[#333e48]">$1,785.00</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="rounded-full bg-[#efecec] py-2 text-center text-[13px] font-bold text-[#333e48] transition-colors hover:bg-[#e2dfdf]"
            >
              View Cart
            </Link>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="rounded-full bg-[#FED700] py-2 text-center text-[13px] font-bold text-[#333e48] transition-colors hover:bg-[#ebca00]"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
