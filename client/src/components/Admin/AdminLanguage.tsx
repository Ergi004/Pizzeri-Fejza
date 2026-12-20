"use client";

import { useEffect, useState } from "react";
import { adminLocaleCookie, getAdminDictionary } from "@/lib/adminI18n";
import { Locale, locales, localeTags } from "@/lib/i18n";

// Admin URLs have no locale segment. The choice is kept in a cookie so the
// server already renders the right language.
export const useAdminLocale = (initialLocale: Locale) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = localeTags[locale];
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    document.cookie = `${adminLocaleCookie}=${nextLocale}; path=/admin; max-age=31536000; samesite=lax`;
    setLocaleState(nextLocale);
  };

  return { locale, setLocale, t: getAdminDictionary(locale) };
};

export const AdminLanguageSwitcher = ({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}) => (
  <div
    role="group"
    aria-label={label}
    className="inline-flex rounded-full border border-[#d8c3a2] p-1"
  >
    {locales.map((item) => (
      <button
        key={item}
        type="button"
        aria-pressed={item === locale}
        onClick={() => onChange(item)}
        className={`rounded-full px-3 py-1 text-xs font-black uppercase transition ${
          item === locale
            ? "bg-[#f6c453] text-[#211713]"
            : "text-[#6f5a4d] hover:text-[#211713]"
        }`}
      >
        {item}
      </button>
    ))}
  </div>
);
