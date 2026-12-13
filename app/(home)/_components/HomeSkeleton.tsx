import React from "react";

export function HomeSkeletonBody() {
  return (
    <div className="w-full animate-pulse bg-white">
      {/* Hero Slider Skeleton */}
      <div className="h-[400px] w-full bg-[#e9edf2] sm:h-[500px] lg:h-[650px] xl:h-[762px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[460px] space-y-5">
            <div className="h-20 w-56 rounded bg-[#d8dde4] sm:h-28 sm:w-72" />
            <div className="h-10 w-80 rounded bg-[#d8dde4]" />
            <div className="h-5 w-96 max-w-full rounded bg-[#dfe4ea]" />
            <div className="h-9 w-36 rounded-full bg-[#d8dde4]" />
          </div>
        </div>
      </div>

      {/* 7 Circular Categories Skeleton */}
      <section className="w-full bg-[#F1F4F9] pb-[55px] pt-[50px]">
        <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="h-[155px] w-[155px] rounded-full bg-[#e2e6ec]" />
                <div className="h-3.5 w-24 rounded bg-[#e2e6ec]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deal of the Days Skeleton */}
      <section className="mb-[75px] w-full bg-[#f6f6f6] py-[80px]">
        <div className="mx-auto max-w-[1417px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-[12px] lg:flex-row">
            <div className="h-[360px] w-full shrink-0 bg-[#f03333]/25 p-8 lg:w-[23%]">
              <div className="h-16 w-40 rounded bg-white/50" />
              <div className="mt-8 grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="mx-auto h-[45px] w-[45px] rounded-full bg-white/60"
                  />
                ))}
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-[#ebebeb] bg-white p-4"
                >
                  <div className="aspect-square w-full bg-[#f2f4f7]" />
                  <div className="mt-4 h-3 w-20 rounded bg-[#ebebeb]" />
                  <div className="mt-2 h-4 w-3/4 rounded bg-[#ebebeb]" />
                  <div className="mt-3 h-4 w-24 rounded bg-[#e2e6ec]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Banners + Tab Products Skeleton */}
      <div className="mx-auto mb-[70px] max-w-[1440px] space-y-[70px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2">
          <div className="h-[260px] bg-[#f2f4f7]" />
          <div className="h-[260px] bg-[#f2f4f7]" />
        </div>

        <div>
          <div className="mb-8 flex justify-center gap-8 border-b border-[#ebebeb] pb-4">
            <div className="h-5 w-32 rounded bg-[#e9edf2]" />
            <div className="h-5 w-28 rounded bg-[#f1f4f9]" />
            <div className="h-5 w-28 rounded bg-[#f1f4f9]" />
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="border border-[#ebebeb] bg-white p-4"
              >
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
