import TopHeader from "./_components/TopHeader";
import MainHeader from "./_components/MainHeader";
import HomeStorefrontClient from "./_components/HomeStorefrontClient";
// import Footer from "./_components/Footer";
import ElehausFooter from "./_components/ElehausFooter";
import type { StorefrontHomePayload } from "@/lib/feature/catalog/catalogApi";

export const dynamic = "force-dynamic";

async function fetchInitialStorefrontHome(): Promise<StorefrontHomePayload | null> {
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${apiUrl}/storefront/home`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      success?: boolean;
      data?: StorefrontHomePayload;
    };
    return json?.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const initialData = await fetchInitialStorefrontHome();

  return (
    <div className="min-h-screen bg-white font-open-sans text-[#333e48]">
      <TopHeader />
      <MainHeader />
      <HomeStorefrontClient initialData={initialData} />

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
