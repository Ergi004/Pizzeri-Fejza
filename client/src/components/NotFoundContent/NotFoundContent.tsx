"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  defaultLocale,
  getDictionary,
  isLocale,
  Locale,
  localizedPath,
} from "@/lib/i18n";

export const NotFoundContent = () => {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale | null>(null);
  const t = getDictionary(locale || defaultLocale).notFound;

  // The 404 page is prerendered without a locale. Keep the text hidden until
  // the URL is read, so it never shows in the wrong language first.
  useEffect(() => {
    const firstSegment = pathname.split("/").filter(Boolean)[0] || "";
    setLocale(isLocale(firstSegment) ? firstSegment : defaultLocale);
  }, [pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff7ed] px-4 text-center text-[#211713]">
      <section className={`max-w-xl ${locale ? "" : "invisible"}`}>
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#b91c1c]">
          404
        </p>
        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[#5f4b3f]">
          {t.text}
        </p>
        <Link
          href={localizedPath(locale || defaultLocale)}
          className="mt-8 inline-flex rounded-full bg-[#b91c1c] px-6 py-3 font-bold uppercase tracking-wide text-white transition hover:bg-[#991b1b]"
        >
          {t.back}
        </Link>
      </section>
    </main>
  );
};
