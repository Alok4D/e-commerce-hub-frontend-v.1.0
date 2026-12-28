"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Rss } from "lucide-react";
import {
  useGetStorefrontHomeQuery,
  useSubscribeNewsletterMutation,
} from "@/lib/feature/catalog/catalogApi";

const FOOTER_LINK_COLUMNS = [
  {
    id: "information",
    title: "Information",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Delivery information", href: "/my-account" },
      { label: "Privacy Policy", href: "/contact" },
      { label: "Sales", href: "/shop" },
      { label: "Terms & Conditions", href: "/contact" },
      { label: "Shipping Policy", href: "/contact" },
      { label: "EMI Payment", href: "/contact" },
    ],
  },
  {
    id: "account",
    title: "Account",
    links: [
      { label: "My account", href: "/my-account" },
      { label: "My orders", href: "/my-account" },
      { label: "Returns", href: "/my-account" },
      { label: "Shipping", href: "/my-account" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "How Does It Work", href: "/contact" },
      { label: "Merchant Sign Up", href: "/my-account" },
    ],
  },
  {
    id: "store",
    title: "Store",
    links: [
      { label: "Affiliate", href: "/shop" },
      { label: "Bestsellers", href: "/shop" },
      { label: "Discount", href: "/shop" },
      { label: "Latest products", href: "/shop" },
      { label: "Sale", href: "/shop" },
      { label: "All Collection", href: "/shop" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;

export default function ElehausFooter() {
  const { data: storefrontRes } = useGetStorefrontHomeQuery();
  const [subscribeNewsletter, { isLoading: isSubscribing }] =
    useSubscribeNewsletterMutation();
  const footerSetting = storefrontRes?.data?.settings?.footer;

  const newsletterTitle =
    footerSetting?.newsletterTitle || "Join our newsletter & 10% Off";
  const newsletterSubtitle =
    footerSetting?.newsletterSubtitle ||
    "Sign up for our newsletter to get up-to-date from us";
  const contactEmail = footerSetting?.contactEmail || "demo@example.com";
  const contactAddressLine1 =
    footerSetting?.contactAddressLine1 || "Your address goes here.";
  const contactAddressLine2 =
    footerSetting?.contactAddressLine2 || "123, Address.";
  const contactPhones =
    footerSetting?.contactPhones && footerSetting.contactPhones.length > 0
      ? footerSetting.contactPhones
      : ["+ 0 123 456 789", "+ 0 129 456 789"];
  const copyrightBrand = footerSetting?.copyrightBrand || "Electro";

  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setFeedback(null);
    try {
      const res = await subscribeNewsletter({
        email: trimmed,
        source: "elehaus-footer",
      }).unwrap();
      setFeedback({
        type: "success",
        text: res.message || "Thank you for subscribing!",
      });
      setEmail("");
      setTimeout(() => setFeedback(null), 5000);
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ||
        "Could not subscribe right now. Please try again.";
      setFeedback({ type: "error", text: message });
    }
  };

  return (
    <div className="w-full font-work-sans">
      {/* ================= Newsletter Area (.newsletter-area) ================= */}
      <div
        className="w-full bg-[#3a3a3a] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/elehaus-footer/bg-newsletter.jpg')",
        }}
      >
        <div className="mx-auto max-w-[1780px] px-[15px]">
          <div className="py-[50px] lg:py-[28px]">
            <div className="grid grid-cols-1 items-center gap-[20px] lg:grid-cols-12 lg:gap-[30px]">
              {/* Left: Icon + Text (col-lg-5 offset-lg-1) */}
              <div className="lg:col-span-5 lg:col-start-2">
                <div className="flex flex-col items-center text-center lg:flex-row lg:text-left">
                  <img
                    src="/images/elehaus-footer/newsletter-icon.png"
                    alt="Newsletter"
                    className="mb-[10px] h-auto min-w-[50px] brightness-[100] lg:mb-0 lg:mr-[30px]"
                  />
                  <div>
                    <h3 className="mb-[1px] text-[22px] font-medium leading-[1.2] text-white xl:text-[26px]">
                      {newsletterTitle}
                    </h3>
                    <p className="m-0 text-[14px] leading-[1.6] text-white sm:text-[15px]">
                      {newsletterSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Pill Subscribe Form (col-lg-5 ms-lg-6) */}
              <div className="lg:col-span-5 lg:pl-[24px]">
                <form
                  onSubmit={handleSubscribe}
                  className="relative overflow-hidden rounded-[40px]"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Mail"
                    aria-label="Email address"
                    className="h-[52px] w-full rounded-[40px] border-none bg-[#dadbda] pl-[20px] pr-[136px] text-[14px] font-medium text-[#353535] outline-none placeholder:text-[#343333]"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="absolute right-0 top-0 inline-block h-[52px] w-[126px] cursor-pointer rounded-r-[40px] border-none bg-[#e73c17] px-[7px] py-[3px] font-poppins text-[14px] font-medium uppercase leading-[47px] text-white transition-colors duration-200 hover:bg-[#bd3113] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubscribing ? "..." : "Subscribe"}
                  </button>
                </form>
                {feedback && (
                  <p
                    className={`mt-2 text-center text-[13px] font-medium lg:text-left ${
                      feedback.type === "error"
                        ? "text-[#ffb4a2]"
                        : "text-white"
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Footer Area (.footer-area.footer-two-area) ================= */}
      <footer
        className="w-full bg-[#252525] bg-cover bg-center bg-no-repeat text-[#c8c8c8]"
        style={{
          backgroundImage: "url('/images/elehaus-footer/bg-footer.jpg')",
        }}
      >
        <div className="mx-auto max-w-[1780px] px-[15px]">
          {/* Footer Main (.footer-main) */}
          <div className="py-[50px] lg:pb-[48px] lg:pt-[64px]">
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 md:gap-[32px] lg:flex lg:flex-nowrap lg:justify-between lg:gap-[24px]">
              {/* Column 1: Download App */}
              <div className="lg:max-w-[340px]">
                <h4 className="mb-[24px] hidden text-[18px] font-medium uppercase text-[#c8c8c8] md:block">
                  Download App
                </h4>
                <button
                  type="button"
                  onClick={() => toggleSection("app")}
                  className={`flex w-full cursor-pointer items-center justify-between bg-[#353535] px-[20px] py-[13px] text-[15px] font-medium uppercase text-white md:hidden ${
                    openSections.app ? "rounded-t-[10px]" : "rounded-[10px]"
                  }`}
                >
                  <span>Download App</span>
                  {openSections.app ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </button>
                <div
                  className={`${
                    openSections.app
                      ? "block rounded-b-[10px] border border-[#353535] bg-[#3f3f3f] p-[22px]"
                      : "hidden"
                  } md:block md:border-none md:bg-transparent md:p-0`}
                >
                  <p className="mb-[26px] text-[15px] font-medium leading-[1.625] text-[#c8c8c8]">
                    Elehaus App is now available on App Store{" "}
                    <span className="md:block">
                      &amp; Google Play. Get it now.
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-[8px] sm:flex-nowrap">
                    <Link href="/shop" aria-label="Download on App Store">
                      <img
                        src="/images/elehaus-footer/store-apple.png"
                        alt="App Store"
                        width={160}
                        height={49}
                        className="h-auto w-[150px] object-contain 2xl:w-[160px]"
                      />
                    </Link>
                    <Link href="/shop" aria-label="Get it on Google Play">
                      <img
                        src="/images/elehaus-footer/store-android.png"
                        alt="Google Play"
                        width={160}
                        height={49}
                        className="h-auto w-[150px] object-contain 2xl:w-[160px]"
                      />
                    </Link>
                  </div>

                  {/* Exact Elehaus Colored Square Social Icons (.social-items) */}
                  <div className="mt-[27px] flex flex-wrap items-center gap-[5px]">
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#3b5998] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <svg
                        className="h-[15px] w-[15px]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.twitter.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#1da1f2] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <svg
                        className="h-[15px] w-[15px]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.youtube.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#cd201f] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <svg
                        className="h-[16px] w-[16px]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#0077b5] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <svg
                        className="h-[15px] w-[15px]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.rss.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="RSS"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#f26522] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <Rss className="h-[15px] w-[15px]" strokeWidth={2.4} />
                    </a>
                    <a
                      href="https://www.dribbble.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Dribbble"
                      className="flex h-[36px] w-[36px] items-center justify-center rounded-[4px] bg-[#ea4c89] text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <svg
                        className="h-[15px] w-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Columns 2, 3, 4: Information, Account, Store */}
              {FOOTER_LINK_COLUMNS.map((col) => {
                const isOpen = Boolean(openSections[col.id]);
                return (
                  <div key={col.id}>
                    <h4 className="mb-[24px] hidden text-[18px] font-medium uppercase text-[#c8c8c8] md:block">
                      {col.title}
                    </h4>
                    <button
                      type="button"
                      onClick={() => toggleSection(col.id)}
                      className={`flex w-full cursor-pointer items-center justify-between bg-[#353535] px-[20px] py-[13px] text-[15px] font-medium uppercase text-white md:hidden ${
                        isOpen ? "rounded-t-[10px]" : "rounded-[10px]"
                      }`}
                    >
                      <span>{col.title}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </button>
                    <ul
                      className={`${
                        isOpen
                          ? "block rounded-b-[10px] border border-[#353535] bg-[#3f3f3f] px-[22px] py-[20px]"
                          : "hidden"
                      } m-0 list-none space-y-[4px] md:block md:border-none md:bg-transparent md:p-0`}
                    >
                      {col.links.map((link) => (
                        <li key={link.label} className="text-[14px] xl:text-[16px]">
                          <Link
                            href={link.href}
                            className="inline-block leading-[1.7] text-[#c8c8c8] transition-colors duration-300 hover:text-[#e73c17]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {/* Column 5: Contact Us */}
              <div className="lg:max-w-[300px]">
                <h4 className="mb-[24px] hidden text-[18px] font-medium uppercase text-[#c8c8c8] md:block">
                  Contact Us
                </h4>
                <button
                  type="button"
                  onClick={() => toggleSection("contact")}
                  className={`flex w-full cursor-pointer items-center justify-between bg-[#353535] px-[20px] py-[13px] text-[15px] font-medium uppercase text-white md:hidden ${
                    openSections.contact ? "rounded-t-[10px]" : "rounded-[10px]"
                  }`}
                >
                  <span>Contact Us</span>
                  {openSections.contact ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </button>
                <div
                  className={`${
                    openSections.contact
                      ? "block rounded-b-[10px] border border-[#353535] bg-[#3f3f3f] p-[22px]"
                      : "hidden"
                  } md:block md:border-none md:bg-transparent md:p-0`}
                >
                  <p className="mb-[26px] text-[14px] font-medium leading-[1.625] text-[#c8c8c8] xl:text-[16px]">
                    If you have any question. please{" "}
                    <span className="md:block">
                      contact us{" "}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="font-bold text-[#e73c17] transition-colors duration-200 hover:text-[#bd3113]"
                      >
                        {contactEmail}
                      </a>
                    </span>
                  </p>

                  <div className="mb-[24px] flex items-center">
                    <img
                      src="/images/elehaus-footer/pin.png"
                      alt="Address"
                      className="mr-[26px] min-w-[25px] object-contain"
                    />
                    <p className="m-0 text-[14px] font-medium leading-[1.625] text-[#c8c8c8] xl:text-[16px]">
                      {contactAddressLine1}{" "}
                      {contactAddressLine2 && (
                        <span className="md:block">{contactAddressLine2}</span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center">
                    <img
                      src="/images/elehaus-footer/mobile.png"
                      alt="Phone"
                      className="mr-[26px] min-w-[25px] object-contain"
                    />
                    <div className="flex flex-col text-[14px] font-medium leading-[1.625] text-[#c8c8c8] xl:text-[16px]">
                      {contactPhones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                          className="transition-colors duration-200 hover:text-[#e73c17]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom (Compact Single-Row Bar) */}
          <div className="border-t border-white/[0.08] py-[18px]">
            <div className="flex flex-col items-center justify-between gap-[12px] md:flex-row md:pr-[130px]">
              <p className="m-0 text-center text-[13px] font-medium text-[#b8b8b8] md:text-left sm:text-[14px]">
                &copy; {new Date().getFullYear()}{" "}
                <Link
                  href="/"
                  className="font-semibold text-[#e73c17] transition-colors duration-200 hover:text-[#ff5733]"
                >
                  {copyrightBrand}
                </Link>
                . All rights reserved.
              </p>  

              <Link
                href="/shop"
                aria-label="Accepted payment methods"
                className="inline-flex items-center rounded-[8px] border border-white/10 bg-white/[0.04] px-[14px] py-[8px] transition-colors duration-200 hover:border-white/20"
              >
                <img
                  src="/images/elehaus-footer/payment.png"
                  alt="Accepted payment methods"
                  className="h-[22px] w-auto object-contain sm:h-[24px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
