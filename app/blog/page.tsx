import { Suspense } from "react";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import BlogListingClient from "./_components/BlogListingClient";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <BlogListingClient />
      </Suspense>
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
