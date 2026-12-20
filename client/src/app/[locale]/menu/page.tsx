import { FullMenu } from "@/components/FullMenu/FullMenu";
import { Header } from "@/components/Header/Header";
import { getDictionary, isLocale, Locale, locales, localizedPath } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type LocaleMenuPageProps = {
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
}: LocaleMenuPageProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);

  return {
    title: t.meta.menuTitle,
    description: t.meta.menuDescription,
    alternates: {
      canonical: absoluteUrl(localizedPath(locale, "/menu")),
      languages: Object.fromEntries(
        locales.map((item) => [
          item === "al" ? "sq-AL" : item,
          absoluteUrl(localizedPath(item, "/menu")),
        ])
      ),
    },
    openGraph: {
      title: t.meta.menuTitle,
      description: t.meta.menuDescription,
      url: absoluteUrl(localizedPath(locale, "/menu")),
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
};

const page = async ({ params }: LocaleMenuPageProps) => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const activeLocale = locale as Locale;

  return (
    <>
      <Header locale={activeLocale} />
      <FullMenu locale={activeLocale} />
    </>
  );
};

export default page;
