"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { cartItems } from "./headerData";

function parsePrice(price: string): number {
  const num = parseFloat(price.replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

function formatMoney(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function CartDropdown() {
  const [cartOpen, setCartOpen] = useState(false);
  const [items, setItems] = useState(cartItems);
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setCartOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleRemove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.qty,
    0,
  );
  const formattedTotal = formatMoney(totalPrice);

  return (
    <div className="relative" ref={cartRef}>
      <button
        type="button"
        onClick={() => setCartOpen((prev) => !prev)}
        aria-expanded={cartOpen}
        aria-label="Shopping cart"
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
            {totalQty}
          </span>
        </div>
        <span className="hidden text-[15px] font-bold text-[#333e48] sm:inline">
          {formattedTotal}
        </span>
      </button>

      {cartOpen && (
        <div
          className="font-poppins animate-electro-fade-in-up absolute right-0 top-full z-50 mt-3 w-[340px] border border-[#ebebeb] bg-white p-6 shadow-2xl sm:w-[360px]"
          style={{ animationDuration: "200ms" }}
        >
          {items.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-[13px] text-[#666666]">
                No products in the cart.
              </p>
            </div>
          ) : (
            <ul className="max-h-[260px] divide-y divide-[#ebebeb] overflow-y-auto pr-1">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-4"
                >
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="h-16 w-16 shrink-0 border border-[#ebebeb] bg-white p-1"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href="/shop"
                      onClick={() => setCartOpen(false)}
                      className="block text-[13px] font-medium leading-[1.35] text-black transition-colors hover:text-[#F03333]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[12px] text-[#666666]">
                      Qty: {item.qty}
                    </p>
                    <p className="mt-0.5 text-[14px] font-medium text-black">
                      {item.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#cccccc] text-[#666666] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
                  >
                    <X className="h-3 w-3" strokeWidth={2} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between border-t border-[#ebebeb] pt-4">
            <span className="text-[15px] font-medium text-black">Total:</span>
            <span className="text-[18px] font-medium text-black">
              {formattedTotal}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="bg-black py-3 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              VIEW CART
            </Link>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="bg-[#a6a6a6] py-3 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-black"
            >
              CHECK OUT
            </Link>
          </div>

          <p className="mt-4 text-center text-[11px] tracking-[0.02em] text-[#333333]">
            FREE SHIPPING ON ALL{" "}
            <strong className="font-bold text-black underline underline-offset-2">
              ORDERS OVER $75
            </strong>
          </p>
        </div>
      )}
    </div>
  );
}
