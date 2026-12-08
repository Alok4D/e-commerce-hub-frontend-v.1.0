import { Check } from "lucide-react";
import { ABOUT_SERVICES } from "./aboutData";

export default function AboutServices() {
  return (
    <section className="mx-auto mb-[50px] max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src="/images/about/about-2.jpg"
            alt="What can we do for you"
            className="w-full max-w-[560px] object-contain"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="pb-10 text-[28px] font-semibold text-black lg:text-[30px] xl:text-[40px]">
            What can we do for you ?
          </h2>

          <div className="space-y-[25px]">
            {ABOUT_SERVICES.map((service, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-5 rounded-[40px] border border-[#E4E4E4] px-[30px] py-[25px] transition-colors hover:border-[#FF9125] sm:flex-row sm:items-center sm:rounded-[200px]"
              >
                <span className="flex h-[57px] w-[57px] shrink-0 items-center justify-center rounded-full bg-[#FF9125] text-white">
                  <Check className="h-[18px] w-[18px]" strokeWidth={3} />
                </span>
                <div>
                  <h3 className="mb-2.5 text-[22px] font-semibold text-black sm:mb-0">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-[#636363]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
