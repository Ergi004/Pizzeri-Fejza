import React from "react";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { SEO } from "@/components/SEO/SEO";
import { defaultLocale, getDictionary } from "@/lib/i18n";
import {
  absoluteUrl,
  localeAlternates,
  restaurantJsonLd,
  siteConfig,
} from "@/lib/seo";
import type { Metadata } from "next";
import { getOpeningHours } from "@/server/site/openingHours";

const t = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: t.meta.contactTitle,
  description: t.meta.contactDescription,
  alternates: {
    canonical: absoluteUrl("/contact"),
    languages: localeAlternates("/contact"),
  },
  openGraph: {
    title: t.meta.contactTitle,
    description: t.meta.contactDescription,
    url: absoluteUrl("/contact"),
    type: "website",
    images: [
      {
        url: absoluteUrl(siteConfig.images.about),
        width: 1200,
        height: 1800,
        alt: t.images.social,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.contactTitle,
    description: t.meta.contactDescription,
    images: [absoluteUrl(siteConfig.images.about)],
  },
};

const page = async () => {
  return (
    <>
      <Header />
      <Contact locale={defaultLocale} />
      <Footer locale={defaultLocale} />
      <SEO jsonLd={[restaurantJsonLd(defaultLocale, await getOpeningHours(), "/contact")]} />
    </>
  );
};

export default page;
