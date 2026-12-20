import type { Metadata } from "next";
import { LangAttribute } from "@/components/LangAttribute/LangAttribute";
import { PageLoader } from "@/components/PageLoader/PageLoader";
import { defaultLocale, localeTags } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: "Pizzeria Fejza",
  title: {
    default: "Pizzeria Fejza | Piceri në Bathore, Kamëz",
    template: "%s",
  },
  description:
    "Pizzeria Fejza në Bathore, Kamëz. Pizza italiane, sanduiçe me brumë pice dhe porosi telefonike.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    siteName: "Pizzeria Fejza",
    title: "Pizzeria Fejza | Piceri në Bathore, Kamëz",
    description:
      "Pizza të freskëta dhe sanduiçe me brumë pice në Rruga Gjallica Bathore, Kamez 1054.",
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl(siteConfig.images.hero),
        width: 1200,
        height: 960,
        alt: "Pizza e Pizzeria Fejza në Bathore, Kamëz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pizzeria Fejza | Piceri në Bathore, Kamëz",
    description:
      "Pizza të freskëta dhe sanduiçe me brumë pice në Bathore, Kamëz.",
    images: [absoluteUrl(siteConfig.images.hero)],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: siteConfig.images.logo,
  },
};

// Pages are prerendered, so the shared <html> tag cannot know the locale. This
// runs before anything is painted; correcting it later makes browsers think the
// page changed language and offer (or start) a translation.
const setLangScript = `(function(){var t=${JSON.stringify(localeTags)};var l=location.pathname.split("/")[1];document.documentElement.lang=Object.prototype.hasOwnProperty.call(t,l)?t[l]:t.${defaultLocale}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={localeTags[defaultLocale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setLangScript }} />
        <noscript>
          <style>{".pizza-loader{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <PageLoader />
        <LangAttribute />
        {children}
      </body>
    </html>
  );
}
