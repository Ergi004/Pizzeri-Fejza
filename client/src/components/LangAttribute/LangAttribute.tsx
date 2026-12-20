"use client";

import { defaultLocale, isLocale, localeTags } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const LangAttribute = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Admin pages have no locale in the URL and set their own language.
    if (pathname.startsWith("/admin")) {
      return;
    }

    const firstSegment = pathname.split("/").filter(Boolean)[0];
    const locale = firstSegment && isLocale(firstSegment) ? firstSegment : defaultLocale;

    document.documentElement.lang = localeTags[locale];
  }, [pathname]);

  return null;
};
