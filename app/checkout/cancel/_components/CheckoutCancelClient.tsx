"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle } from "lucide-react";
import { useCancelStripeSessionMutation } from "@/lib/feature/commerce/commerceApi";

export default function CheckoutCancelClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") || "";
  const orderParam = searchParams.get("order") || "";

  const [cancelStripeSession] = useCancelStripeSessionMutation();
  const recordedRef = useRef(false);

  useEffect(() => {
    if (!sessionId || recordedRef.current) return;
    recordedRef.current = true;
    void cancelStripeSession({ sessionId }).catch(() => null);
  }, [sessionId, cancelStripeSession]);

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[640px] border border-[#ebebeb] bg-[#fafafa] px-8 py-14 text-center">
        <XCircle
          className="mx-auto mb-4 h-12 w-12 text-[#F03333]"
          strokeWidth={1.6}
        />
        <h1 className="text-[24px] font-medium text-black">
          Stripe Payment Cancelled
        </h1>
        {orderParam && (
          <p className="mt-1 text-[12.5px] font-medium text-[#888888]">
            Order #{orderParam} was not charged.
          </p>
        )}
        <p className="mt-2.5 text-[13px] text-[#636363]">
          Your cart items are still saved. You can try paying again with Stripe
          or switch to Cash on Delivery.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/checkout"
            className="inline-block bg-black px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
          >
            Return to Checkout
          </Link>
          <Link
            href="/cart"
            className="inline-block border border-[#e4e4e4] bg-white px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-black transition-colors hover:border-black"
          >
            View Cart
          </Link>
        </div>
      </div>
    </main>
  );
}
