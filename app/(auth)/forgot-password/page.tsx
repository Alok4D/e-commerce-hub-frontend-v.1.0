import OsloAuthBanner from "@/app/(auth)/_components/OsloAuthBanner";
import ForgotPasswordForm from "./_components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <ForgotPasswordForm />
        <OsloAuthBanner />
      </div>
    </section>
  );
}
