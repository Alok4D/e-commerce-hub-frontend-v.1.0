import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
import Footer from "@/app/(home)/_components/Footer";
import { getCategoryMeta } from "./_components/categoryConfig";
import CategoryBreadcrumb from "./_components/CategoryBreadcrumb";
import CategoryClient from "./_components/CategoryClient";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const meta = getCategoryMeta(slug);

  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />
      <CategoryBreadcrumb title={meta.title} description={meta.description} />
      <CategoryClient initialCategory={meta.categoryFilter} />
      <Footer />
    </div>
  );
}
