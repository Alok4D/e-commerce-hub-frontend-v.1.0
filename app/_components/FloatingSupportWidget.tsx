"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  MessageCircle,
  X,
  Send,
  Headphones,
  PhoneCall,
} from "lucide-react";

interface ChatMessage {
  id: number;
  sender: "agent" | "user";
  text: string;
  time: string;
}

const QUICK_TOPICS = [
  "Check order status",
  "B2B MOQ & bulk pricing",
  "Official warranty claim",
];

function getSupportReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("order") || lower.includes("track")) {
    return "You can track any order in real-time on our Track Order page using your Order ID & email, or share your Order ID here and our team will assist!";
  }
  if (lower.includes("moq") || lower.includes("bulk") || lower.includes("b2b")) {
    return "For B2B & wholesale buyers, MOQ tiers start from 2–10 pcs depending on the SKU. Reach us on WhatsApp or type your product SKU for custom bulk quotes!";
  }
  if (lower.includes("warranty")) {
    return "All Verified Official Seller items carry 6 Months to 2 Years Official Brand Warranty. Share your Order ID or invoice to start a fast warranty check.";
  }
  return "Thanks for reaching Electro Support! A specialist has received your inquiry. For urgent queries, tap WhatsApp or Messenger right below.";
}

export default function FloatingSupportWidget() {
  const pathname = usePathname();
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "agent",
      text: "Hello! Welcome to Electro Support. Ask us about products, B2B MOQ bulk quotes, warranty, or order tracking.",
      time: "Now",
    },
  ]);

  // Hide floating customer chat widget inside Admin Dashboard
  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
      time: now,
    };

    const replyMsg: ChatMessage = {
      id: Date.now() + 1,
      sender: "agent",
      text: getSupportReply(trimmed),
      time: now,
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 font-poppins">
      {/* Live Chat Box */}
      {chatOpen && (
        <div className="w-[330px] max-w-[90vw] overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-black px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F03333]">
                <Headphones className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-[13px] font-semibold leading-tight">
                  Electro Live Support
                </p>
                <p className="flex items-center gap-1 text-[10.5px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online &bull; Fast Reply
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close Live Chat"
              className="cursor-pointer rounded p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[260px] space-y-3 overflow-y-auto bg-[#fafafa] p-3.5 text-[12.5px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-[6px] px-3 py-2 leading-relaxed ${
                    m.sender === "user"
                      ? "bg-black text-white"
                      : "border border-[#ebebeb] bg-white text-[#333333]"
                  }`}
                >
                  {m.text}
                </div>
                <span className="mt-0.5 text-[10px] text-[#999999]">
                  {m.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Prompt Pills */}
          <div className="flex flex-wrap gap-1.5 border-t border-[#f0f0f0] bg-white px-3 py-2">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => sendMessage(topic)}
                className="cursor-pointer rounded-full border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-0.5 text-[10.5px] text-[#555555] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Message Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#ebebeb] bg-white px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="h-[36px] flex-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[12.5px] text-black focus:border-black focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] bg-[#F03333] text-white transition-colors hover:bg-black"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Channels Row */}
      <div className="flex flex-col items-end gap-2.5">
        {/* WhatsApp */}
        <a
          href="https://wa.me/8801619547969?text=Hello%20Electro%20Store%2C%20I%20would%20like%20to%20inquire%20about%20a%20product."
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <PhoneCall className="h-5 w-5" />
        </a>

        {/* Messenger */}
        <a
          href="https://m.me/electrostore"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on Messenger"
          aria-label="Chat on Messenger"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0084FF] text-white shadow-lg transition-transform hover:scale-105"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.454 5.503 3.727 7.196V22l3.41-1.872c.91.252 1.874.388 2.863.388 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.003 12.463-2.548-2.718-4.97 2.718 5.467-5.803 2.61 2.718 4.908-2.718-5.467 5.803z" />
          </svg>
        </a>

        {/* Toggle Live Chat */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open Live Chat"
          className="flex h-12 cursor-pointer items-center gap-2 rounded-full bg-black px-4 text-[12.5px] font-semibold text-white shadow-xl transition-colors hover:bg-[#F03333]"
        >
          <MessageCircle className="h-4.5 w-4.5" />
          <span className="hidden sm:inline">Live Chat</span>
        </button>
      </div>
    </div>
  );
}
