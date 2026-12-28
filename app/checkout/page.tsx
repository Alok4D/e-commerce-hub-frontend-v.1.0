import { Suspense } from "react";
import Link from "next/link";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import CheckoutClient from "./_components/CheckoutClient";
import { CheckoutSkeleton } from "@/components/skeletons/CommerceSkeletons";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      {/* Breadcrumb */}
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
              href="/cart"
              className="transition-colors hover:text-[#F03333]"
            >
              Cart
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">Checkout</span>
          </div>
        </div>
      </div>

      <Suspense fallback={<CheckoutSkeleton />}>
        <CheckoutClient />
      </Suspense>
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
