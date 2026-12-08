import ContactMap from "./ContactMap";
import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";

export default function ContactPageClient() {
  return (
    <main className="font-poppins text-[13px] text-[#636363]">
      <ContactMap />

      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-0">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <ContactInfoCard />
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
