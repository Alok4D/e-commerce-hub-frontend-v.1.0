import Link from "next/link";
import StoreInfoShell from "@/app/_components/StoreInfoShell";

export default function ReturnsExchangePage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="Returns / Exchange"
      title="Returns, Refunds & Exchange Policy"
      subtitle="Shop with confidence — eligible products qualify for fast replacement or refund."
      activeHref="/returns-exchange"
    >
      <div className="space-y-6 border border-[#ebebeb] bg-white p-6 sm:p-8 text-[13.5px] leading-[1.8]">
        <div>
          <h2 className="text-[17px] font-semibold text-black">
            7-Day Replacement Guarantee
          </h2>
          <p className="mt-1.5">
            If you receive a damaged, defective, or incorrect product, report it
            within 48 hours of delivery. Sealed and unused items may also be
            exchanged within 7 days of receipt when accompanied by original
            packaging, accessories, and invoice (#ELC-...).
          </p>
        </div>

        <div>
          <h2 className="text-[17px] font-semibold text-black">
            How to Request a Return or Exchange
          </h2>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5">
            <li>
              Visit{" "}
              <Link
                href="/my-account"
                className="font-medium text-black underline hover:text-[#F03333]"
              >
                My Account -&gt; My Orders
              </Link>{" "}
              to note your Order ID.
            </li>
            <li>
              Send us a message through{" "}
              <Link
                href="/contact"
                className="font-medium text-black underline hover:text-[#F03333]"
              >
                Contact Support
              </Link>{" "}
              with your Order ID and issue summary, or drop the item at any{" "}
              <Link
                href="/store-locator"
                className="font-medium text-black underline hover:text-[#F03333]"
              >
                Electro Store Location
              </Link>
              .
            </li>
            <li>
              Once inspected (1–2 business days), your replacement ships free or
              your COD refund is issued immediately.
            </li>
          </ol>
        </div>
      </div>
    </StoreInfoShell>
  );
}
