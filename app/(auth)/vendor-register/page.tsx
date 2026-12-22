import OsloAuthBanner from "@/app/(auth)/_components/OsloAuthBanner";
import VendorRegisterForm from "./_components/VendorRegisterForm";

export default function VendorRegisterPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <VendorRegisterForm />
        <OsloAuthBanner />
      </div>
    </section>
  );
}
