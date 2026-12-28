"use client";

import {
  useGetStorefrontHomeQuery,
  type StorefrontHomePayload,
} from "@/lib/feature/catalog/catalogApi";
import HeroHome10Section from "./HeroHome10Section";
import HeroHome6Section from "./HeroHome6Section";
import HeroHome2Section from "./HeroHome2Section";
import { StorefrontVariantProvider } from "./StorefrontVariantContext";
import DigicCategoriesSection from "./DigicCategoriesSection";
import ElehausNewTopSalesSection from "./ElehausNewTopSalesSection";
import ElehausPromoBannersSection from "./ElehausPromoBannersSection";
import ElehausDailyDealsSection from "./ElehausDailyDealsSection";
// import DigicDealsSection from "./DigicDealsSection";
// import DigicDualBanners from "./DigicDualBanners";
// import DigicTabProductsSection from "./DigicTabProductsSection";
import DigicSuperValueBanner from "./DigicSuperValueBanner";
import DigicCategoryShowcase from "./DigicCategoryShowcase";
import ElehausBestsellerProductsSection from "./ElehausBestsellerProductsSection";
import HotAccessoriesSection from "./HotAccessoriesSection";
// import BrandCarousel from "./sections/BrandCarousel";
import ElehausBrandLogosSection from "./ElehausBrandLogosSection";
import ElehausDualPromoBannersSection from "./ElehausDualPromoBannersSection";
import { HomeSkeletonBody } from "./HomeSkeleton";
import { laptopProducts, mobileProducts } from "./digic-deals/digicDealsData";

interface HomeStorefrontClientProps {
  initialData: StorefrontHomePayload | null;
}

export default function HomeStorefrontClient({
  initialData,
}: HomeStorefrontClientProps) {
  const { data: apiRes, isLoading } = useGetStorefrontHomeQuery();
  const data = apiRes?.data ?? initialData;

  if (!data && isLoading) {
    return <HomeSkeletonBody />;
  }

  const banners = data?.banners || [];
  const showcaseBanners = banners.filter((b) => b.slot === "showcase");
  const laptopBanner =
    banners.find((b) => b.key === "showcase-laptops") || showcaseBanners[0];
  const mobileBanner =
    banners.find((b) => b.key === "showcase-mobiles") || showcaseBanners[1];
  const superValueBanner = banners.find((b) => b.slot === "super-value");
  const heroVariant = data?.settings?.heroVariant ?? "home2";
  const productCardVariant = data?.settings?.productCardVariant ?? "elehaus";

  return (
    <StorefrontVariantProvider productCardVariant={productCardVariant}>
      {heroVariant === "home2" ? (
        <HeroHome2Section banners={data?.banners} />
      ) : heroVariant === "home6" ? (
        <HeroHome6Section banners={data?.banners} />
      ) : (
        <HeroHome10Section banners={data?.banners} />
      )}
      <DigicCategoriesSection categories={data?.categories} />
      <ElehausNewTopSalesSection sections={data?.sections} />
      {/* <DigicDealsSection products={data?.sections?.deals} /> */}
      <ElehausDailyDealsSection
        deals={data?.sections?.elehausDailyDeals}
        tabs={data?.sections?.elehausDailyTabs}
      />
      <ElehausPromoBannersSection banners={data?.elehausPromoBanners} />
      {/* <DigicDualBanners banners={data?.banners} /> */}
      {/* <DigicTabProductsSection
        latest={data?.sections?.latest}
        topRating={data?.sections?.topRating}
        bestSelling={data?.sections?.bestSelling}
      /> */}
      <DigicSuperValueBanner banner={superValueBanner} />
      <DigicCategoryShowcase
        title="Laptops & Computers"
        bannerTitle="MacBook Air 2020"
        bannerSubtitle="Small chip. Giant leap."
        bannerImage="/images/digic-banners/macbook-air.jpg"
        banner={laptopBanner}
        tabs={["Asus", "Dell", "Acer", "HP", "Lenovo", "MSI"]}
        products={laptopProducts}
        apiProducts={data?.sections?.laptops}
      />
      <DigicCategoryShowcase
        title="Mobile & Tablet"
        bannerTitle="SMARTPHONE X11"
        bannerSubtitle="Innovation & Performance"
        bannerImage="/images/digic-banners/smartphone-x11.jpg"
        banner={mobileBanner}
        tabs={["Apple", "Samsung", "Xiaomi", "Realme", "Nokia"]}
        products={mobileProducts}
        apiProducts={data?.sections?.mobiles}
      />
      <ElehausBestsellerProductsSection
        tabs={data?.sections?.elehausBestsellerTabs}
      />
      {/* <HotAccessoriesSection products={data?.sections?.hotAccessories} /> */}
      {/* <BrandCarousel brands={data?.brands} /> */}
      <ElehausDualPromoBannersSection banners={data?.elehausDualPromoBanners} />
      <ElehausBrandLogosSection brands={data?.elehausBrands} />
      {heroVariant === "both" && <HeroHome6Section banners={data?.banners} />}
    </StorefrontVariantProvider>
  );
}
