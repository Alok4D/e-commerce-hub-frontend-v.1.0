import Image from "next/image";

interface BrandLogo {
  id: number;
  name: string;
  src: string;
}

const brandLogos: BrandLogo[] = [
  {
    id: 1,
    name: "Brand 4",
    src: "https://digic.wpbingosite.com/wp-content/uploads/2021/04/Brand-4.png",
  },
  {
    id: 2,
    name: "Brand 5",
    src: "https://digic.wpbingosite.com/wp-content/uploads/2021/04/Brand-5.png",
  },
  {
    id: 3,
    name: "Brand 1",
    src: "https://digic.wpbingosite.com/wp-content/uploads/2021/04/Brand-1.png",
  },
  {
    id: 4,
    name: "Brand 6",
    src: "https://digic.wpbingosite.com/wp-content/uploads/2021/04/Brand-6.png",
  },
];

export default function BrandLogos() {
  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1430px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 border-l border-t border-neutral-200 lg:grid-cols-4">
          {brandLogos.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center justify-center border-b border-r border-neutral-200 bg-white py-[15px] transition-opacity duration-200 hover:opacity-75"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={155}
                height={155}
                className="h-[155px] w-[155px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}