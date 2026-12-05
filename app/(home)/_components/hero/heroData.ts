export interface MegaMenuGroup {
  title?: string;
  links: {
    label: string;
    href: string;
    subtext?: string;
    dividerTop?: boolean;
    dividerBottom?: boolean;
  }[];
}

export interface DepartmentCategory {
  label: string;
  href: string;
  bgImage?: string;
  columns: MegaMenuGroup[][];
}

export const departmentTopLinks = [
  { label: "Value of the Day", href: "/shop/value-of-the-day" },
  { label: "Top 100 Offers", href: "/shop/top-100-offers" },
  { label: "New Arrivals", href: "/shop/new-arrivals" },
];

export const departmentCategories: DepartmentCategory[] = [
  {
    label: "Computers & Accessories",
    href: "/category/computers-accessories",
    bgImage: "/images/megamenu/img1.png",
    columns: [
      [
        {
          title: "Computers & Accessories",
          links: [
            { label: "All Computers & Accessories", href: "/category/computers-accessories" },
            { label: "Laptops, Desktops & Monitors", href: "/category/laptops-computers" },
            { label: "Printers & Ink", href: "/category/printers-ink" },
            { label: "Networking & Internet Devices", href: "/category/networking" },
            { label: "Computer Accessories", href: "/category/computer-accessories" },
            { label: "Software", href: "/category/software" },
            {
              label: "All Electronics",
              href: "/shop",
              subtext: "Discover more products",
              dividerTop: true,
            },
          ],
        },
      ],
      [
        {
          title: "Office & Stationery",
          links: [
            { label: "All Office & Stationery", href: "/category/office-supplies" },
          ],
        },
      ],
    ],
  },
  {
    label: "Cameras, Audio & Video",
    href: "/category/cameras-audio-video",
    bgImage: "/images/megamenu/img4.png",
    columns: [
      [
        {
          title: "Cameras & Photography",
          links: [
            { label: "Lenses", href: "/category/lenses" },
            { label: "Camera Accessories", href: "/category/camera-accessories" },
            { label: "Security & Surveillance", href: "/category/security" },
            { label: "Binoculars & Telescopes", href: "/category/binoculars" },
            { label: "Camcorders", href: "/category/camcorders" },
            { label: "Software", href: "/category/software" },
            {
              label: "All Electronics",
              href: "/shop",
              subtext: "Discover more products",
              dividerTop: true,
            },
          ],
        },
      ],
      [
        {
          title: "Audio & Video",
          links: [
            { label: "All Audio & Video", href: "/category/audio-video" },
            { label: "Headphones & Speakers", href: "/category/audio-speakers" },
          ],
        },
      ],
    ],
  },
  {
    label: "Mobiles & Tablets",
    href: "/category/mobiles-tablets",
    bgImage: "/images/megamenu/img3.png",
    columns: [
      [
        {
          title: "Mobiles & Tablets",
          links: [
            { label: "All Mobile Phones", href: "/category/mobile-phones" },
            { label: "Smartphones", href: "/category/smartphones" },
            { label: "Refurbished Mobiles", href: "/category/refurbished-mobiles" },
            {
              label: "All Mobile Accessories",
              href: "/category/mobile-accessories",
              dividerTop: true,
            },
            { label: "Cases & Covers", href: "/category/cases-covers" },
            {
              label: "All Electronics",
              href: "/shop",
              subtext: "Discover more products",
              dividerTop: true,
            },
          ],
        },
      ],
      [
        {
          links: [
            { label: "All Tablets", href: "/category/tablets" },
            { label: "Tablet Accessories", href: "/category/tablet-accessories" },
          ],
        },
      ],
    ],
  },
  {
    label: "Movies, Music & Video Game",
    href: "/category/movies-music-video-game",
    bgImage: "/images/megamenu/img2.png",
    columns: [
      [
        {
          title: "Movies & TV Shows",
          links: [
            { label: "All Movies & TV Shows", href: "/category/movies" },
            { label: "All English", href: "/category/movies-english" },
            { label: "All Hindi", href: "/category/movies-hindi", dividerBottom: true },
          ],
        },
        {
          title: "Video Games",
          links: [
            { label: "PC Games", href: "/category/pc-games" },
            { label: "Consoles", href: "/category/consoles" },
            { label: "Accessories", href: "/category/gaming-accessories" },
          ],
        },
      ],
      [
        {
          title: "Music",
          links: [
            { label: "All Music", href: "/category/music" },
            { label: "Indian Classical", href: "/category/classical" },
            { label: "Musical Instruments", href: "/category/instruments" },
          ],
        },
      ],
    ],
  },
  {
    label: "TV & Audio",
    href: "/category/tv-audio",
    bgImage: "/images/megamenu/img5.png",
    columns: [
      [
        {
          title: "Audio & Video",
          links: [
            { label: "All Audio & Video", href: "/category/tv-audio" },
            { label: "Televisions", href: "/category/televisions" },
            { label: "Headphones", href: "/category/headphones" },
            { label: "Speakers", href: "/category/speakers" },
            { label: "Audio & Video Accessories", href: "/category/av-accessories" },
            {
              label: "Electro Home Appliances",
              href: "/shop",
              subtext: "Available in select cities",
              dividerTop: true,
            },
          ],
        },
      ],
      [
        {
          title: "Music",
          links: [
            { label: "Televisions", href: "/category/televisions" },
            { label: "Headphones", href: "/category/headphones" },
          ],
        },
      ],
    ],
  },
  {
    label: "Watches & Eyewear",
    href: "/category/watches-eyewear",
    bgImage: "/images/megamenu/img6.png",
    columns: [
      [
        {
          title: "Watches",
          links: [
            { label: "All Watches", href: "/category/watches" },
            { label: "Men's Watches", href: "/category/mens-watches" },
            { label: "Women's Watches", href: "/category/womens-watches" },
            { label: "Premium Watches", href: "/category/premium-watches" },
            { label: "Deals on Watches", href: "/category/deals-watches" },
          ],
        },
      ],
      [
        {
          title: "Eyewear",
          links: [{ label: "Men's Sunglasses", href: "/category/sunglasses" }],
        },
      ],
    ],
  },
  {
    label: "Car, Motorbike & Industrial",
    href: "/category/car-motorbike-industrial",
    bgImage: "/images/megamenu/img7.png",
    columns: [
      [
        {
          title: "Car & Motorbike",
          links: [
            { label: "All Cars & Bikes", href: "/category/car-motorbike" },
            { label: "Car & Bike Care", href: "/category/car-care" },
            { label: "Lubricants", href: "/category/lubricants", dividerBottom: true },
          ],
        },
        {
          title: "Shop for Bike",
          links: [
            { label: "Helmets & Gloves", href: "/category/helmets" },
            { label: "Bike Parts", href: "/category/bike-parts" },
          ],
        },
      ],
      [
        {
          title: "Industrial Supplies",
          links: [
            { label: "All Industrial Supplies", href: "/category/industrial" },
            { label: "Lab & Scientific", href: "/category/lab-scientific" },
          ],
        },
      ],
    ],
  },
  {
    label: "Gadgets",
    href: "/category/gadgets",
    bgImage: "/images/megamenu/img1.png",
    columns: [
      [
        {
          title: "Computers & Accessories",
          links: [
            { label: "All Computers & Accessories", href: "/category/computers-accessories" },
            { label: "Laptops, Desktops & Monitors", href: "/category/laptops-computers" },
            { label: "Printers & Ink", href: "/category/printers-ink" },
            { label: "Networking & Internet Devices", href: "/category/networking" },
            { label: "Computer Accessories", href: "/category/computer-accessories" },
            { label: "Software", href: "/category/software" },
            {
              label: "All Electronics",
              href: "/shop",
              subtext: "Discover more products",
              dividerTop: true,
            },
          ],
        },
      ],
      [
        {
          title: "Office & Stationery",
          links: [
            { label: "All Office & Stationery", href: "/category/office-supplies" },
          ],
        },
      ],
    ],
  },
  {
    label: "Printers & Inks",
    href: "/category/printers-inks",
    bgImage: "/images/megamenu/img2.png",
    columns: [
      [
        {
          title: "Movies & TV Shows",
          links: [
            { label: "All Movies & TV Shows", href: "/category/movies" },
            { label: "All English", href: "/category/movies-english" },
            { label: "All Hindi", href: "/category/movies-hindi", dividerBottom: true },
          ],
        },
        {
          title: "Video Games",
          links: [
            { label: "PC Games", href: "/category/pc-games" },
            { label: "Consoles", href: "/category/consoles" },
            { label: "Accessories", href: "/category/gaming-accessories" },
          ],
        },
      ],
      [
        {
          title: "Music",
          links: [
            { label: "All Music", href: "/category/music" },
            { label: "Indian Classical", href: "/category/classical" },
            { label: "Musical Instruments", href: "/category/instruments" },
          ],
        },
      ],
    ],
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    bgImage: "/images/megamenu/img6.png",
    columns: [
      [
        {
          title: "Accessories",
          links: [
            { label: "Home v1", href: "/" },
            { label: "Home v2", href: "/home-v2" },
            { label: "Home v3", href: "/home-v3" },
            { label: "Home v4", href: "/home-v4" },
          ],
        },
      ],
    ],
  },
];

