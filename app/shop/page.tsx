import TopHeader from "../(home)/_components/TopHeader";
import MainHeader from "../(home)/_components/MainHeader";
import Footer from "../(home)/_components/Footer";
import ShopBreadcrumb from "./_components/ShopBreadcrumb";
import ShopClient from "./_components/ShopClient";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <ShopBreadcrumb />
      <ShopClient />
      <Footer />
    </div>
  );
}
