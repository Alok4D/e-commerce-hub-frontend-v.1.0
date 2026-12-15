import StoreInfoShell from "@/app/_components/StoreInfoShell";
import FaqAccordion from "./_components/FaqAccordion";

export default function FaqsPage() {
  return (
    <StoreInfoShell
      breadcrumbLabel="FAQs"
      title="Frequently Asked Questions"
      subtitle="Quick answers to common questions about ordering, shipping, B2B MOQ, OTP verification, and official product warranties."
      activeHref="/faqs"
    >
      <FaqAccordion />
    </StoreInfoShell>
  );
}
