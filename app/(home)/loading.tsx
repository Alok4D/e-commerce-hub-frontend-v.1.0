import TopHeader from "./_components/TopHeader";
import MainHeader from "./_components/MainHeader";
// import Footer from "./_components/Footer";
import ElehausFooter from "./_components/ElehausFooter";
import { HomeSkeletonBody } from "./_components/HomeSkeleton";

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-white font-open-sans text-[#333e48]">
      <TopHeader />
      <MainHeader />
      <HomeSkeletonBody />
      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
