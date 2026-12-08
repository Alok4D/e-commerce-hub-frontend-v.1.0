import { MapPin, Clock, Headphones } from "lucide-react";

export default function ContactInfoCard() {
  return (
    <div className="relative z-10 w-full max-w-[570px] rounded-tr-[60px] bg-[#2848D1] p-[30px] text-white sm:rounded-tr-[100px] sm:p-[50px] lg:-mt-[174px] xl:p-[90px]">
      {/* Our Store */}
      <div>
        <div className="mb-[25px] flex items-center gap-[20px] border-b border-white/[0.21] pb-[20px]">
          <MapPin className="h-6 w-6 shrink-0 text-white" strokeWidth={1.8} />
          <h3 className="text-[18px] font-semibold text-white sm:text-[20px] xl:text-[22px]">
            Our Store
          </h3>
        </div>
        <p className="mb-[45px] text-[14px] leading-[1.75] text-white sm:mb-[60px]">
          17 Princess Road London, Greater London
          <br />
          NW1 8JR, UK
        </p>
      </div>

      {/* Hours of Operation */}
      <div>
        <div className="mb-[25px] flex items-center gap-[20px] border-b border-white/[0.21] pb-[20px]">
          <Clock className="h-6 w-6 shrink-0 text-white" strokeWidth={1.8} />
          <h3 className="text-[18px] font-semibold text-white sm:text-[20px] xl:text-[22px]">
            Hours of Operation
          </h3>
        </div>
        <div className="mb-[45px] text-[14px] leading-[1.8] text-white sm:mb-[60px]">
          <p>Monday &ndash; Saturday : 8 AM &ndash; 6 PM</p>
          <p>Sunday : Close</p>
        </div>
      </div>

      {/* Careers */}
      <div>
        <div className="mb-[25px] flex items-center gap-[20px] border-b border-white/[0.21] pb-[20px]">
          <Headphones className="h-6 w-6 shrink-0 text-white" strokeWidth={1.8} />
          <h3 className="text-[18px] font-semibold text-white sm:text-[20px] xl:text-[22px]">
            Careers
          </h3>
        </div>
        <p className="text-[14px] leading-[1.8] text-white">
          If you&rsquo;re interested in employment opportunities at Digic,
          please email us:{" "}
          <a
            href="mailto:support@digic.com"
            className="inline-block bg-[#ffc000] px-1.5 py-0.5 font-medium text-black transition-opacity hover:opacity-90"
          >
            support@digic.com
          </a>
        </p>
      </div>
    </div>
  );
}
