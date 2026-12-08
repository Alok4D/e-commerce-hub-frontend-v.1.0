export default function AboutHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      {/* Headings */}
      <div className="text-center">
        <h2 className="mb-[10px] text-[30px] font-semibold leading-[1.2] text-[#F03333] md:text-[50px]">
          Empowering eCommerce
        </h2>
        <h2 className="mb-[25px] text-[30px] font-semibold leading-[1.2] text-black md:text-[50px]">
          brands everywhere.
        </h2>
        <p className="text-[14px] leading-[1.7] text-[#636363]">
          Learn more about our story and the hard-working
          <br className="hidden sm:block" /> people behind the pink envelope.
        </p>
      </div>

      {/* Banner Image */}
      <div className="mb-[50px] mt-10 md:mb-[54px]">
        <img
          src="/images/about/about-1.jpg"
          alt="Empowering eCommerce brands"
          className="mx-auto w-full max-w-[1410px] object-cover"
        />
      </div>

      {/* Mission */}
      <p className="mx-auto mb-[65px] max-w-[670px] text-center text-[16px] font-semibold leading-[25px] text-black md:text-[20px] md:leading-[30px]">
        To empower digital retailers to automate and personalize their customer
        communications by leveraging deep-data and behavioral-based marketing
        automation.
      </p>
    </section>
  );
}
