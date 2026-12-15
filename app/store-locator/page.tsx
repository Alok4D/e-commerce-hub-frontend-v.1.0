import Link from "next/link";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import StoreInfoShell from "@/app/_components/StoreInfoShell";

const STORES = [
  {
    name: "Electro Flagship Experience Center — Dhaka",
    badge: "Flagship & Pickup Hub",
    address: "Level 4, Multiplan Center & Bashundhara City, Panthapath, Dhaka 1205",
    phone: "+880 1712-801858",
    hours: "Sat – Thu: 10:00 AM – 9:00 PM (Closed Friday)",
    services: ["Local Store Pickup", "Official Warranty Desk", "B2B Bulk Inquiries"],
  },
  {
    name: "Electro Banani Showroom — Dhaka North",
    badge: "Express Pickup",
    address: "House 42, Road 11, Block F, Banani, Dhaka 1213",
    phone: "+880 1712-874548",
    hours: "Daily: 10:30 AM – 8:30 PM",
    services: ["Local Store Pickup", "Audio & Laptop Demo Zone"],
  },
  {
    name: "Electro Chattogram Service Hub",
    badge: "Regional Hub",
    address: "GEC Circle, CDA Avenue, East Nasirabad, Chattogram 4000",
    phone: "+880 1811-445590",
    hours: "Sat – Thu: 10:00 AM – 8:00 PM",
    services: ["Local Store Pickup", "Technical Diagnostics"],
  },
  {
    name: "Electro London Head Office",
    badge: "International Desk",
    address: "17 Princess Road, London, Greater London NW1 8JR, UK",
    phone: "(800) 8001-8588",
    hours: "Mon – Fri: 9:00 AM – 6:00 PM GMT",
    services: ["Corporate & Wholesale Accounts", "Partner Support"],
  },
];

export default function StoreLocatorPage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="Store Locator"
      title="Store Locator & Pickup Centers"
      subtitle="Visit an Electro showroom for hands-on product demos, warranty support, or instant Local Store Pickup."
      activeHref="/store-locator"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {STORES.map((store) => (
          <div
            key={store.name}
            className="flex flex-col justify-between border border-[#ebebeb] bg-white p-6 transition-colors hover:border-black"
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#F03333]">
                  <MapPin className="h-3.5 w-3.5" />
                  {store.badge}
                </span>
              </div>
              <h2 className="text-[17px] font-semibold text-black">
                {store.name}
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-[#636363]">
                {store.address}
              </p>

              <div className="mt-4 space-y-2 border-t border-[#f2f2f2] pt-4 text-[13px]">
                <div className="flex items-center gap-2 text-black">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#F03333]" />
                  <span>{store.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-[#636363]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-black" />
                  <span>{store.hours}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {store.services.map((srv) => (
                  <span
                    key={srv}
                    className="border border-[#ebebeb] bg-[#fafafa] px-2.5 py-1 text-[11px] font-medium text-black"
                  >
                    {srv}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.05em] text-black transition-colors hover:text-[#F03333]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Schedule Visit or Pickup</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </StoreInfoShell>
  );
}
