import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import { ProductDetailSkeleton } from "./_components/ProductDetailSkeleton";

export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <ProductDetailSkeleton />
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
