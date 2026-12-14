import React from "react";

export function ShopProductGridSkeleton({
  viewMode = "grid-4",
  count = 8,
}: {
  viewMode?: "grid-3" | "grid-4" | "list";
  count?: number;
}) {
  if (viewMode === "list") {
    return (
      <div className="animate-pulse space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-5 border border-[#ebebeb] bg-white p-5 sm:flex-row"
          >
            <div className="h-[180px] w-full shrink-0 bg-[#f2f4f7] sm:w-[200px]" />
            <div className="flex-1 space-y-3 py-1">
              <div className="h-3.5 w-28 rounded bg-[#ebebeb]" />
              <div className="h-5 w-2/3 rounded bg-[#e5e8ed]" />
              <div className="h-4 w-24 rounded bg-[#ebebeb]" />
              <div className="h-12 w-full rounded bg-[#f5f6f8]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid animate-pulse grid-cols-2 gap-4 ${
        viewMode === "grid-3" ? "md:grid-cols-3" : "md:grid-cols-3 xl:grid-cols-4"
      }`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="border border-[#ebebeb] bg-white p-4">
          <div className="aspect-square w-full bg-[#f2f4f7]" />
          <div className="mt-4 flex items-center justify-between">
            <div className="h-3 w-20 rounded bg-[#ebebeb]" />
            <div className="h-3 w-14 rounded bg-[#e8f5e9]" />
          </div>
          <div className="mt-2 h-3.5 w-24 rounded bg-[#f1f3f5]" />
          <div className="mt-2 h-4 w-5/6 rounded bg-[#e5e8ed]" />
          <div className="mt-3 h-4 w-24 rounded bg-[#ebebeb]" />
        </div>
      ))}
    </div>
  );
}

export function ShopSkeletonBody() {
  return (
    <div className="animate-pulse font-poppins">
      {/* Top Banner + Category Strip Skeleton (commented out to match ShopClient)
      <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 h-[180px] w-full bg-[#f2f4f7] sm:h-[260px]" />
        <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex h-[132px] items-center justify-between border border-[#ebebeb] bg-white p-6"
            >
              <div className="space-y-2.5">
                <div className="h-5 w-36 rounded bg-[#e5e8ed]" />
                <div className="h-3.5 w-20 rounded bg-[#ebebeb]" />
              </div>
              <div className="h-20 w-20 rounded bg-[#f2f4f7]" />
            </div>
          ))}
        </div>
      </div>
      */}

      {/* Main Sidebar + Product Catalog Skeleton */}
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Skeleton */}
          <div className="hidden w-[328px] shrink-0 space-y-8 lg:block">
            <div className="rounded-[4px] border border-[#ebebeb] bg-white">
              <div className="h-[42px] border-b border-[#ebebeb] bg-[#f7f7f7]" />
              <div className="space-y-3.5 p-5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex justify-between">
                    <div className="h-3.5 w-32 rounded bg-[#ebebeb]" />
                    <div className="h-3.5 w-8 rounded bg-[#f2f4f7]" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[4px] border border-[#ebebeb] bg-white">
              <div className="h-[42px] border-b border-[#ebebeb] bg-[#f7f7f7]" />
              <div className="space-y-3 p-5">
                <div className="h-2.5 w-full rounded bg-[#e5e8ed]" />
                <div className="h-3.5 w-28 rounded bg-[#ebebeb]" />
              </div>
            </div>
            <div className="rounded-[4px] border border-[#ebebeb] bg-white">
              <div className="h-[42px] border-b border-[#ebebeb] bg-[#f7f7f7]" />
              <div className="space-y-3 p-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-3.5 w-40 rounded bg-[#ebebeb]" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Skeleton */}
          <div className="min-w-0 flex-1 space-y-6">
            {/* <div>
              <div className="mb-5 h-8 w-44 rounded bg-[#e5e8ed]" />
              <ShopProductGridSkeleton count={4} />
            </div>
            <div>
              <div className="mb-5 h-8 w-40 rounded bg-[#e5e8ed]" />
              <ShopProductGridSkeleton count={4} />
            </div> */}
            <div className="h-[52px] w-full border border-[#ebebeb] bg-[#f7f7f7]" />
            <ShopProductGridSkeleton count={8} />
          </div>
        </div>
      </div>
    </div>
  );
}
