import React from "react";

export function ProductDetailSkeleton() {
  return (
    <div className="animate-pulse font-poppins">
      {/* Breadcrumb Bar Skeleton */}
      <div className="mb-[35px] w-full bg-[#f5f6f8] py-[30px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-12 rounded bg-[#dfe3e8]" />
            <div className="h-3.5 w-12 rounded bg-[#dfe3e8]" />
            <div className="h-3.5 w-24 rounded bg-[#dfe3e8]" />
            <div className="h-3.5 w-44 rounded bg-[#d5dae2]" />
          </div>
        </div>
      </div>

      {/* Main 2-Column Product Layout */}
      <div className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left Gallery Skeleton */}
          <div className="space-y-4">
            <div className="aspect-square w-full border border-[#ebebeb] bg-[#f4f6f9]" />
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square border border-[#ebebeb] bg-[#f4f6f9]"
                />
              ))}
            </div>
          </div>

          {/* Right Summary Skeleton */}
          <div className="space-y-5">
            <div className="h-9 w-3/4 rounded bg-[#e5e8ed]" />
            <div className="flex items-center gap-4">
              <div className="h-4 w-28 rounded bg-[#ebebeb]" />
              <div className="h-4 w-36 rounded bg-[#ebebeb]" />
            </div>
            <div className="border-b border-[#ebebeb] pb-4">
              <div className="h-8 w-36 rounded bg-[#e5e8ed]" />
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="h-6 w-40 rounded bg-[#e8f5e9]" />
              <div className="h-6 w-28 rounded bg-[#f1f3f5]" />
              <div className="h-6 w-20 rounded bg-[#f1f3f5]" />
            </div>
            <div className="space-y-2.5 pt-2">
              <div className="h-3.5 w-5/6 rounded bg-[#ebebeb]" />
              <div className="h-3.5 w-4/6 rounded bg-[#ebebeb]" />
              <div className="h-3.5 w-3/4 rounded bg-[#ebebeb]" />
            </div>
            <div className="h-[74px] w-full border border-[#ebebeb] bg-[#fafafa]" />
            <div className="flex gap-3 pt-2">
              <div className="h-[46px] w-32 bg-[#ebebeb]" />
              <div className="h-[46px] flex-1 bg-[#d8dde4]" />
              <div className="h-[46px] w-36 bg-[#f03333]/25" />
            </div>
            <div className="space-y-2 border-t border-[#ebebeb] pt-5">
              <div className="h-3.5 w-32 rounded bg-[#ebebeb]" />
              <div className="h-3.5 w-44 rounded bg-[#ebebeb]" />
              <div className="h-3.5 w-52 rounded bg-[#ebebeb]" />
            </div>
          </div>
        </div>

        {/* Product Tabs Skeleton */}
        <div className="mt-14">
          <div className="flex justify-center gap-8 border-b border-[#ebebeb] pb-4">
            <div className="h-5 w-28 rounded bg-[#e5e8ed]" />
            <div className="h-5 w-40 rounded bg-[#f1f3f5]" />
            <div className="h-5 w-24 rounded bg-[#f1f3f5]" />
          </div>
          <div className="mx-auto mt-8 max-w-4xl space-y-3">
            <div className="h-4 w-full rounded bg-[#f1f3f5]" />
            <div className="h-4 w-5/6 rounded bg-[#f1f3f5]" />
            <div className="h-4 w-4/6 rounded bg-[#f1f3f5]" />
          </div>
        </div>

        {/* Related Products Skeleton */}
        <div className="mt-14">
          <div className="mb-5 h-7 w-44 rounded bg-[#e5e8ed]" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border border-[#ebebeb] bg-white p-4">
                <div className="aspect-square w-full bg-[#f2f4f7]" />
                <div className="mt-4 h-3 w-20 rounded bg-[#ebebeb]" />
                <div className="mt-2 h-4 w-3/4 rounded bg-[#ebebeb]" />
                <div className="mt-3 h-4 w-20 rounded bg-[#e2e6ec]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
