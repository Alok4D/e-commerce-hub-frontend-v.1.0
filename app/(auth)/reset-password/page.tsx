import { Suspense } from "react";
import OsloAuthBanner from "@/app/(auth)/_components/OsloAuthBanner";
import ResetPasswordForm from "./_components/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-white">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <Suspense
          fallback={
            <div className="order-2 flex min-h-[54vh] w-full items-center justify-center bg-white font-poppins text-[13.5px] text-[#636363] lg:order-1 lg:col-span-5 lg:min-h-screen">
              Loading...
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>
        <OsloAuthBanner />
      </div>
    </section>
  );
}
