"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Package, CheckCircle2, Clock, Truck } from "lucide-react";
import { useTrackOrderMutation } from "@/lib/feature/commerce/commerceApi";
import { OrderTrackingResultSkeleton } from "@/components/skeletons/CommerceSkeletons";

interface TrackingStep {
  label: string;
  date: string;
  done: boolean;
}

interface TrackingResult {
  orderId: string;
  email: string;
  status: string;
  placedDate: string;
  steps: TrackingStep[];
}

export default function OrderTrackingClient() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [trackOrderApi, { isLoading }] = useTrackOrderMutation();
  const autoTrackedRef = useRef(false);

  const runTrack = async (idInput: string, emailInput: string) => {
    const trimmedOrder = idInput.trim();
    const trimmedEmail = emailInput.trim();
    if (!trimmedOrder || !trimmedEmail) {
      setError("Please enter both your Order ID and billing email address.");
      setResult(null);
      return;
    }

    setError(null);
    try {
      const res = await trackOrderApi({
        orderNumber: trimmedOrder.replace(/^#/, ""),
        email: trimmedEmail,
      }).unwrap();

      if (res.success && res.data) {
        const order = res.data;
        setResult({
          orderId: `#${order.orderNumber}`,
          email: order.customerEmail,
          status: order.orderStatus,
          placedDate: new Date(order.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          steps: order.trackingSteps || [],
        });
        return;
      }
      setError("Order not found. Please verify your Order ID and billing email.");
      setResult(null);
    } catch (err: unknown) {
      const msg =
        typeof err === "object" &&
        err !== null &&
        "data" in err &&
        typeof (err as { data?: { message?: string } }).data?.message === "string"
          ? (err as { data: { message: string } }).data.message
          : "Order not found. Please check your Order ID and billing email.";
      setError(msg);
      setResult(null);
    }
  };

  useEffect(() => {
    const qOrder = searchParams.get("orderId") || "";
    const qEmail = searchParams.get("email") || "";
    if (qOrder) setOrderId(qOrder);
    if (qEmail) setEmail(qEmail);
    if (qOrder && qEmail && !autoTrackedRef.current) {
      autoTrackedRef.current = true;
      void runTrack(qOrder, qEmail);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    await runTrack(orderId, email);
  };

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
      <h1 className="mb-8 text-[26px] font-medium text-black">Order Tracking</h1>

      <div className="mx-auto max-w-[780px] border border-[#ebebeb] bg-white p-7 sm:p-10">
        <p className="mb-6 text-[13.5px] leading-[1.7] text-[#636363]">
          To track your order please enter your Order ID in the box below and
          press the &quot;Track&quot; button. This was given to you on your
          receipt and in the confirmation email you should have received.
        </p>

        <form onSubmit={handleTrack} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order_id"
                className="mb-2 block text-[13px] font-medium text-black"
              >
                Order ID
              </label>
              <input
                id="order_id"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. ELC-1001"
                className="h-[42px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
            </div>

            <div>
              <label
                htmlFor="order_email"
                className="mb-2 block text-[13px] font-medium text-black"
              >
                Billing email
              </label>
              <input
                id="order_email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email you used during checkout."
                className="h-[42px] w-full border-b-2 border-[#e9e9e9] bg-transparent text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
            </div>
          </div>

          {error && (
            <p className="text-[12.5px] font-medium text-[#F03333]">{error}</p>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={isLoading}
              className="h-[48px] cursor-pointer bg-black px-10 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {isLoading ? "Tracking..." : "Track"}
            </button>
          </div>
        </form>

        {/* Tracking Result Skeleton */}
        {isLoading && <OrderTrackingResultSkeleton />}

        {/* Tracking Result */}
        {!isLoading && result && (
          <div className="mt-8 border-t border-[#ebebeb] pt-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#ebebeb] bg-[#fafafa] p-4">
              <div>
                <p className="text-[12px] text-[#888888]">
                  Order{" "}
                  <strong className="font-semibold text-black">
                    {result.orderId}
                  </strong>{" "}
                  was placed on{" "}
                  <strong className="font-medium text-black">
                    {result.placedDate}
                  </strong>
                </p>
                <p className="mt-0.5 text-[12px] text-[#888888]">
                  Billing email: {result.email}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
                <Truck className="h-3.5 w-3.5" />
                {result.status}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              {result.steps.map((step, i) => (
                <div
                  key={step.label}
                  className={`border p-4 ${
                    step.done
                      ? "border-black bg-white"
                      : "border-[#ebebeb] bg-[#fafafa]"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#999999]">
                      0{i + 1}
                    </span>
                    {step.done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#16a34a]" />
                    ) : i === 3 ? (
                      <Clock className="h-4 w-4 text-[#999999]" />
                    ) : (
                      <Package className="h-4 w-4 text-black" />
                    )}
                  </div>
                  <p className="text-[12.5px] font-medium text-black">
                    {step.label}
                  </p>
                  <p className="mt-1 text-[11px] text-[#888888]">{step.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
