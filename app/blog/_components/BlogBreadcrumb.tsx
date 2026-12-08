import Link from "next/link";

interface BlogBreadcrumbProps {
  heading?: string;
  items: { label: string; href?: string }[];
}

export default function BlogBreadcrumb({
  heading,
  items,
}: BlogBreadcrumbProps) {
  return (
    <div
      className="mb-[45px] w-full bg-cover bg-center bg-no-repeat py-[30px]"
      style={{ backgroundImage: "url('/images/shop/breadcrumb-bg.jpg')" }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {heading && (
          <h1 className="mb-1.5 text-[28px] font-semibold leading-[1.2] text-black sm:text-[34px]">
            {heading}
          </h1>
        )}
        <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[22px] text-[#636363]">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#F03333]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-[#F03333]" : ""}>
                    {item.label}
                  </span>
                )}
                {!isLast && <span className="text-[#999999]">&gt;</span>}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
