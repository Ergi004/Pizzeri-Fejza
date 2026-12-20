import "server-only";
import { cookies } from "next/headers";
import { adminLocaleCookie } from "@/lib/adminI18n";
import { defaultLocale, isLocale, Locale } from "@/lib/i18n";

export const readAdminLocale = async (): Promise<Locale> => {
  const value = (await cookies()).get(adminLocaleCookie)?.value || "";
  return isLocale(value) ? value : defaultLocale;
};
