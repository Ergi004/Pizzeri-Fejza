import "server-only";
import { formatOpeningHours } from "@/lib/openingHours";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getOpeningHours } from "./openingHours";

// FAQ answers can contain {hours}, replaced with the hours from the admin panel.
export const getFaqItems = async (locale: Locale) => {
  const hours = formatOpeningHours(await getOpeningHours(), locale);

  return getDictionary(locale).faq.items.map((item) => ({
    ...item,
    answer: item.answer.replace("{hours}", hours),
  }));
};
