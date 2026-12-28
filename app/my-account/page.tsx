import Link from "next/link";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import MyAccountClient from "./_components/MyAccountClient";

export default function MyAccountPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      {/* Breadcrumb matching /blog (BlogBreadcrumb) */}
      <div
        className="mb-[45px] w-full bg-cover bg-center bg-no-repeat py-[30px]"
        style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h1 className="mb-1.5 text-[28px] font-semibold leading-[1.2] text-black sm:text-[34px]">
            My Account
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
            <Link href="/" className="transition-colors hover:text-[#F03333]">
              Home
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">My Account</span>
          </div>
        </div>
      </div>

      <MyAccountClient />
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
