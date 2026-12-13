"use client";

import React, { useState } from "react";
import { Star, Check, EyeOff, Trash2, MessageCircle } from "lucide-react";
import type { AdminProductReview } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface ReviewsModerationTabProps {
  reviews: AdminProductReview[];
  onUpdateStatus: (
    id: string,
    status: AdminProductReview["status"]
  ) => void;
  onReply: (id: string, replyText: string) => void;
  onDelete: (id: string) => void;
}

export default function ReviewsModerationTab({
  reviews,
  onUpdateStatus,
  onReply,
  onDelete,
}: ReviewsModerationTabProps) {
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  return (
    <div className="space-y-4">
      {reviews.map((rev) => (
        <div
          key={rev.id}
          className="rounded-[6px] border border-[#ebebeb] bg-white p-5"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3.5">
              <img
                src={rev.productImage}
                alt={rev.productTitle}
                className="h-14 w-14 shrink-0 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-contain p-1"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14.5px] font-semibold text-black">
                    {rev.productTitle}
                  </h3>
                  <StatusBadge label={rev.status} />
                </div>

                <div className="mt-1 flex items-center gap-2 text-[12px] text-[#636363]">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating
                            ? "fill-amber-500 text-amber-500"
                            : "text-[#dddddd]"
                        }`}
                      />
                    ))}
                  </div>
                  <span>&middot;</span>
                  <span className="font-medium text-black">
                    {rev.customerName}
                  </span>
                  <span>({rev.customerEmail})</span>
                  <span>&middot; {rev.createdAt}</span>
                </div>

                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#333333]">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {rev.adminReply && (
                  <div className="mt-3 rounded-[4px] border-l-2 border-[#F03333] bg-[#fafafa] px-3.5 py-2 text-[12.5px] text-[#555555]">
                    <span className="font-semibold text-black">
                      Admin Reply:{" "}
                    </span>
                    {rev.adminReply}
                  </div>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateStatus(rev.id, "approved")}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 text-[11px] font-medium text-emerald-700 hover:border-emerald-600"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Approve</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdateStatus(rev.id, "hidden")}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 text-[11px] font-medium text-[#636363] hover:border-black hover:text-black"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setReplyOpenId((curr) => (curr === rev.id ? null : rev.id));
                  setReplyDraft(rev.adminReply ?? "");
                }}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 text-[11px] font-medium text-black hover:border-black"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Reply</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Delete this customer review?")) {
                    onDelete(rev.id);
                  }
                }}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {replyOpenId === rev.id && (
            <div className="mt-4 flex flex-col gap-2 border-t border-[#f0f0f0] pt-4 sm:flex-row">
              <input
                type="text"
                value={replyDraft}
                onChange={(e) => setReplyDraft(e.target.value)}
                placeholder="Write official store response..."
                className="h-[40px] flex-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (replyDraft.trim()) {
                    onReply(rev.id, replyDraft.trim());
                    setReplyOpenId(null);
                  }
                }}
                className="h-[40px] cursor-pointer rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#F03333]"
              >
                Post Reply
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
