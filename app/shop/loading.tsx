import TopHeader from "../(home)/_components/TopHeader";
import MainHeader from "../(home)/_components/MainHeader";
import Footer from "../(home)/_components/Footer";
import ShopBreadcrumb from "./_components/ShopBreadcrumb";
import { ShopSkeletonBody } from "./_components/ShopSkeleton";

export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <ShopBreadcrumb />
      <ShopSkeletonBody />
      <Footer />
    </div>
  );
}
