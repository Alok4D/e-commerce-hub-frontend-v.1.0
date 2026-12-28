import React, { Suspense } from "react";
import TopHeader from "../(home)/_components/TopHeader";
import MainHeader from "../(home)/_components/MainHeader";
// import Footer from "../(home)/_components/Footer";
import ElehausFooter from "../(home)/_components/ElehausFooter";
import ShopBreadcrumb from "./_components/ShopBreadcrumb";
import ShopClient from "./_components/ShopClient";
import { ShopSkeletonBody } from "./_components/ShopSkeleton";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <ShopBreadcrumb />
      <Suspense fallback={<ShopSkeletonBody />}>
        <ShopClient />
      </Suspense>
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
