import Link from "next/link";
import { ShieldCheck, Wrench, PhoneCall } from "lucide-react";
import StoreInfoShell from "@/app/_components/StoreInfoShell";

export default function ProductSupportPage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="Product Support"
      title="Product Support & Official Warranty"
      subtitle="Technical assistance, official brand warranty coverage, and service center guidance for every device sold on Electro."
      activeHref="/product-support"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="border border-[#ebebeb] bg-white p-6">
          <ShieldCheck className="mb-3 h-6 w-6 text-[#F03333]" />
          <h2 className="text-[16px] font-semibold text-black">
            Official Warranty Tiers
          </h2>
          <p className="mt-2 text-[13px] leading-[1.7]">
            Products carry 2 Years Official, 1 Year Official, or 6 Months Seller
            warranty clearly displayed on each product page and invoice.
          </p>
        </div>

        <div className="border border-[#ebebeb] bg-white p-6">
          <Wrench className="mb-3 h-6 w-6 text-black" />
          <h2 className="text-[16px] font-semibold text-black">
            Hardware Diagnostics
          </h2>
          <p className="mt-2 text-[13px] leading-[1.7]">
            Bring any laptop, audio gear, or smart device with your Order ID to
            our Dhaka or Chattogram hub for same-day hardware testing.
          </p>
        </div>

        <div className="border border-[#ebebeb] bg-white p-6">
          <PhoneCall className="mb-3 h-6 w-6 text-[#F03333]" />
          <h2 className="text-[16px] font-semibold text-black">
            24/7 Tech Hotline
          </h2>
          <p className="mt-2 text-[13px] leading-[1.7]">
            Call +060 (800) 801-858 or email info@electro.com for setup guidance,
            firmware updates, or B2B bulk support.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border border-[#ebebeb] bg-[#fafafa] p-6">
        <div>
          <h3 className="text-[16px] font-semibold text-black">
            Need Direct Technical Help?
          </h3>
          <p className="mt-1 text-[13px] text-[#636363]">
            Submit your Order ID and device model via our support form.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-black px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
        >
          Open Support Ticket
        </Link>
      </div>
    </StoreInfoShell>
  );
}
