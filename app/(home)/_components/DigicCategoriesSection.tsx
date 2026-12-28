"use client";

import Link from "next/link";
import type { BackendCategory } from "@/lib/feature/catalog/catalogApi";
import { mapFeaturedCategories } from "../_lib/storefrontMappers";

const digicCategories = [
  {
    label: "Audio & Video",
    image: "/images/digic-categories/cate-2.jpg",
    href: "/category/audio-video",
  },
  {
    label: "Computer & Laptop",
    image: "/images/digic-categories/cate-3.jpg",
    href: "/category/computers-accessories",
  },
  {
    label: "Digital Cameras",
    image: "/images/digic-categories/cate-7.jpg",
    href: "/category/cameras",
  },
  {
    label: "Headphone",
    image: "/images/digic-categories/cate-5.jpg",
    href: "/category/headphones",
  },
  {
    label: "Mobile & Tablet",
    image: "/images/digic-categories/cate-1.jpg",
    href: "/category/mobiles-tablets",
  },
  {
    label: "Speakers",
    image: "/images/digic-categories/cate-6.jpg",
    href: "/category/speakers",
  },
  {
    label: "Television",
    image: "/images/digic-categories/cate-4.jpg",
    href: "/category/televisions",
  },
];

export default function DigicCategoriesSection({
  categories,
}: {
  categories?: BackendCategory[];
}) {
  const mappedCats = categories ? mapFeaturedCategories(categories) : [];
  const items = mappedCats.length > 0 ? mappedCats : digicCategories;

  return (
    <section className="mb-[0px] w-full bg-[#F1F4F9] pb-[55px] pt-[50px] font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1780px] px-[15px]">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {items.map((cat) => (
            <div key={cat.label} className="text-center">
              <Link
                href={cat.href}
                className="group/img relative inline-block overflow-hidden rounded-full"
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="digic-cat-img mx-auto block h-[155px] w-[155px] max-w-full rounded-full object-cover xl:h-[175px] xl:w-[175px]"
                />

                {/* Hover Dark Overlay (rgba(0,0,0,0.25)) */}
                <span
                  aria-hidden="true"
                  className="invisible absolute inset-0 z-10 rounded-full bg-black/25 opacity-0 transition-all duration-300 ease-in-out group-hover/img:visible group-hover/img:opacity-100"
                />

                {/* Hover Centered Pure White Plus Icon */}
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none invisible absolute left-[calc(50%-18px)] top-[calc(50%-18px)] z-20 opacity-0 transition-all duration-300 ease-in-out group-hover/img:visible group-hover/img:opacity-100"
                >
                  <line x1="18" y1="2" x2="18" y2="34" stroke="#FFFFFF" strokeWidth="1.2" />
                  <line x1="2" y1="18" x2="34" y2="18" stroke="#FFFFFF" strokeWidth="1.2" />
                </svg>
              </Link>

              <h2 className="mt-[5px] text-[12px] font-medium uppercase leading-[17px] text-black">
                <Link
                  href={cat.href}
                  className="transition-colors duration-200 hover:text-[#F03333]"
                >
                  {cat.label}
                </Link>
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
