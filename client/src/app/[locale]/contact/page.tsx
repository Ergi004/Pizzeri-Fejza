import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { SEO } from "@/components/SEO/SEO";
import { getDictionary, isLocale, Locale, locales, localizedPath } from "@/lib/i18n";
import { absoluteUrl, restaurantJsonLd, siteConfig } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOpeningHours } from "@/server/site/openingHours";

type LocaleContactPageProps = {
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
}: LocaleContactPageProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);

  return {
    title: t.meta.contactTitle,
    description: t.meta.contactDescription,
    alternates: {
      canonical: absoluteUrl(localizedPath(locale, "/contact")),
      languages: Object.fromEntries(
        locales.map((item) => [
          item === "al" ? "sq-AL" : item,
          absoluteUrl(localizedPath(item, "/contact")),
        ])
      ),
    },
    openGraph: {
      title: t.meta.contactTitle,
      description: t.meta.contactDescription,
      url: absoluteUrl(localizedPath(locale, "/contact")),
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
};

const page = async ({ params }: LocaleContactPageProps) => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const activeLocale = locale as Locale;

  return (
    <>
      <Header locale={activeLocale} />
      <Contact locale={activeLocale} />
      <Footer locale={activeLocale} />
      <SEO jsonLd={[restaurantJsonLd(activeLocale, await getOpeningHours(), "/contact")]} />
    </>
  );
};

export default page;
