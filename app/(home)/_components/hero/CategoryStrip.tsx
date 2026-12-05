import React from "react";
import Link from "next/link";
import { categoryCards } from "./heroData";

export default function CategoryStrip() {
  return (
    <ul className="grid grid-cols-2 border-t border-[#ebebeb] bg-white sm:grid-cols-3 md:grid-cols-5 xl:h-[168px]">
      {categoryCards.map((cat) => (
        <li
          key={cat.label}
          className="border-b border-r border-[#ebebeb] transition-shadow last:border-r-0 hover:z-10 hover:shadow-[0_0_20px_rgba(0,0,0,0.08)] md:border-b-0"
        >
          <Link
            href={cat.href}
            className="flex h-full flex-col items-center justify-center px-3 py-4 text-center"
          >
            <img
              src={cat.image}
              alt={cat.label}
              className="mb-2 h-[92px] w-[92px] object-contain"
            />
            <span className="text-[13.5px] font-semibold text-[#333e48]">
              {cat.label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
