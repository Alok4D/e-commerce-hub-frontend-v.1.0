import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import ProductDetailClient from "./_components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      <ProductDetailClient slug={slug} />

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
