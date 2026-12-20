import React from "react";
import { Header } from "../components/Header/Header";
import { HeroBanner } from "../components/HeroBanner/HeroBanner";
import { AboutSection } from "../components/AboutUs/AboutUs";
import { Menu } from "../components/Menu/Menu";
import { GameHeroBanner } from "@/components/GameHeroBanner/GameHeroBanner";
import { WhyUsSection } from "../components/WhyUsSection/WhyUsSection";
import { LocationMap } from "../components/LocationMap/LocationMap";
import { Footer } from "../components/Footer/Footer";
import { LocalSeoSection } from "@/components/LocalSeoSection/LocalSeoSection";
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
  title: t.meta.homeTitle,
  description: t.meta.homeDescription,
  alternates: {
    canonical: absoluteUrl("/"),
    languages: localeAlternates("/"),
  },
  openGraph: {
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl(siteConfig.images.hero),
        width: 1200,
        height: 960,
        alt: t.images.social,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    images: [absoluteUrl(siteConfig.images.hero)],
  },
};

const page = async () => {
  return (
    <main className="min-h-screen bg-[#fff7ed] text-[#211713]">
      <Header />
      <HeroBanner locale={defaultLocale} />
      <AboutSection locale={defaultLocale} />
      <Menu locale={defaultLocale} />
      <GameHeroBanner locale={defaultLocale} />
      <WhyUsSection locale={defaultLocale} />
      <LocalSeoSection locale={defaultLocale} />
      <LocationMap locale={defaultLocale} />
      <Footer locale={defaultLocale} />
      <SEO jsonLd={[restaurantJsonLd(defaultLocale, await getOpeningHours())]} />
    </main>
  );
};

export default page;
