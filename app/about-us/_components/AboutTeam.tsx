import { Facebook, Twitter, Instagram } from "lucide-react";
import { ABOUT_TEAM } from "./aboutData";

export default function AboutTeam() {
  return (
    <section className="mx-auto mb-[100px] mt-[90px] max-w-[1440px] px-4 sm:px-6 lg:mb-[170px] lg:px-8">
      <h2 className="mb-[20px] text-center text-[30px] font-semibold text-black md:mb-10 md:text-[40px]">
        Our teams
      </h2>

      <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
        {ABOUT_TEAM.map((member) => (
          <div key={member.name} className="group text-center">
            <div className="relative mb-5 overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Social icons on hover */}
              <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2.5 bg-black/40 py-3 transition-transform duration-300 group-hover:translate-y-0">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#F03333] hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
            <h3 className="text-[18px] font-medium text-black">{member.name}</h3>
            <p className="mt-1 text-[14px] text-[#636363]">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
