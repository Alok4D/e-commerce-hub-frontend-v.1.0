export default function OsloAuthBanner() {
  return (
    <div className="order-1 h-[46vh] w-full overflow-hidden bg-[#f2f5f7] sm:h-[58vh] lg:sticky lg:top-0 lg:order-2 lg:col-span-7 lg:h-screen">
      <img
        src="/images/auth/banner.jpg"
        alt="Shopping banner"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
