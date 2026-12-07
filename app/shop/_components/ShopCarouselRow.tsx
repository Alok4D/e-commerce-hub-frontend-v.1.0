"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DigicDealCard from "@/app/(home)/_components/digic-deals/DigicDealCard";
import { DigicDealProduct } from "@/app/(home)/_components/digic-deals/digicDealsData";

interface ShopCarouselRowProps {
  title: string;
  products: DigicDealProduct[];
}

export default function ShopCarouselRow({
  title,
  products,
}: ShopCarouselRowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w >= 1200) setSlidesToShow(4);
      else if (w >= 768) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, products.length - slidesToShow);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  return (
    <div className="mb-10">
      <div className="mb-5 flex items-center justify-between border-b border-[#ebebeb]">
        <h2 className="relative inline-block pb-[10px] text-[22px] font-medium leading-[30px] text-black before:absolute before:bottom-[-1px] before:left-0 before:h-[3px] before:w-full before:bg-[#F03333]">
          {title}
        </h2>

        <div className="flex items-center gap-[5px] pb-[6px]">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
            }
            aria-label={`Previous ${title}`}
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
            }
            aria-label={`Next ${title}`}
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="-mx-[3.5px] overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(clampedIndex * 100) / slidesToShow}%)`,
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="shrink-0 px-[3.5px]"
              style={{ width: `${100 / slidesToShow}%` }}
            >
              <DigicDealCard product={product} variant="showcase" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
