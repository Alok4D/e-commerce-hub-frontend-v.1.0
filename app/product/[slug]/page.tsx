import Link from "next/link";
import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
import Footer from "@/app/(home)/_components/Footer";
import ShopCarouselRow from "@/app/shop/_components/ShopCarouselRow";
import { digicDealsProducts } from "@/app/(home)/_components/digic-deals/digicDealsData";
import { getProductBySlug } from "./_components/productLookup";
import ProductGallery from "./_components/ProductGallery";
import ProductSummary from "./_components/ProductSummary";
import ProductTabs from "./_components/ProductTabs";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      {/* Breadcrumb */}
      <div
        className="mb-[35px] w-full bg-cover bg-center bg-no-repeat py-[30px]"
        style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
            <Link href="/" className="transition-colors hover:text-[#F03333]">
              Home
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <Link href="/shop" className="transition-colors hover:text-[#F03333]">
              Shop
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <Link
              href={`/category/${product.categorySlug}`}
              className="transition-colors hover:text-[#F03333]"
            >
              {product.category}
            </Link>
            <span className="text-[#999999]">&gt;</span>
            <span className="text-[#F03333]">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Main Product Content */}
      <main className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ProductGallery
            title={product.title}
            images={product.images}
            discountBadge={product.discountBadge}
            isHot={product.isHot}
            outOfStock={product.outOfStock}
          />
          <ProductSummary product={product} />
        </div>

        <ProductTabs product={product} />

        <div className="mt-12">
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
