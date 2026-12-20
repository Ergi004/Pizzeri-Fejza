import { getDictionary, Locale, locales, localizedPath } from "@/lib/i18n";

export const siteConfig = {
  name: "Pizzeria Fejza",
  siteUrl: "https://picerifejza.al",
  phone: "+355686417599",
  displayPhone: "+355 68 64 17 599",
  address: {
    streetAddress: "Rruga Gjallica Bathore",
    addressLocality: "Kamez",
    postalCode: "1054",
    addressCountry: "AL",
  },
  geo: {
    latitude: 41.371666,
    longitude: 19.780297,
  },
  images: {
    logo: "/images/pizzeria-fejza-logo.webp",
    logoWebp: "/images/pizzeria-fejza-logo.webp",
    hero: "/images/pizza-fejza-bathore.webp",
    about: "/images/pizza-ne-pergatitje-fejza-bathore.webp",
    aboutWebp: "/images/pizza-ne-pergatitje-fejza-bathore.webp",
    margheritaWebp: "/images/pizza-margherita-fejza-bathore.webp",
    sandwichWebp: "/images/sanduic-brume-pice-fejza.webp",
  },
  socialLinks: [
    "https://www.facebook.com/profile.php?id=100063568629238",
    "https://www.instagram.com/pizzeriafejza/",
    "https://www.tiktok.com/@pizzeriafejza",
    "https://wa.me/355686417599",
  ],
  openingHours: ["Mo-Sa 08:00-20:00"],
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Piceri%20Fejza%2C%20Rruga%20Gjallica%20Bathore%2C%20Kamez%201054%2C%20Albania",
};

export const absoluteUrl = (path = "/") =>
  `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const localeAlternates = (path = "/") =>
  Object.fromEntries(
    locales.map((locale) => [
      locale === "al" ? "sq-AL" : locale,
      absoluteUrl(localizedPath(locale, path)),
    ])
  );

export const restaurantJsonLd = (locale: Locale, path = "/") => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${absoluteUrl(localizedPath(locale, path))}#restaurant`,
  name: siteConfig.name,
  url: absoluteUrl(localizedPath(locale, path)),
  image: [
    absoluteUrl(siteConfig.images.hero),
    absoluteUrl(siteConfig.images.aboutWebp),
    absoluteUrl(siteConfig.images.margheritaWebp),
    absoluteUrl(siteConfig.images.sandwichWebp),
  ],
  logo: absoluteUrl(siteConfig.images.logo),
  telephone: siteConfig.phone,
  priceRange: "Lekë",
  servesCuisine: ["Pizza", "Italian", "Sandwiches"],
  menu: absoluteUrl(localizedPath(locale, "/menu")),
  sameAs: siteConfig.socialLinks,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  openingHours: siteConfig.openingHours,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  hasMap: siteConfig.mapsUrl,
  areaServed: [
    "Bathore",
    getDictionary(locale).location.areaNearby,
  ],
});

export const faqJsonLd = (
  faqs: ReadonlyArray<{
    question: string;
    answer: string;
  }>
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});
