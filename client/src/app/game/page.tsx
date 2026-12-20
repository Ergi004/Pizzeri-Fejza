import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PizzaGame } from "@/components/Game/PizzaGame";
import { defaultLocale, getDictionary } from "@/lib/i18n";
import { absoluteUrl, localeAlternates, siteConfig } from "@/lib/seo";
import type { Metadata } from "next";

const t = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: t.game.metaTitle,
  description: t.game.metaDescription,
  alternates: {
    canonical: absoluteUrl("/game"),
    languages: localeAlternates("/game"),
  },
  openGraph: {
    title: t.game.metaTitle,
    description: t.game.metaDescription,
    url: absoluteUrl("/game"),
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
    title: t.game.metaTitle,
    description: t.game.metaDescription,
    images: [absoluteUrl(siteConfig.images.hero)],
  },
};

const GamePage = () => {
  return (
    <main className="min-h-screen bg-[#fff7ed] text-[#211713]">
      <Header locale={defaultLocale} />
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 lg:px-8">
        <PizzaGame locale={defaultLocale} />
      </div>
      <Footer locale={defaultLocale} />
    </main>
  );
};

export default GamePage;
