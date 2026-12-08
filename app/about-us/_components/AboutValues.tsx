import { HeartHandshake, MessagesSquare, Target } from "lucide-react";
import { ABOUT_VALUES } from "./aboutData";

const ICONS = {
  selfless: HeartHandshake,
  communication: MessagesSquare,
  results: Target,
} as const;

export default function AboutValues() {
  return (
    <section className="w-full bg-[#F4F4F4] py-[85px] xl:py-[120px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-[30px] px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {ABOUT_VALUES.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <div
              key={item.id}
              className="group rounded-tr-[100px] bg-white px-5 py-[30px] text-center transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] xl:px-[45px] xl:pb-[90px] xl:pt-[95px]"
            >
              <div className="mb-5 flex justify-center">
                <Icon
                  className="h-[50px] w-[50px] text-[#F03333] transition-transform duration-300 group-hover:-translate-y-1 xl:h-[80px] xl:w-[80px]"
                  strokeWidth={1.2}
                />
              </div>
              <h3 className="mb-4 text-[20px] font-semibold text-black xl:text-[26px]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#636363]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
