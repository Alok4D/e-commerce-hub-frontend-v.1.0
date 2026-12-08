import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";
import { ABOUT_POLICIES, ABOUT_BRANDS } from "./aboutData";

const ICONS = {
  delivery: Truck,
  return: RotateCcw,
  payment: ShieldCheck,
  support: Headphones,
} as const;

export default function AboutPolicies() {
  return (
    <section className="w-full bg-[#F4F4F4] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Policies Bar */}
        <div className="mb-[30px] grid grid-cols-1 rounded-[10px] bg-white sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_POLICIES.map((policy) => {
            const Icon = ICONS[policy.id];
            return (
              <div
                key={policy.id}
                className="flex items-center gap-4 p-[15px] lg:justify-center lg:py-6"
              >
                <Icon className="h-10 w-10 shrink-0 text-[#F03333]" strokeWidth={1.3} />
                <div>
                  <h3 className="text-[14px] font-semibold uppercase leading-tight text-black">
                    {policy.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#636363]">
                    {policy.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Brands */}
        <div className="grid grid-cols-2 overflow-hidden rounded-[10px] bg-white sm:grid-cols-3 lg:grid-cols-6">
          {ABOUT_BRANDS.map((brand, i) => (
            <div
              key={brand}
              className="flex h-[110px] items-center justify-center border-[#ebebeb] px-4 [&:not(:last-child)]:border-r"
            >
              <img
                src={brand}
                alt={`Brand ${i + 1}`}
                className="max-h-[70px] w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
