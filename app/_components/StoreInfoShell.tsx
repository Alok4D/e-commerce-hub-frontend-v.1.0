import React from "react";
import Link from "next/link";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";

interface QuickLink {
  label: string;
  href: string;
}

const SUPPORT_LINKS: QuickLink[] = [
  { label: "Customer Service", href: "/customer-service" },
  { label: "Track Your Order", href: "/track-order" },
  { label: "Store Locator", href: "/store-locator" },
  { label: "Returns & Exchange", href: "/returns-exchange" },
  { label: "Product Support & Warranty", href: "/product-support" },
  { label: "Frequently Asked Questions", href: "/faqs" },
  { label: "Terms & Privacy Policy", href: "/terms" },
  { label: "Contact Us", href: "/contact" },
];

interface StoreInfoShellProps {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  activeHref?: string;
  children: React.ReactNode;
}

export default function StoreInfoShell({
  breadcrumbLabel,
  title,
  subtitle,
  activeHref,
  children,
}: StoreInfoShellProps) {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      {/* Breadcrumb */}
      <div
        className="mb-[35px] w-full bg-cover bg-center bg-no-repeat py-[30px]"
        style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
            <Link href="/" className="transition-colors hover:text-[#F03333]">
              Home
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">{breadcrumbLabel}</span>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-[#ebebeb] pb-5">
          <h1 className="text-[26px] font-semibold text-black sm:text-[30px]">
            {title}
          </h1>
          <p className="mt-1.5 max-w-3xl text-[13.5px] leading-[1.7] text-[#636363]">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Sticky Support Menu */}
          <aside className="border border-[#ebebeb] bg-white p-6 lg:sticky lg:top-6 lg:col-span-3">
            <h2 className="mb-4 border-b border-[#ebebeb] pb-3 text-[15px] font-semibold uppercase tracking-[0.04em] text-black">
              Help & Policies
            </h2>
            <ul className="divide-y divide-[#f2f2f2] text-[13px]">
              {SUPPORT_LINKS.map((item) => {
                const active = activeHref === item.href;
                return (
                  <li key={item.href} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={item.href}
                      className={`block transition-colors hover:text-[#F03333] ${
                        active ? "font-semibold text-[#F03333]" : "text-[#636363]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Page Content */}
          <div className="min-w-0 space-y-6 lg:col-span-9">{children}</div>
        </div>
      </main>

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
