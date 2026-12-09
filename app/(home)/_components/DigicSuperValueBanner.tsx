import Link from "next/link";

export default function DigicSuperValueBanner() {
  return (
    <section
      className="mb-[80px] w-full bg-cover bg-center bg-no-repeat px-[15px] pb-[90px] pt-[80px] font-poppins"
      style={{
        backgroundImage: "url('/images/digic-banners/super-value-deals.jpg')",
      }}
    >
      <div className="mx-auto max-w-[1430px] text-center">
        <h2 className="mb-[12px] text-[14px] font-medium uppercase leading-[14px] tracking-[0.02em] text-black">
          SUPER VALUE DEALS 2021
        </h2>

        <h2 className="mb-[15px] text-[26px] font-medium leading-[35px] text-black sm:text-[30px]">
          Save more with coupons
          <br />
          and 70% off
        </h2>

        <div className="flex justify-center">
          <Link
            href="/shop"
            className="group inline-flex h-[28px] items-center rounded-[20px] bg-white pl-[12px] pr-[6px] text-[12px] font-medium leading-[28px] text-black transition-all duration-200 hover:bg-[#F03333] hover:text-white"
          >
            <span>Shop now</span>
            <span className="ml-[8px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F03333] text-white transition-all duration-200 group-hover:bg-white group-hover:text-[#F03333]">
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
