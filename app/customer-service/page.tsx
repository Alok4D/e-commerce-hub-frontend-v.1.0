import Link from "next/link";
import { Headphones, Truck, RefreshCw, MessageSquare } from "lucide-react";
import StoreInfoShell from "@/app/_components/StoreInfoShell";

const CARDS = [
  {
    icon: Truck,
    title: "Order Tracking & Delivery",
    desc: "Check live order milestones using your Order ID and billing email.",
    cta: "Track Order",
    href: "/track-order",
  },
  {
    icon: RefreshCw,
    title: "Returns & Exchange",
    desc: "7-day unopened replacement & 48-hour DOA claim process for eligible electronics.",
    cta: "View Return Policy",
    href: "/returns-exchange",
  },
  {
    icon: Headphones,
    title: "Warranty & Product Support",
    desc: "Official brand warranty registration, troubleshooting & service center locations.",
    cta: "Product Support",
    href: "/product-support",
  },
  {
    icon: MessageSquare,
    title: "Direct Support Ticket",
    desc: "Need help with bulk B2B pricing, delivery changes, or order questions?",
    cta: "Contact Support",
    href: "/contact",
  },
];

export default function CustomerServicePage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="Customer Service"
      title="Customer Service Hub"
      subtitle="We are here 24/7 to help with your orders, B2B quotes, returns, and technical product questions."
      activeHref="/customer-service"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CARDS.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className="flex flex-col justify-between border border-[#ebebeb] bg-white p-6"
            >
              <div>
                <div className="mb-3 flex h-10 w-10 items-center justify-center border border-[#ebebeb] bg-[#fafafa] text-[#F03333]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-[17px] font-semibold text-black">
                  {c.title}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-[#636363]">
                  {c.desc}
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href={c.href}
                  className="inline-block bg-black px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
                >
                  {c.cta}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </StoreInfoShell>
  );
}
