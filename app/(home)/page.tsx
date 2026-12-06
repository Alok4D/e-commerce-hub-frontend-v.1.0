import TopHeader from "./_components/TopHeader";
import MainHeader from "./_components/MainHeader";
import HeroSection from "./_components/HeroSection";
import DigicCategoriesSection from "./_components/DigicCategoriesSection";
import DealsOfTheDay from "./_components/DealsOfTheDay";
import DigicDealsSection from "./_components/DigicDealsSection";
import DigicDualBanners from "./_components/DigicDualBanners";
import DigicSuperValueBanner from "./_components/DigicSuperValueBanner";
import FullPromoBanner from "./_components/sections/FullPromoBanner";
import PopularCategories from "./_components/sections/PopularCategories";
import MidPromoBanners from "./_components/sections/MidPromoBanners";
import CategoryProductShowcase from "./_components/sections/CategoryProductShowcase";
import RecommendationSection from "./_components/sections/RecommendationSection";
import BottomPromoBanners from "./_components/sections/BottomPromoBanners";
import BrandCarousel from "./_components/sections/BrandCarousel";
import Footer from "./_components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-open-sans text-[#333e48]">
      <TopHeader />
      <MainHeader />
      <HeroSection />
      <DigicCategoriesSection />
      {/* <DealsOfTheDay /> */}
      <DigicDealsSection />
      <DigicDualBanners />
      <DigicSuperValueBanner />
      <FullPromoBanner />
      {/* <PopularCategories /> */}
      <MidPromoBanners />
      {/* <CategoryProductShowcase
        title="Headphones"
        tabs={["Top 20", "Accessories", "All in One", "Audio Speakers"]}
        bannerImage="/images/sections/side-banner-1.jpg"
        bannerAlt="Headphones promo"
      />
      <CategoryProductShowcase
        title="Smartphones & Tablets"
        tabs={["Top 20", "Smartphones", "Tablets", "Accessories"]}
        bannerImage="/images/sections/side-banner-2.jpg"
        bannerAlt="Smartphones and tablets promo"
      /> */}
      <RecommendationSection />
      <BottomPromoBanners />
      <BrandCarousel />
      <Footer />
    </div>
  );
}
