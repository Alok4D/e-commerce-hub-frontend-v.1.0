"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useAppSelector } from "@/lib/hooks/redux";
import {
  useCheckReviewEligibilityQuery,
  useCreateReviewMutation,
  useGetProductReviewsQuery,
} from "@/lib/feature/commerce/commerceApi";
import { ProductDetailData } from "./productLookup";

interface ProductTabsProps {
  product: ProductDetailData;
  backendProductId?: string;
}

const tabs = [
  { id: "description", label: "Description" },
  { id: "additional", label: "Additional information" },
  { id: "reviews", label: "Reviews" },
  { id: "more", label: "More Products" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ProductTabs({
  product,
  backendProductId,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const { data: reviewsRes, isLoading: reviewsLoading } =
    useGetProductReviewsQuery(backendProductId || "", {
      skip: !backendProductId,
    });
  const {
    data: eligibilityRes,
    isLoading: eligibilityLoading,
  } = useCheckReviewEligibilityQuery(backendProductId || "", {
    skip: !backendProductId || !isAuthenticated,
  });
  const [createReview, { isLoading: submittingReview }] =
    useCreateReviewMutation();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewMsg, setReviewMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const liveReviews = reviewsRes?.data || [];
  const displayReviewCount =
    liveReviews.length > 0 ? liveReviews.length : product.reviews;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backendProductId || !comment.trim()) return;
    setReviewMsg(null);
    try {
      await createReview({
        productId: backendProductId,
        rating,
        comment: comment.trim(),
        customerName: user?.name,
      }).unwrap();
      setComment("");
      setRating(5);
      setReviewMsg({
        type: "ok",
        text: "Thank you! Your review has been published.",
      });
    } catch (err: unknown) {
      const msg =
        typeof err === "object" &&
        err !== null &&
        "data" in err &&
        typeof (err as { data?: { message?: string } }).data?.message === "string"
          ? (err as { data: { message: string } }).data.message
          : "Could not submit review right now. Please try again.";
      setReviewMsg({
        type: "err",
        text: msg,
      });
    }
  };

  return (
    <div className="mt-14 font-poppins text-[13px] text-[#636363]">
      {/* Tab Headers */}
      <div className="flex flex-wrap justify-center gap-6 border-b border-[#ebebeb]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const label =
            tab.id === "reviews"
              ? `${tab.label} (${displayReviewCount})`
              : tab.label;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative cursor-pointer pb-3.5 text-[16px] font-medium transition-colors ${
                isActive
                  ? "text-black after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#F03333]"
                  : "text-[#888888] hover:text-black"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="py-8 leading-[1.8]">
        {activeTab === "description" && (
          <div className="mx-auto max-w-4xl space-y-4">
            <p>{product.description}</p>
            <ul className="list-disc space-y-1.5 pl-5">
              {product.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "additional" && (
          <div className="mx-auto max-w-3xl">
            <table className="w-full border-collapse border border-[#ebebeb]">
              <tbody>
                <tr className="border-b border-[#ebebeb]">
                  <th className="w-1/3 bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Brand
                  </th>
                  <td className="px-4 py-3">{product.brand}</td>
                </tr>
                <tr className="border-b border-[#ebebeb]">
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Category
                  </th>
                  <td className="px-4 py-3">{product.category}</td>
                </tr>
                <tr className="border-b border-[#ebebeb]">
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    SKU
                  </th>
                  <td className="px-4 py-3">{product.sku}</td>
                </tr>
                <tr>
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    Warranty
                  </th>
                  <td className="px-4 py-3">{product.warranty}</td>
                </tr>
                <tr className="border-t border-[#ebebeb]">
                  <th className="bg-[#fafafa] px-4 py-3 text-left font-medium text-black">
                    B2B MOQ
                  </th>
                  <td className="px-4 py-3">
                    {product.moq} {product.moq === 1 ? "pc" : "pcs"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="mx-auto max-w-3xl space-y-6">
            {reviewsLoading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-20 w-full rounded bg-[#f5f6f8]" />
                <div className="h-20 w-full rounded bg-[#f5f6f8]" />
              </div>
            ) : liveReviews.length > 0 ? (
              <div className="space-y-4">
                {liveReviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="border border-[#ebebeb] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-medium text-black">
                          {rev.customerName}
                        </span>
                        <span className="ml-2 text-[12px] text-[#999999]">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-3.5 w-3.5 ${
                              star <= rev.rating
                                ? "fill-[#ffb800] text-[#ffb800]"
                                : "fill-[#e5e5e5] text-[#e5e5e5]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-[13px] text-[#636363]">
                      {rev.comment}
                    </p>
                    {rev.adminReply && (
                      <div className="mt-3 border-l-2 border-[#F03333] bg-[#fafafa] px-3 py-2 text-[12px]">
                        <strong className="text-black">Store Reply:</strong>{" "}
                        {rev.adminReply}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-[14px]">
                There are {displayReviewCount} customer review(s) for{" "}
                <strong className="text-black">{product.title}</strong>.
              </p>
            )}

            {backendProductId && (
              <div className="border border-[#ebebeb] bg-[#fafafa] p-5">
                <h3 className="text-[15px] font-medium text-black">
                  Write a Review
                </h3>
                {isAuthenticated ? (
                  eligibilityLoading ? (
                    <p className="mt-2 text-[13px] text-[#636363]">
                      Checking verified purchase eligibility...
                    </p>
                  ) : eligibilityRes?.data?.canReview ? (
                    <form onSubmit={handleSubmitReview} className="mt-3 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] text-[#636363]">
                          Your Rating:
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              aria-label={`Rate ${star} star`}
                              className="cursor-pointer p-0.5"
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  star <= rating
                                    ? "fill-[#ffb800] text-[#ffb800]"
                                    : "fill-[#e0e0e0] text-[#e0e0e0]"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        required
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your feedback about this product..."
                        className="w-full border border-[#dcdcdc] bg-white px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
                      />

                      {reviewMsg && (
                        <p
                          className={`text-[12px] ${
                            reviewMsg.type === "ok"
                              ? "text-emerald-700"
                              : "text-[#F03333]"
                          }`}
                        >
                          {reviewMsg.text}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submittingReview}
                        className="cursor-pointer bg-black px-5 py-2.5 text-[12px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
                      >
                        {submittingReview ? "Submitting..." : "Submit Review"}
                      </button>
                    </form>
                  ) : (
                    <p className="mt-2 text-[13px] text-[#636363]">
                      {eligibilityRes?.data?.reason ||
                        "Only customers who have purchased and received this product (Completed order) can submit a review."}
                    </p>
                  )
                ) : (
                  <p className="mt-2 text-[13px] text-[#636363]">
                    Please{" "}
                    <Link
                      href="/login"
                      className="font-medium text-[#F03333] hover:underline"
                    >
                      sign in
                    </Link>{" "}
                    to submit a verified customer review.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === "more" && (
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[14px]">
              More products from{" "}
              <strong className="text-black">{product.vendor}</strong> are
              available in the{" "}
              <span className="text-[#F03333]">{product.category}</span> section
              below.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
