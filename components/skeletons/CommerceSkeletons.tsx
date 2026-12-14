import React from "react";

export function CheckoutSkeleton() {
  return (
    <main className="mx-auto max-w-[1440px] animate-pulse px-4 pb-20 font-poppins sm:px-6 lg:px-8">
      <div className="mb-7 h-8 w-36 rounded bg-[#e5e8ed]" />

      {/* Top Returning Customer & Coupon Accordions Skeleton */}
      <div className="mb-9 space-y-3">
        <div className="h-[46px] w-full border border-[#ebebeb] bg-[#fafafa]" />
        <div className="h-[46px] w-full border border-[#ebebeb] bg-[#fafafa]" />
      </div>

      {/* 12-Col Billing + Order Summary Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="border border-[#ebebeb] bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 border-b border-[#ebebeb] pb-4">
            <div className="h-6 w-40 rounded bg-[#e5e8ed]" />
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3.5 w-24 rounded bg-[#ebebeb]" />
                  <div className="h-[46px] w-full bg-[#f2f4f7]" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3.5 w-32 rounded bg-[#ebebeb]" />
                  <div className="h-[46px] w-full bg-[#f2f4f7]" />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="h-3.5 w-28 rounded bg-[#ebebeb]" />
              <div className="h-[46px] w-full bg-[#f2f4f7]" />
              <div className="h-[46px] w-full bg-[#f2f4f7]" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3.5 w-24 rounded bg-[#ebebeb]" />
                  <div className="h-[46px] w-full bg-[#f2f4f7]" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3.5 w-24 rounded bg-[#ebebeb]" />
                  <div className="h-[46px] w-full bg-[#f2f4f7]" />
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <div className="h-3.5 w-32 rounded bg-[#ebebeb]" />
              <div className="h-24 w-full bg-[#f2f4f7]" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border-2 border-[#ebebeb] bg-[#f9f9f9] p-6 sm:p-8">
            <div className="mb-5 h-6 w-28 rounded bg-[#e5e8ed]" />
            <div className="space-y-4 border-b border-[#ebebeb] pb-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="h-4 w-44 rounded bg-[#ebebeb]" />
                  <div className="h-4 w-16 rounded bg-[#e5e8ed]" />
                </div>
              ))}
            </div>
            <div className="flex justify-between border-b border-[#ebebeb] py-4">
              <div className="h-4 w-20 rounded bg-[#ebebeb]" />
              <div className="h-4 w-20 rounded bg-[#e5e8ed]" />
            </div>
            <div className="flex justify-between border-b border-[#ebebeb] py-4">
              <div className="h-4 w-20 rounded bg-[#ebebeb]" />
              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-[#ebebeb]" />
                <div className="h-4 w-28 rounded bg-[#ebebeb]" />
              </div>
            </div>
            <div className="flex justify-between py-5">
              <div className="h-5 w-16 rounded bg-[#e5e8ed]" />
              <div className="h-6 w-24 rounded bg-[#d8dde4]" />
            </div>
            <div className="mb-5 h-20 w-full border border-[#ebebeb] bg-white" />
            <div className="h-[50px] w-full bg-[#d8dde4]" />
          </div>
        </div>
      </div>
    </main>
  );
}

export function CartSkeleton() {
  return (
    <main className="mx-auto max-w-[1440px] animate-pulse px-4 pb-16 font-poppins sm:px-6 lg:px-8">
      <div className="mb-6 h-8 w-44 rounded bg-[#e5e8ed]" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="mb-6 border border-[#ebebeb] bg-[#fafafa] px-5 py-4">
            <div className="h-4 w-72 rounded bg-[#e5e8ed]" />
            <div className="mt-3 h-1.5 w-full rounded-full bg-[#e5e8ed]" />
          </div>

          <div className="border border-[#ebebeb] bg-white">
            <div className="h-11 border-b border-[#ebebeb] bg-[#f7f7f7]" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 border-b border-[#ebebeb] px-5 py-4 last:border-b-0"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 bg-[#f2f4f7]" />
                  <div className="space-y-2">
                    <div className="h-4 w-48 rounded bg-[#e5e8ed]" />
                    <div className="h-3 w-24 rounded bg-[#ebebeb]" />
                  </div>
                </div>
                <div className="h-4 w-16 rounded bg-[#ebebeb]" />
                <div className="h-10 w-28 bg-[#f2f4f7]" />
                <div className="h-4 w-20 rounded bg-[#e5e8ed]" />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <div className="flex gap-2.5">
              <div className="h-11 w-52 bg-[#f2f4f7]" />
              <div className="h-11 w-32 bg-[#d8dde4]" />
            </div>
            <div className="flex gap-3">
              <div className="h-11 w-40 bg-[#f2f4f7]" />
              <div className="h-11 w-28 bg-[#f2f4f7]" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="border border-[#ebebeb] bg-[#f9f9f9] p-6">
            <div className="mb-4 h-6 w-28 rounded bg-[#e5e8ed]" />
            <div className="space-y-4 border-y border-[#ebebeb] py-4">
              <div className="flex justify-between">
                <div className="h-4 w-20 rounded bg-[#ebebeb]" />
                <div className="h-4 w-20 rounded bg-[#e5e8ed]" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 w-20 rounded bg-[#ebebeb]" />
                <div className="h-14 w-32 rounded bg-[#ebebeb]" />
              </div>
            </div>
            <div className="flex justify-between py-5">
              <div className="h-5 w-16 rounded bg-[#e5e8ed]" />
              <div className="h-6 w-24 rounded bg-[#d8dde4]" />
            </div>
            <div className="h-12 w-full bg-[#d8dde4]" />
          </div>
        </div>
      </div>
    </main>
  );
}

export function WishlistSkeleton() {
  return (
    <main className="mx-auto max-w-[1440px] animate-pulse px-4 pb-16 font-poppins sm:px-6 lg:px-8">
      <div className="mb-6 h-8 w-32 rounded bg-[#e5e8ed]" />
      <div className="border border-[#ebebeb] bg-white">
        <div className="h-11 border-b border-[#ebebeb] bg-[#f7f7f7]" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 border-b border-[#ebebeb] px-5 py-4 last:border-b-0"
          >
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 bg-[#f2f4f7]" />
              <div className="space-y-2">
                <div className="h-4 w-48 rounded bg-[#e5e8ed]" />
                <div className="h-3 w-24 rounded bg-[#ebebeb]" />
              </div>
            </div>
            <div className="h-4 w-20 rounded bg-[#ebebeb]" />
            <div className="h-4 w-20 rounded bg-[#e8f5e9]" />
            <div className="h-9 w-28 bg-[#f03333]/25" />
          </div>
        ))}
      </div>
    </main>
  );
}

export function OrderTrackingResultSkeleton() {
  return (
    <div className="mt-8 animate-pulse border-t border-[#ebebeb] pt-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#ebebeb] bg-[#fafafa] p-4">
        <div className="space-y-2">
          <div className="h-4 w-56 rounded bg-[#e5e8ed]" />
          <div className="h-3 w-40 rounded bg-[#ebebeb]" />
        </div>
        <div className="h-6 w-24 rounded-full bg-[#d8dde4]" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border border-[#ebebeb] bg-[#fafafa] p-4">
            <div className="mb-2 flex justify-between">
              <div className="h-3 w-6 rounded bg-[#ebebeb]" />
              <div className="h-4 w-4 rounded-full bg-[#e5e8ed]" />
            </div>
            <div className="h-4 w-24 rounded bg-[#e5e8ed]" />
            <div className="mt-2 h-3 w-16 rounded bg-[#ebebeb]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function OrderTrackingSkeleton() {
  return (
    <main className="mx-auto max-w-[1440px] animate-pulse px-4 pb-20 font-poppins sm:px-6 lg:px-8">
      <div className="mb-8 h-8 w-44 rounded bg-[#e5e8ed]" />
      <div className="mx-auto max-w-[780px] border border-[#ebebeb] bg-white p-7 sm:p-10">
        <div className="mb-6 space-y-2">
          <div className="h-3.5 w-full rounded bg-[#ebebeb]" />
          <div className="h-3.5 w-4/5 rounded bg-[#ebebeb]" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="h-3.5 w-20 rounded bg-[#ebebeb]" />
            <div className="h-[42px] w-full bg-[#f2f4f7]" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-24 rounded bg-[#ebebeb]" />
            <div className="h-[42px] w-full bg-[#f2f4f7]" />
          </div>
        </div>
        <div className="mt-6 h-[48px] w-36 bg-[#d8dde4]" />
        <OrderTrackingResultSkeleton />
      </div>
    </main>
  );
}

export function MyAccountSkeleton() {
  return (
    <section className="animate-pulse pb-20 font-poppins">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-start">
          {/* Sidebar Menu Skeleton */}
          <div className="border border-[#e9e9e9] bg-white p-6 lg:col-span-3">
            <div className="mb-4 h-5 w-32 rounded bg-[#e5e8ed]" />
            <div className="space-y-3 border-t border-[#e9e9e9] pt-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-9 w-full rounded bg-[#f2f4f7]" />
              ))}
            </div>
          </div>

          {/* Main Dashboard Area Skeleton */}
          <div className="space-y-6 lg:col-span-9">
            <div className="border border-[#e9e9e9] bg-white p-6">
              <div className="h-6 w-52 rounded bg-[#e5e8ed]" />
              <div className="mt-2 h-4 w-72 rounded bg-[#ebebeb]" />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="border border-[#e9e9e9] bg-white p-5">
                  <div className="h-3 w-24 rounded bg-[#ebebeb]" />
                  <div className="mt-3 h-7 w-12 rounded bg-[#e5e8ed]" />
                </div>
              ))}
            </div>

            <div className="border border-[#e9e9e9] bg-white p-6">
              <div className="mb-4 h-5 w-36 rounded bg-[#e5e8ed]" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-14 w-full bg-[#f2f4f7]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdminTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-[#ebebeb] bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-9 w-20 rounded-[4px] bg-[#f2f4f7]" />
          ))}
        </div>
        <div className="h-10 w-64 rounded-[4px] bg-[#f2f4f7]" />
      </div>

      <div className="overflow-hidden rounded-[6px] border border-[#ebebeb] bg-white">
        <div className="h-11 border-b border-[#ebebeb] bg-[#fafafa]" />
        <div className="divide-y divide-[#f2f2f2]">
          {Array.from({ length: rows }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-4 px-4 py-4"
            >
              <div className="space-y-1.5">
                <div className="h-4 w-28 rounded bg-[#e5e8ed]" />
                <div className="h-3 w-20 rounded bg-[#ebebeb]" />
              </div>
              <div className="space-y-1.5">
                <div className="h-4 w-32 rounded bg-[#e5e8ed]" />
                <div className="h-3 w-28 rounded bg-[#ebebeb]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-[4px] bg-[#f2f4f7]" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-16 rounded bg-[#e5e8ed]" />
                  <div className="h-3 w-36 rounded bg-[#ebebeb]" />
                </div>
              </div>
              <div className="h-6 w-20 rounded bg-[#ebebeb]" />
              <div className="h-6 w-24 rounded bg-[#e5e8ed]" />
              <div className="h-8 w-20 rounded-[4px] bg-[#f2f4f7]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
