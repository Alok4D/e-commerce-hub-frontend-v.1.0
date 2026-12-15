import StoreInfoShell from "@/app/_components/StoreInfoShell";

const TERMS_SECTIONS = [
  {
    title: "1. Orders, Pricing & MOQ",
    body: "All product prices displayed on Electro are listed in USD ($) and include applicable sale promotions where indicated. Certain wholesale and B2B electronics carry a Minimum Order Quantity (MOQ), which is enforced in the cart and checkout.",
  },
  {
    title: "2. Cash on Delivery & Email OTP Verification",
    body: "To prevent fraudulent orders and verify authenticity, every Cash on Delivery (COD) checkout requires a one-time 6-digit OTP verification sent to your billing email address before the order is confirmed.",
  },
  {
    title: "3. Shipping & Delivery Timelines",
    body: "Orders with a subtotal of $75.00 or more qualify for Free Shipping (except where Store Pickup is selected). Orders below $75.00 carry a $15.00 flat delivery rate. Standard deliveries dispatch within 24 hours and arrive within 2–4 business days.",
  },
  {
    title: "4. Warranty & Verified Sellers",
    body: "Products marked as Official Warranty carry manufacturer or Electro Store coverage (6 Months Seller to 2 Years Official) as specified on the product detail page. Verified purchase orders can also submit customer product reviews once delivered.",
  },
];

const PRIVACY_SECTIONS = [
  {
    title: "Information We Collect",
    body: "We collect your name, email address, phone number, and shipping address to process orders, send OTP security verification codes, and keep your order tracking accurate.",
  },
  {
    title: "How We Protect Your Data",
    body: "Authentication tokens and passwords are encrypted, and checkout verification codes expire automatically after a short window. We never sell or rent your personal contact information to third parties.",
  },
  {
    title: "Managing or Deleting Your Account",
    body: "You can update your personal information, saved addresses, password, or permanently deactivate your account anytime from My Account -> Security Settings.",
  },
];

export default function TermsPage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="Terms & Conditions"
      title="Terms, Conditions & Privacy Policy"
      subtitle="Clear guidelines covering ordering, B2B quantities, OTP-verified Cash on Delivery, shipping, and how Electro protects your personal data."
      activeHref="/terms"
    >
      <section className="border border-[#ebebeb] bg-white p-6 sm:p-8">
        <h2 className="border-b border-[#ebebeb] pb-3 text-[19px] font-semibold text-black">
          Terms & Conditions
        </h2>
        <div className="mt-5 space-y-5 text-[13.5px] leading-[1.8]">
          {TERMS_SECTIONS.map((sec) => (
            <div key={sec.title}>
              <h3 className="text-[15px] font-semibold text-black">
                {sec.title}
              </h3>
              <p className="mt-1">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="privacy"
        className="border border-[#ebebeb] bg-white p-6 sm:p-8"
      >
        <h2 className="border-b border-[#ebebeb] pb-3 text-[19px] font-semibold text-black">
          Privacy Policy
        </h2>
        <div className="mt-5 space-y-5 text-[13.5px] leading-[1.8]">
          {PRIVACY_SECTIONS.map((sec) => (
            <div key={sec.title}>
              <h3 className="text-[15px] font-semibold text-black">
                {sec.title}
              </h3>
              <p className="mt-1">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </StoreInfoShell>
  );
}
