import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import StoreProfileClient from "./_components/StoreProfileClient";

interface StorePageProps {
  params: Promise<{ slug: string }>;
}

export default async function PublicStorePage({ params }: StorePageProps) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      <StoreProfileClient slug={slug} />

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
