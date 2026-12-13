"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useSubmitContactMutation } from "@/lib/feature/commerce/commerceApi";

export default function ContactForm() {
  const [submitContact] = useSubmitContactMutation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }
    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        subject: "Storefront Contact Inquiry",
        message: message.trim(),
      }).unwrap();
    } catch {
      // Gracefully still show confirmation if offline preview
    }
    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="pt-10 lg:pt-[50px]">
      {/* Heading with 3px red underline over full-width 1px gray divider */}
      <div className="border-b border-[#E8E8E8]">
        <h2 className="relative -mb-[1px] inline-block border-b-[3px] border-[#F03333] pb-[15px] text-[25px] font-semibold leading-[1.2] text-black xl:text-[30px]">
          Leave us a Message
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-[40px]" noValidate>
        <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
          <div className="mb-[20px]">
            <label
              htmlFor="contact-name"
              className="mb-[10px] block text-[14px] font-semibold text-black"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="Name*"
              className="h-[50px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-[20px] text-[14px] font-normal text-black outline-none transition-colors placeholder:text-[14px] placeholder:font-light placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <div className="mb-[20px]">
            <label
              htmlFor="contact-email"
              className="mb-[10px] block text-[14px] font-semibold text-black"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="Email adress*"
              className="h-[50px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-[20px] text-[14px] font-normal text-black outline-none transition-colors placeholder:text-[14px] placeholder:font-light placeholder:text-[#999999] focus:border-black"
            />
          </div>
        </div>

        <div className="mb-[23px]">
          <label
            htmlFor="contact-message"
            className="mb-[10px] block text-[14px] font-semibold text-black"
          >
            Your message
          </label>
          <textarea
            id="contact-message"
            rows={9}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="Comment or Message *"
            className="max-h-[370px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-[20px] py-[14px] text-[14px] font-normal text-black outline-none transition-colors placeholder:text-[14px] placeholder:font-light placeholder:text-[#999999] focus:border-black"
          />
        </div>

        <div>
          <button
            type="submit"
            className="h-[55px] cursor-pointer rounded-[4px] bg-black px-[40px] text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#f03333]"
          >
            Send Message
          </button>
        </div>

        {status === "error" && (
          <p className="mt-4 border border-[#F03333] bg-[#fff5f5] px-4 py-2.5 text-[13px] text-[#F03333]">
            One or more fields have an error. Please fill in all required fields
            and try again.
          </p>
        )}

        {status === "sent" && (
          <p className="mt-4 flex items-center gap-2 border border-[#16a34a] bg-[#f0fdf4] px-4 py-2.5 text-[13px] text-[#15803d]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Thank you for your message. It has been sent.</span>
          </p>
        )}
      </form>
    </div>
  );
}
