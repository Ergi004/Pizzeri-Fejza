import { AboutSection } from "@/components/AboutUs/AboutUs";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { GameHeroBanner } from "@/components/GameHeroBanner/GameHeroBanner";
import { HeroBanner } from "@/components/HeroBanner/HeroBanner";
import { LocalSeoSection } from "@/components/LocalSeoSection/LocalSeoSection";
import { LocationMap } from "@/components/LocationMap/LocationMap";
import { Menu } from "@/components/Menu/Menu";
import { SEO } from "@/components/SEO/SEO";
import { WhyUsSection } from "@/components/WhyUsSection/WhyUsSection";
import { getDictionary, isLocale, Locale, locales, localizedPath } from "@/lib/i18n";
import { absoluteUrl, restaurantJsonLd, siteConfig } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOpeningHours } from "@/server/site/openingHours";

type LocalePageProps = {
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
}: LocalePageProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);

  return {
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    alternates: {
      canonical: absoluteUrl(localizedPath(locale)),
      languages: Object.fromEntries(
        locales.map((item) => [
          item === "al" ? "sq-AL" : item,
          absoluteUrl(localizedPath(item)),
        ])
      ),
    },
    openGraph: {
      title: t.meta.homeTitle,
      description: t.meta.homeDescription,
      url: absoluteUrl(localizedPath(locale)),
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
};

const page = async ({ params }: LocalePageProps) => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const activeLocale = locale as Locale;

  return (
    <main className="min-h-screen bg-[#fff7ed] text-[#211713]">
      <Header locale={activeLocale} />
      <HeroBanner locale={activeLocale} />
      <AboutSection locale={activeLocale} />
      <Menu locale={activeLocale} />
      <GameHeroBanner locale={activeLocale} />
      <WhyUsSection locale={activeLocale} />
      <LocalSeoSection locale={activeLocale} />
      <LocationMap locale={activeLocale} />
      <Footer locale={activeLocale} />
      <SEO jsonLd={[restaurantJsonLd(activeLocale, await getOpeningHours())]} />
    </main>
  );
};

export default page;
