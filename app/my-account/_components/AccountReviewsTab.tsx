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
        <h2 className="text-[20px] font-semibold text-black">My Reviews</h2>
        <p className="mt-0.5 text-[13px] text-[#636363]">
          Product ratings and feedback you have shared on Electro.
        </p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex flex-col gap-4 rounded-[6px] border border-[#ebebeb] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <Link
                href={review.href}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-1.5"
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
                  className="text-[14.5px] font-semibold text-black hover:text-[#F03333]"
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
                  <span className="ml-2 text-[12px] text-[#888888]">
                    {review.date}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] italic text-[#333e48]">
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
