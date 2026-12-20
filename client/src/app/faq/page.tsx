import { FAQSection } from "@/components/FAQSection/FAQSection";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { SEO } from "@/components/SEO/SEO";
import { defaultLocale, getDictionary } from "@/lib/i18n";
import { absoluteUrl, faqJsonLd, localeAlternates, siteConfig } from "@/lib/seo";
import { getFaqItems } from "@/server/site/faq";
import type { Metadata } from "next";

const t = getDictionary(defaultLocale);

export const metadata: Metadata = {
  title: t.meta.faqTitle,
  description: t.meta.faqDescription,
  alternates: {
    canonical: absoluteUrl("/faq"),
    languages: localeAlternates("/faq"),
  },
  openGraph: {
    title: t.meta.faqTitle,
    description: t.meta.faqDescription,
    url: absoluteUrl("/faq"),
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

const page = async () => {
  return (
    <>
      <Header locale={defaultLocale} />
      <main className="min-h-screen bg-[#fff7ed] pt-20 text-[#211713]">
        <FAQSection locale={defaultLocale} titleAs="h1" />
      </main>
      <Footer locale={defaultLocale} />
      <SEO jsonLd={[faqJsonLd(await getFaqItems(defaultLocale))]} />
    </>
  );
};

export default page;
