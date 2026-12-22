"use client";

import React, { useState } from "react";
import { Star, MessageSquare, Send } from "lucide-react";
import {
  useGetVendorReviewsQuery,
  useReplyVendorReviewMutation,
} from "@/lib/feature/vendor/vendorApi";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

export default function VendorReviewsPage() {
  const { data: res, isLoading } = useGetVendorReviewsQuery();
  const [replyReview, { isLoading: replying }] = useReplyVendorReviewMutation();

  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  const reviews = res?.data || [];

  const handleReplySubmit = async (id: string) => {
    if (!replyDraft.trim()) return;
    await replyReview({ id, replyText: replyDraft.trim() }).unwrap();
    setReplyingId(null);
    setReplyDraft("");
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Product Reviews"
        subtitle="Read verified customer feedback on your products and post official seller replies."
      />

      <div className="space-y-4">
        {isLoading ? (
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-8 text-center text-[13px] text-[#767676]">
            Loading customer reviews...
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-12 text-center text-[13px] text-[#767676]">
            No customer reviews on your products yet.
          </div>
        ) : (
          reviews.map((rev) => {
            const prodObj =
              typeof rev.product === "object" && rev.product
                ? rev.product
                : null;
            return (
              <div
                key={rev._id}
                className="rounded-[6px] border border-[#ebebeb] bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {prodObj?.frontImage && (
                      <img
                        src={prodObj.frontImage}
                        alt={prodObj.title}
                        className="h-12 w-12 shrink-0 rounded border border-[#ebebeb] object-contain p-0.5"
                      />
                    )}
                    <div>
                      <p className="text-[14px] font-semibold text-black">
                        {prodObj?.title || "Store Product"}
                      </p>
                      <p className="text-[12px] text-[#767676]">
                        By <strong className="text-black">{rev.customerName}</strong>{" "}
                        ({rev.customerEmail}) ·{" "}
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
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
                    <StatusBadge label={rev.status} />
                  </div>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.7] text-[#333333]">
                  {rev.comment}
                </p>

                {rev.adminReply && replyingId !== rev._id && (
                  <div className="mt-3 border-l-2 border-[#F03333] bg-[#fafafa] px-3.5 py-2.5 text-[12.5px]">
                    <strong className="text-black">Your Reply:</strong>{" "}
                    {rev.adminReply}
                  </div>
                )}

                {replyingId === rev._id ? (
                  <div className="mt-4 space-y-2.5">
                    <textarea
                      rows={2}
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder="Write a helpful response to this customer..."
                      className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={replying}
                        onClick={() => void handleReplySubmit(rev._id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-4 py-2 text-[11.5px] font-semibold uppercase tracking-wider text-white hover:bg-[#F03333]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{replying ? "Saving..." : "Post Reply"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setReplyingId(null)}
                        className="cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 py-2 text-[11.5px] font-medium text-[#636363]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyingId(rev._id);
                      setReplyDraft(rev.adminReply || "");
                    }}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-black underline underline-offset-2 hover:text-[#F03333]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>{rev.adminReply ? "Edit Reply" : "Reply to Review"}</span>
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
