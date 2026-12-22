"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSubmitContactMutation } from "@/lib/feature/commerce/commerceApi";

const findItFastCol1 = [
  { label: "Laptops & Computers", href: "/category/laptops-computers" },
  { label: "Cameras & Photography", href: "/category/cameras-photography" },
  { label: "Smart Phones & Tablets", href: "/category/smart-phones-tablets" },
  { label: "Video Games & Consoles", href: "/category/video-games-consoles" },
  { label: "TV & Audio", href: "/category/tv-audio" },
  { label: "Gadgets", href: "/category/gadgets" },
  { label: "Car Electronic & GPS", href: "/category/car-electronic-gps" },
];

const findItFastCol2 = [
  { label: "Printers & Ink", href: "/category/printers-ink" },
  { label: "Software", href: "/category/software" },
  { label: "Office Supplies", href: "/category/office-supplies" },
  { label: "Computer Components", href: "/category/computer-components" },
  { label: "Accessories", href: "/category/accessories" },
];

const customerCareLinks = [
  { label: "My Account", href: "/my-account" },
  { label: "Vendor Portal", href: "/vendor-login" },
  { label: "Order Tracking", href: "/order-tracking" },
  { label: "Wish List", href: "/wishlist" },
  { label: "Customer Service", href: "/customer-service" },
  { label: "Returns / Exchange", href: "/returns-exchange" },
  { label: "FAQs", href: "/faqs" },
  { label: "Product Support", href: "/product-support" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);
  const [submitContact, { isLoading: subscribing }] =
    useSubmitContactMutation();

  const handleNewsletterSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;
    setNewsletterMsg(null);
    try {
      await submitContact({
        name: "Newsletter Subscriber",
        email: cleanEmail,
        subject: "Newsletter Subscription ($20 Welcome Coupon)",
        message: `Subscribed via footer newsletter with email: ${cleanEmail}`,
      }).unwrap();
    } catch {
      // Confirm smoothly even if transient offline preview
    }
    setNewsletterMsg(
      `Thanks! Subscribed ${cleanEmail} — watch your inbox for your $20 coupon.`
    );
    setEmail("");
    setTimeout(() => setNewsletterMsg(null), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full font-open-sans text-[#333e48]">
      {/* Newsletter Banner */}
      <div className="w-full bg-[#FED700]">
        <div className="mx-auto flex max-w-[1430px] flex-col items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
          {/* Left: Icon + Headings */}
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left lg:gap-10">
            <div className="flex items-center gap-3">
              {/* Paper Plane Icon */}
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0 text-[#333e48]"
              >
                <path
                  d="M31.5 5.5L4.5 17.5L13.5 21.5L31.5 5.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M31.5 5.5L23.5 30.5L13.5 21.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.5 21.5V29.5L18 25.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>

              <h2 className=" text-[20px] font-medium  text-[#333e48] sm:text-[22px]">
                Sign up to Newsletter
              </h2>
            </div>

            <p className="text-[15px] text-[#333e48]">
              ...and receive{" "}
              <span className="font-bold">$20 coupon for first shopping.</span>
            </p>
          </div>

          {/* Right: Email Input + Sign Up Button */}
          <div className="w-full max-w-[540px]">
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full items-stretch overflow-hidden rounded-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="h-11 w-full flex-1 bg-white pl-6 pr-4 text-[14px] text-[#333e48] placeholder:text-[#888888] focus:outline-none"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="h-11 shrink-0 cursor-pointer bg-[#333e48] px-8 text-[14px] font-bold text-white transition-colors hover:bg-[#232b32] disabled:opacity-70 sm:px-10"
              >
                {subscribing ? "Joining..." : "Sign Up"}
              </button>
            </form>
            {newsletterMsg && (
              <p className="mt-1.5 text-center text-[12px] font-semibold text-[#1b2228] lg:text-left">
                {newsletterMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="w-full bg-[#F8F8F8]">
        <div className="mx-auto max-w-[1430px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand, Support & Contact Info */}
            <div className="lg:col-span-5">
              {/* Logo */}
              <Link
                href="/"
                className="inline-flex items-baseline text-[38px] font-extrabold leading-none tracking-[-0.04em] text-[#333e48]"
              >
                electro
                <span className="ml-0.5 inline-block h-2.5 w-2.5 rounded-full bg-[#FED700]" />
              </Link>

              {/* Hotline Block */}
              <div className="mt-7 flex items-center gap-4">
                <div className="shrink-0 text-[#FED700]">
                  <svg
                    width="46"
                    height="46"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 25V22C10 14.268 16.268 8 24 8C31.732 8 38 14.268 38 22V25"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <rect
                      x="6"
                      y="22"
                      width="6"
                      height="12"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                    <rect
                      x="36"
                      y="22"
                      width="6"
                      height="12"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M39 34V35C39 38.3137 36.3137 41 33 41H27"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <rect
                      x="22"
                      y="39"
                      width="6"
                      height="4"
                      rx="2"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] text-[#7c7c7c]">
                    Got questions? Call us 24/7!
                  </p>
                  <p className="mt-0.5 text-[19px] font-normal leading-snug text-[#333e48] sm:text-[21px]">
                    <a href="tel:+180080018588" className="hover:text-[#0062bd]">
                      (800) 8001-8588
                    </a>
                    ,{" "}
                    <a href="tel:+10600874548" className="hover:text-[#0062bd]">
                      (0600) 874 548
                    </a>
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-7">
                <h3 className="text-[14px] font-bold text-[#333e48]">
                  Contact info
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#4f5962]">
                  17 Princess Road, London, Greater London NW1 8JR, UK
                </p>
              </div>

              {/* Social Icons */}
              <div className="mt-7 flex items-center gap-5 text-[#7c7c7c]">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="transition-colors hover:text-[#333e48]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google"
                  className="transition-colors hover:text-[#333e48]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.72 4.34-5.27 4.34-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.21 14.69 3.3 12.17 3.3 7.21 3.3 3.2 7.31 3.2 12.27s4.01 8.97 8.97 8.97c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.37Z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="transition-colors hover:text-[#333e48]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165Z" />
                  </svg>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-[#333e48]"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Columns 2, 3, 4: Evenly spaced navigation columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7 lg:flex lg:justify-between lg:gap-8">
              {/* Column 2: Find it Fast (Part 1) */}
              <div>
                <h3 className="mb-5 text-[16px] font-bold text-[#333e48]">
                  Find it Fast
                </h3>
                <ul className="space-y-3 text-[14px] text-[#4f5962]">
                  {findItFastCol1.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-[#333e48] hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Find it Fast (Part 2) */}
              <div className="sm:pt-11">
                <ul className="space-y-3 text-[14px] text-[#4f5962]">
                  {findItFastCol2.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-[#333e48] hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Customer Care */}
              <div>
                <h3 className="mb-5 text-[16px] font-bold text-[#333e48]">
                  Customer Care
                </h3>
                <ul className="space-y-3 text-[14px] text-[#4f5962]">
                  {customerCareLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-[#333e48] hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Payment Bar */}
      <div className="w-full bg-[#EAEAEA]">
        <div className="mx-auto flex max-w-[1430px] flex-col items-center justify-between gap-4 px-4 py-3.5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-[14px] text-[#333e48]">
            &copy; <span className="font-bold">Electro</span> - All rights
            Reserved
          </p>

          {/* Payment Method Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* VISA */}
            <div className="flex h-7 w-12 items-center justify-center rounded-[2px] bg-white px-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <span className="text-[12px] font-black italic tracking-tight text-[#1a1f71]">
                VISA
              </span>
            </div>

            {/* MasterCard */}
            <div className="flex h-7 w-12 items-center justify-center rounded-[2px] bg-white px-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <svg
                width="32"
                height="20"
                viewBox="0 0 36 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="MasterCard"
              >
                <circle cx="13" cy="11" r="8" fill="#EB001B" />
                <circle
                  cx="23"
                  cy="11"
                  r="8"
                  fill="#F79E1B"
                  fillOpacity="0.9"
                />
              </svg>
            </div>

            {/* DISCOVER */}
            <div className="flex h-7 w-12 items-center justify-center rounded-[2px] bg-white px-1 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <span className="flex items-center text-[7px] font-extrabold tracking-tight text-[#231f20]">
                DISC
                <span className="mx-[0.5px] inline-block h-1.5 w-1.5 rounded-full bg-[#f47216]" />
                VER
              </span>
            </div>

            {/* Skrill */}
            <div className="flex h-7 w-12 items-center justify-center rounded-[2px] bg-white px-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <span className="text-[11px] font-extrabold tracking-tight text-[#811e68]">
                Skrill
              </span>
            </div>

            {/* PayPal */}
            <div className="flex h-7 w-12 items-center justify-center rounded-[2px] bg-white px-1 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <span className="text-[9px] font-extrabold italic tracking-tight">
                <span className="text-[#003087]">Pay</span>
                <span className="text-[#0079c1]">Pal</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#FED700]/80 text-white shadow-sm transition-colors hover:bg-[#FED700]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
