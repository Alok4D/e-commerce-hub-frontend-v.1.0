"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import type { AdminContactMessage } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface ContactInboxTabProps {
  messages: AdminContactMessage[];
  onMarkRead: (id: string) => void;
  onReplyMessage: (id: string, replyText: string) => void;
}

export default function ContactInboxTab({
  messages,
  onMarkRead,
  onReplyMessage,
}: ContactInboxTabProps) {
  const [filter, setFilter] = useState<"all" | "unread" | "read" | "replied">(
    "all"
  );
  const [activeId, setActiveId] = useState<string | null>(
    messages[0]?.id ?? null
  );
  const [replyText, setReplyText] = useState("");

  const filtered = messages.filter((m) =>
    filter === "all" ? true : m.status === filter
  );
  const selected =
    filtered.find((m) => m.id === activeId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(["all", "unread", "read", "replied"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-[12px] font-medium capitalize transition-colors ${
              filter === tab
                ? "border-black bg-black text-white"
                : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Left List */}
        <div className="divide-y divide-[#f0f0f0] rounded-[6px] border border-[#ebebeb] bg-white lg:col-span-2">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-[13px] text-[#767676]">
              No contact inquiries in this view.
            </p>
          ) : (
            filtered.map((msg) => {
              const isSelected = selected?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => {
                    setActiveId(msg.id);
                    if (msg.status === "unread") {
                      onMarkRead(msg.id);
                    }
                  }}
                  className={`flex w-full cursor-pointer flex-col items-start gap-1 p-4 text-left transition-colors ${
                    isSelected ? "bg-[#f8f9fa]" : "hover:bg-[#fafafa]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="truncate text-[13.5px] font-semibold text-black">
                      {msg.name}
                    </span>
                    <StatusBadge label={msg.status} />
                  </div>
                  <p className="line-clamp-1 text-[12.5px] font-medium text-[#444444]">
                    {msg.subject}
                  </p>
                  <span className="text-[11px] text-[#888888]">
                    {msg.createdAt}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail & Reply */}
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6 lg:col-span-3">
          {!selected ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-[#767676]">
              <Mail className="h-8 w-8 text-[#cccccc]" />
              <p className="mt-2 text-[13px]">Select a message to inspect</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#f0f0f0] pb-4">
                <div>
                  <h3 className="text-[17px] font-semibold text-black">
                    {selected.subject}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#636363]">
                    From <strong className="text-black">{selected.name}</strong>{" "}
                    &lt;{selected.email}&gt; &middot; {selected.createdAt}
                  </p>
                </div>
                <StatusBadge label={selected.status} />
              </div>

              <div className="rounded-[4px] border border-[#f0f0f0] bg-[#fafafa] p-4 text-[13.5px] leading-relaxed text-[#333333]">
                {selected.message}
              </div>

              {selected.replyText && (
                <div className="rounded-[4px] border border-emerald-200 bg-emerald-50 p-4 text-[13px] text-emerald-900">
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    <span>Sent Reply</span>
                  </div>
                  <p>{selected.replyText}</p>
                </div>
              )}

              <div className="space-y-3 border-t border-[#f0f0f0] pt-4">
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Reply to Customer
                </label>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your email reply..."
                  className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (!replyText.trim()) return;
                      onReplyMessage(selected.id, replyText.trim());
                      setReplyText("");
                    }}
                    className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Reply</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
