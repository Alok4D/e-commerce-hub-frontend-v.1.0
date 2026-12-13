import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
import Footer from "@/app/(home)/_components/Footer";
import ShopCarouselRow from "@/app/shop/_components/ShopCarouselRow";
import { digicDealsProducts } from "@/app/(home)/_components/digic-deals/digicDealsData";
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

      <main className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mt-10">
          <ShopCarouselRow
            title="Related Products"
            products={digicDealsProducts}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