export const heroSlides = [
  {
    id: 1,
    titleTop: "THE NEW",
    titleBottom: "STANDARD",
    subtitle: "UNDER FAVORABLE SMARTWATCHES",
    priceLabel: "FROM",
    price: "$749",
    image: "/images/hero/slide-1.png",
    alt: "Smartwatches",
    textAnim: "animate-electro-fade-in-up",
    imageAnim: "animate-electro-zoom-in",
  },
  {
    id: 2,
    titleTop: "THE NEW",
    titleBottom: "STANDARD",
    subtitle: "UNDER FAVORABLE SMARTWATCHES",
    priceLabel: "FROM",
    price: "$749",
    image: "/images/hero/slide-2.png",
    alt: "SUHD TV",
    textAnim: "animate-electro-slide-in-left",
    imageAnim: "animate-electro-slide-in-right",
  },
  {
    id: 3,
    titleTop: "THE NEW",
    titleBottom: "STANDARD",
    subtitle: "UNDER FAVORABLE SMARTWATCHES",
    priceLabel: "FROM",
    price: "$749",
    image: "/images/hero/slide-3.png",
    alt: "Smartwatch edition 3",
    textAnim: "animate-electro-fade-in-up",
    imageAnim: "animate-electro-zoom-in",
  },
];

export const categoryCards = [
  {
    label: "Accessories",
    image: "/images/hero/cat-accessories.jpg",
    href: "/category/accessories",
  },
  {
    label: "Laptop Speakers",
    image: "/images/hero/cat-laptop-speakers.jpg",
    href: "/category/laptop-speakers",
  },
  {
    label: "All in One",
    image: "/images/hero/cat-all-in-one.jpg",
    href: "/category/all-in-one",
  },
  {
    label: "Audio Speakers",
    image: "/images/hero/cat-audio-speakers.jpg",
    href: "/category/audio-speakers",
  },
  {
    label: "Camera",
    image: "/images/hero/cat-camera.png",
    href: "/category/cameras",
  },
];

export const promoBanners = [
  {
    id: 1,
    image: "/images/hero/promo-1.png",
    href: "/shop",
    alt: "Gaming controller deals",
  },
  {
    id: 2,
    image: "/images/hero/promo-2.png",
    href: "/shop",
    alt: "Smartphone deals",
  },
  {
    id: 3,
    image: "/images/hero/promo-3.png",
    href: "/shop",
    alt: "Laptop deals",
  },
];
