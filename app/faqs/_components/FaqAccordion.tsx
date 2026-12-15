"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "How does Cash on Delivery (COD) with OTP verification work?",
    a: "During checkout, enter your billing details and click 'Verify OTP & Place Order'. We email a 6-digit security code to confirm your order authenticity. Once verified, your order is placed and you pay in cash upon delivery.",
  },
  {
    q: "When do I qualify for Free Shipping?",
    a: "All orders with a cart subtotal of $75.00 or more automatically qualify for Free Shipping. Orders under $75.00 have a flat $15.00 standard delivery fee, or you can select Local Store Pickup for $0.",
  },
  {
    q: "What does MOQ (Minimum Order Quantity) mean?",
    a: "Some wholesale and B2B items require purchasing at least a minimum number of units (for example, MOQ: 2 pcs or 5 pcs). You can filter retail (1 pc) vs B2B bulk items directly on the Shop page.",
  },
  {
    q: "How can I track or cancel my order?",
    a: "Open 'Track Your Order' from the top header with your Order ID (e.g. #ELC-...) and billing email, or visit My Account -> My Orders. Pending and Processing orders can be cancelled directly from your account.",
  },
  {
    q: "Who is allowed to submit a product review?",
    a: "Only verified customers whose order for that specific product has been marked Completed can submit a review on the product detail page.",
  },
  {
    q: "How does Official Warranty & Exchange work?",
    a: "Every eligible electronics item specifies its warranty (6 Months Seller, 1 Year Official, or 2 Years Official). Keep your Order ID and contact Customer Service or visit our Store Locator hubs if you ever need warranty servicing.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#ebebeb] border border-[#ebebeb] bg-white">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#fafafa]"
            >
              <span className="text-[14.5px] font-semibold text-black">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#636363] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#F03333]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#f2f2f2] bg-[#fafafa] px-6 py-4 text-[13.5px] leading-[1.75] text-[#636363]">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
