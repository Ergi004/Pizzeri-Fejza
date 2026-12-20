import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PizzaGame } from "@/components/Game/PizzaGame";
import { getDictionary, isLocale, Locale, locales, localizedPath } from "@/lib/i18n";
import { absoluteUrl, localeAlternates, siteConfig } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type LocaleGamePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export const generateStaticParams = () =>
  locales.map((locale) => ({
    locale,
  }));

export const generateMetadata = async ({
  params,
}: LocaleGamePageProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const activeLocale = locale as Locale;
  const t = getDictionary(activeLocale);

  return {
    title: t.game.metaTitle,
    description: t.game.metaDescription,
    alternates: {
      canonical: absoluteUrl(localizedPath(activeLocale, "/game")),
      languages: localeAlternates("/game"),
    },
    openGraph: {
      title: t.game.metaTitle,
      description: t.game.metaDescription,
      url: absoluteUrl(localizedPath(activeLocale, "/game")),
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
};

const LocaleGamePage = async ({ params }: LocaleGamePageProps) => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const activeLocale = locale as Locale;

  return (
    <main className="min-h-screen bg-[#fff7ed] text-[#211713]">
      <Header locale={activeLocale} />
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 lg:px-8">
        <PizzaGame locale={activeLocale} />
      </div>
      <Footer locale={activeLocale} />
    </main>
  );
};

export default LocaleGamePage;
