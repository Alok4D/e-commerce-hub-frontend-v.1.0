"use client";

import React, { useState } from "react";
import { useAdminStore } from "../_lib/useAdminStore";
import AdminPageHeader from "../_components/AdminPageHeader";
import ReviewsModerationTab from "./_components/ReviewsModerationTab";
import ContactInboxTab from "./_components/ContactInboxTab";

export default function ReviewsAndInboxPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [activeTab, setActiveTab] = useState<"reviews" | "inbox">("reviews");

  const unreadCount = data.messages.filter((m) => m.status === "unread").length;

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Reviews & Inbox"
        subtitle="Moderate customer product reviews and reply to storefront Contact page inquiries."
        onResetDemo={resetDemoData}
      />

      <div className="flex items-center gap-6 border-b border-[#ebebeb]">
        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`relative cursor-pointer pb-3 text-[14px] font-semibold transition-colors ${
            activeTab === "reviews"
              ? "text-black"
              : "text-[#767676] hover:text-black"
          }`}
        >
          Product Reviews ({data.reviews.length})
          {activeTab === "reviews" && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F03333]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("inbox")}
          className={`relative flex cursor-pointer items-center gap-2 pb-3 text-[14px] font-semibold transition-colors ${
            activeTab === "inbox"
              ? "text-black"
              : "text-[#767676] hover:text-black"
          }`}
        >
          <span>Contact Inbox ({data.messages.length})</span>
          {unreadCount > 0 && (
            <span className="rounded-full bg-[#F03333] px-2 py-0.5 text-[10.5px] font-bold text-white">
              {unreadCount} new
            </span>
          )}
          {activeTab === "inbox" && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F03333]" />
          )}
        </button>
      </div>

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : activeTab === "reviews" ? (
        <ReviewsModerationTab
          reviews={data.reviews}
          onUpdateStatus={(id, status) =>
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.map((r) =>
                r.id === id ? { ...r, status } : r
              ),
            }))
          }
          onReply={(id, replyText) =>
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.map((r) =>
                r.id === id
                  ? { ...r, adminReply: replyText, status: "approved" }
                  : r
              ),
            }))
          }
          onDelete={(id) =>
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.filter((r) => r.id !== id),
            }))
          }
        />
      ) : (
        <ContactInboxTab
          messages={data.messages}
          onMarkRead={(id) =>
            updateStore((prev) => ({
              ...prev,
              messages: prev.messages.map((m) =>
                m.id === id && m.status === "unread"
                  ? { ...m, status: "read" }
                  : m
              ),
            }))
          }
          onReplyMessage={(id, replyText) =>
            updateStore((prev) => ({
              ...prev,
              messages: prev.messages.map((m) =>
                m.id === id
                  ? { ...m, status: "replied", replyText }
                  : m
              ),
            }))
          }
        />
      )}
    </div>
  );
}
