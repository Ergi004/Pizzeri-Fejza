import React from "react";
import { FullMenu } from "@/components/FullMenu/FullMenu";
import { Header } from "@/components/Header/Header";
import { defaultLocale, getDictionary } from "@/lib/i18n";
import {
  absoluteUrl,
  localeAlternates,
  siteConfig,
} from "@/lib/seo";
import type { Metadata } from "next";

const t = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: t.meta.menuTitle,
  description: t.meta.menuDescription,
  alternates: {
    canonical: absoluteUrl("/menu"),
    languages: localeAlternates("/menu"),
  },
  openGraph: {
    title: t.meta.menuTitle,
    description: t.meta.menuDescription,
    url: absoluteUrl("/menu"),
    type: "website",
    images: [
      {
        url: absoluteUrl(siteConfig.images.hero),
        width: 1200,
        height: 960,
        alt: t.images.menuHero,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.menuTitle,
    description: t.meta.menuDescription,
    images: [absoluteUrl(siteConfig.images.hero)],
  },
};

const page = () => {
  return (
    <>
      <Header />
      <FullMenu locale={defaultLocale} />
    </>
  );
};

export default page;
