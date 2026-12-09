import OsloAuthBanner from "@/app/(auth)/_components/OsloAuthBanner";
import RegisterForm from "./_components/RegisterForm";

export default function RegisterPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <RegisterForm />
        <OsloAuthBanner />
      </div>
    </section>
  );
}
