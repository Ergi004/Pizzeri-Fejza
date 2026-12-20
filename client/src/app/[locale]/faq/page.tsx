import { FAQSection } from "@/components/FAQSection/FAQSection";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { SEO } from "@/components/SEO/SEO";
import { getDictionary, isLocale, Locale, locales, localizedPath } from "@/lib/i18n";
import { absoluteUrl, faqJsonLd, siteConfig } from "@/lib/seo";
import { getFaqItems } from "@/server/site/faq";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type LocaleFAQPageProps = {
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
}: LocaleFAQPageProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);

  return {
    title: t.meta.faqTitle,
    description: t.meta.faqDescription,
    alternates: {
      canonical: absoluteUrl(localizedPath(locale, "/faq")),
      languages: Object.fromEntries(
        locales.map((item) => [
          item === "al" ? "sq-AL" : item,
          absoluteUrl(localizedPath(item, "/faq")),
        ])
      ),
    },
    openGraph: {
      title: t.meta.faqTitle,
      description: t.meta.faqDescription,
      url: absoluteUrl(localizedPath(locale, "/faq")),
      images: [
        {
          url: absoluteUrl(siteConfig.images.hero),
          width: 1200,
          height: 960,
          alt: t.faq.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.faqTitle,
      description: t.meta.faqDescription,
      images: [absoluteUrl(siteConfig.images.hero)],
    },
  };
};

const page = async ({ params }: LocaleFAQPageProps) => {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const activeLocale = locale as Locale;

  return (
    <>
      <Header locale={activeLocale} />
      <main className="min-h-screen bg-[#fff7ed] pt-20 text-[#211713]">
        <FAQSection locale={activeLocale} titleAs="h1" />
      </main>
      <Footer locale={activeLocale} />
      <SEO jsonLd={[faqJsonLd(await getFaqItems(activeLocale))]} />
    </>
  );
};

export default page;
