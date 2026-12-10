"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { AccountReviewItem } from "./myAccountData";

interface AccountReviewsTabProps {
  reviews: AccountReviewItem[];
}

export default function AccountReviewsTab({ reviews }: AccountReviewsTabProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-[#ebebeb] pb-4">
        <h2 className="text-[22px] font-semibold text-black">My Reviews</h2>
        <p className="mt-1 text-[13.5px] text-[#636363]">
          Product ratings and reviews you have shared on Electro.
        </p>
      </div>

      <div className="divide-y divide-[#e9e9e9] border border-[#e9e9e9] bg-white">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <Link
                href={review.href}
                className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f4] p-2"
              >
                <img
                  src={review.productImage}
                  alt={review.productTitle}
                  className="h-full w-full object-contain"
                />
              </Link>
              <div>
                <Link
                  href={review.href}
                  className="text-[15px] font-semibold text-black transition-colors hover:text-[#F03333]"
                >
                  {review.productTitle}
                </Link>
                <div className="mt-1 flex items-center gap-1 text-[#ffb800]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5"
                      fill={star <= review.rating ? "currentColor" : "none"}
                    />
                  ))}
                  <span className="ml-2 text-[12px] text-[#999999]">
                    {review.date}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.7] italic text-[#636363]">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
