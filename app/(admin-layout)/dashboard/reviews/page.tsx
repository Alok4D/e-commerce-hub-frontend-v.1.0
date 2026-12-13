"use client";

import React, { useMemo, useState } from "react";
import {
  useGetAllReviewsAdminQuery,
  useUpdateReviewAdminMutation,
  useDeleteReviewAdminMutation,
  useGetContactMessagesAdminQuery,
  useMarkContactReadAdminMutation,
  useReplyContactAdminMutation,
} from "@/lib/feature/commerce/commerceApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminContactMessage, AdminProductReview } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import ReviewsModerationTab from "./_components/ReviewsModerationTab";
import ContactInboxTab from "./_components/ContactInboxTab";

export default function ReviewsAndInboxPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const { data: apiReviews } = useGetAllReviewsAdminQuery(undefined, { skip: !isAdminAuth });
  const { data: apiMsgs } = useGetContactMessagesAdminQuery(undefined, { skip: !isAdminAuth });
  const [updateReview] = useUpdateReviewAdminMutation();
  const [deleteReview] = useDeleteReviewAdminMutation();
  const [markRead] = useMarkContactReadAdminMutation();
  const [replyContact] = useReplyContactAdminMutation();

  const [activeTab, setActiveTab] = useState<"reviews" | "inbox">("reviews");

  const reviews: AdminProductReview[] = useMemo(() => {
    if (isAdminAuth && apiReviews?.data) {
      return apiReviews.data.map((r) => ({
        id: r._id,
        productTitle: typeof r.product === "string" ? "Product" : r.product.title,
        productImage:
          typeof r.product === "string"
            ? "/images/digic-deals/p1-front.jpg"
            : r.product.frontImage,
        customerName: r.customerName,
        customerEmail: r.customerEmail,
        rating: r.rating,
        comment: r.comment,
        status: r.status,
        adminReply: r.adminReply,
        createdAt: r.createdAt?.slice(0, 10) || "",
      }));
    }
    return localData.reviews;
  }, [isAdminAuth, apiReviews, localData.reviews]);

  const messages: AdminContactMessage[] = useMemo(() => {
    if (isAdminAuth && apiMsgs?.data) {
      return apiMsgs.data.map((m) => ({
        id: m._id,
        name: m.name,
        email: m.email,
        subject: m.subject,
        message: m.message,
        status: m.status,
        replyText: m.replyText,
        createdAt: m.createdAt?.slice(0, 10) || "",
      }));
    }
    return localData.messages;
  }, [isAdminAuth, apiMsgs, localData.messages]);

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Reviews & Inbox"
        subtitle="Moderate customer product reviews and reply to storefront Contact inquiries."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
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
          Product Reviews ({reviews.length})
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
          <span>Contact Inbox ({messages.length})</span>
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
          reviews={reviews}
          onUpdateStatus={async (id, status) => {
            if (isAdminAuth) {
              await updateReview({ id, status });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.map((r) =>
                r.id === id ? { ...r, status } : r
              ),
            }));
          }}
          onReply={async (id, adminReply) => {
            if (isAdminAuth) {
              await updateReview({ id, status: "approved", adminReply });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.map((r) =>
                r.id === id ? { ...r, adminReply, status: "approved" } : r
              ),
            }));
          }}
          onDelete={async (id) => {
            if (isAdminAuth) {
              await deleteReview(id);
              return;
            }
            updateStore((prev) => ({
              ...prev,
              reviews: prev.reviews.filter((r) => r.id !== id),
            }));
          }}
        />
      ) : (
        <ContactInboxTab
          messages={messages}
          onMarkRead={async (id) => {
            if (isAdminAuth) {
              await markRead(id);
              return;
            }
            updateStore((prev) => ({
              ...prev,
              messages: prev.messages.map((m) =>
                m.id === id && m.status === "unread"
                  ? { ...m, status: "read" }
                  : m
              ),
            }));
          }}
          onReplyMessage={async (id, replyText) => {
            if (isAdminAuth) {
              await replyContact({ id, replyText });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              messages: prev.messages.map((m) =>
                m.id === id ? { ...m, status: "replied", replyText } : m
              ),
            }));
          }}
        />
      )}
    </div>
  );
}
