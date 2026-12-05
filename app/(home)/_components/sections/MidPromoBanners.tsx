import React from "react";
import Link from "next/link";

export default function MidPromoBanners() {
  return (
    <section className="w-full bg-white py-5 font-open-sans">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Link
            href="/shop"
            className="block overflow-hidden transition-opacity hover:opacity-95"
          >
            <img
              src="/images/sections/banner-690-1.jpg"
              alt="Shop deal banner 1"
              className="h-auto w-full object-cover"
            />
          </Link>
          <Link
            href="/shop"
            className="block overflow-hidden transition-opacity hover:opacity-95"
          >
            <img
              src="/images/sections/banner-690-2.jpg"
              alt="Shop deal banner 2"
              className="h-auto w-full object-cover"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
