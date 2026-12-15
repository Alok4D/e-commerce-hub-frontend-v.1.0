"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useAppDispatch } from "@/lib/hooks/redux";
import { clearCartLocal, formatMoney } from "@/lib/feature/commerce/cartSlice";
import {
  type BackendOrder,
  useVerifyStripeSessionMutation,
} from "@/lib/feature/commerce/commerceApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export default function CheckoutSuccessClient() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") || "";
  const orderParam = searchParams.get("order") || "";

  const [verifySession] = useVerifyStripeSessionMutation();
  const verifiedRef = useRef(false);

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    sessionId ? "loading" : "error"
  );
  const [order, setOrder] = useState<BackendOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    sessionId ? null : "Missing Stripe session ID."
  );

  useEffect(() => {
    if (!sessionId || verifiedRef.current) return;
    verifiedRef.current = true;

    verifySession({ sessionId })
      .unwrap()
      .then((res) => {
        if (res.success && res.data) {
          setOrder(res.data);
          setStatus("success");
          dispatch(clearCartLocal());
        } else {
          setErrorMsg("Unable to verify payment status.");
          setStatus("error");
        }
      })
      .catch((err) => {
        setErrorMsg(
          getErrorMessage(err, "Payment verification failed. Please contact support.")
        );
        setStatus("error");
      });
  }, [sessionId, verifySession, dispatch]);

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[680px] border border-[#ebebeb] bg-[#fafafa] px-8 py-14 text-center">
        {status === "loading" && (
          <>
            <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-black" />
            <h1 className="text-[22px] font-medium text-black">
              Confirming your Stripe payment...
            </h1>
            <p className="mt-2 text-[13px] text-[#636363]">
              Please wait while we verify your transaction with Stripe.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <AlertCircle className="mx-auto mb-4 h-12 w-12 text-[#F03333]" />
            <h1 className="text-[22px] font-medium text-black">
              Payment Verification Incomplete
            </h1>
            <p className="mt-2 text-[13px] text-[#636363]">
              {errorMsg || "We could not verify this Stripe payment."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/checkout"
                className="bg-black px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
              >
                Back to Checkout
              </Link>
              <Link
                href="/contact"
                className="border border-[#e4e4e4] bg-white px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-black transition-colors hover:border-black"
              >
                Contact Support
              </Link>
            </div>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2
              className="mx-auto mb-4 h-12 w-12 text-[#16a34a]"
              strokeWidth={1.6}
            />
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-700">
              <CreditCard className="h-3.5 w-3.5" />
              <span>Stripe Payment Confirmed</span>
            </div>
            <h1 className="text-[24px] font-medium text-black">
              Thank you! Your payment was successful.
            </h1>
            {(order?.orderNumber || orderParam) && (
              <p className="mt-1 text-[13px] font-semibold text-[#F03333]">
                Order Number: #{order?.orderNumber || orderParam}
              </p>
            )}
            {order?.customerEmail && (
              <p className="mt-2 text-[13px] text-[#636363]">
                Confirmation sent to{" "}
                <strong className="font-medium text-black">
                  {order.customerEmail}
                </strong>
                .
              </p>
            )}

            {order && (
              <div className="mt-6 inline-flex flex-wrap justify-center gap-6 border border-[#ebebeb] bg-white px-6 py-4 text-left text-[13px]">
                <div>
                  <span className="block text-[11px] uppercase text-[#999999]">
                    Total Paid
                  </span>
                  <strong className="font-semibold text-black">
                    {formatMoney(order.totalAmount)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] uppercase text-[#999999]">
                    Payment Method
                  </span>
                  <strong className="font-semibold text-black">
                    {order.paymentMethod} ({order.paymentStatus})
                  </strong>
                </div>
                {order.transactionId && (
                  <div>
                    <span className="block text-[11px] uppercase text-[#999999]">
                      Transaction ID
                    </span>
                    <strong className="font-mono text-[12px] font-semibold text-black">
                      {order.transactionId.slice(0, 18)}...
                    </strong>
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {order?.orderNumber && order?.customerEmail && (
                <Link
                  href={`/track-order?orderId=${encodeURIComponent(order.orderNumber)}&email=${encodeURIComponent(order.customerEmail)}`}
                  className="inline-block bg-[#F03333] px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-black"
                >
                  Track This Order
                </Link>
              )}
              <Link
                href="/shop"
                className="inline-block bg-black px-8 py-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333]"
              >
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
