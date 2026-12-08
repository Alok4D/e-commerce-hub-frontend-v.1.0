export default function ContactMap() {
  return (
    <section className="w-full overflow-hidden bg-[#f4f4f4]">
      <iframe
        title="Digic Store Location"
        src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[420px] w-full border-0 sm:h-[560px] lg:h-[825px]"
      />
    </section>
  );
}
