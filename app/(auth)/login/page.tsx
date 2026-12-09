import OsloAuthBanner from "@/app/(auth)/_components/OsloAuthBanner";
import LoginForm from "./_components/LoginForm";

export default function LoginPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <LoginForm />
        <OsloAuthBanner />
      </div>
    </section>
  );
}
