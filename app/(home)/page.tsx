import TopHeader from "./_components/TopHeader";
import MainHeader from "./_components/MainHeader";
import HeroSection from "./_components/HeroSection";
import HeroHome10Section from "./_components/HeroHome10Section";
import DigicCategoriesSection from "./_components/DigicCategoriesSection";
import DealsOfTheDay from "./_components/DealsOfTheDay";
import DigicDealsSection from "./_components/DigicDealsSection";
import HotAccessoriesSection from "./_components/HotAccessoriesSection";
import DigicDualBanners from "./_components/DigicDualBanners";
import DigicTabProductsSection from "./_components/DigicTabProductsSection";
import DigicTvHomeTheaterSection from "./_components/DigicTvHomeTheaterSection";
import DigicSuperValueBanner from "./_components/DigicSuperValueBanner";
import DigicCategoryShowcase from "./_components/DigicCategoryShowcase";
import { laptopProducts, mobileProducts } from "./_components/digic-deals/digicDealsData";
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
      {/* <HeroSection /> */}
      <HeroHome10Section />
      <DigicCategoriesSection />
      {/* <DealsOfTheDay /> */}
      <DigicDealsSection />
     
      <DigicDualBanners />

      <DigicTabProductsSection />

      <DigicTvHomeTheaterSection />

      <DigicCategoryShowcase
        title="Laptops & Computers"
        bannerTitle="MacBook Air 2020"
        bannerSubtitle="Small chip. Giant leap."
        bannerImage="/images/digic-banners/macbook-air.jpg"
        tabs={["Asus", "Dell", "Acer", "HP", "Lenovo", "MSI"]}
        products={laptopProducts}
      />
      <DigicCategoryShowcase
        title="Mobile & Tablet"
        bannerTitle="SMARTPHONE X11"
        bannerSubtitle="Innovation & Performance"
        bannerImage="/images/digic-banners/smartphone-x11.jpg"
        tabs={["Apple", "Samsung", "Xiaomi", "Realme", "Nokia"]}
        products={mobileProducts}
      />
       <HotAccessoriesSection />
      <BottomPromoBanners />
      {/* <PopularCategories /> */}
      <DigicSuperValueBanner />
      <FullPromoBanner />
      {/* <MidPromoBanners /> */}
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
      {/* <RecommendationSection /> */}
      {/* <BrandCarousel /> */}
      <Footer />
    </div>
  );
}
