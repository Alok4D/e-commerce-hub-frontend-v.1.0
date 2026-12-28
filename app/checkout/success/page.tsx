import { Suspense } from "react";
import Link from "next/link";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import CheckoutSuccessClient from "./_components/CheckoutSuccessClient";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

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
            <Link
              href="/checkout"
              className="transition-colors hover:text-[#F03333]"
            >
              Checkout
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">Payment Success</span>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[680px] px-4 py-16 text-center text-[13px]">
            Verifying payment...
          </div>
        }
      >
        <CheckoutSuccessClient />
      </Suspense>

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
