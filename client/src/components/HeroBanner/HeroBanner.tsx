import Link from "next/link";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import {
  defaultLocale,
  getDictionary,
  Locale,
  localizedPath,
} from "@/lib/i18n";
import { HeroPizza } from "./HeroPizza";

type HeroBannerProps = {
  locale?: Locale;
};

export const HeroBanner = ({ locale = defaultLocale }: HeroBannerProps) => {
  const t = getDictionary(locale);

  return (
    <section className="relative isolate overflow-hidden bg-[#211713] pt-20 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_58%,rgba(217,119,6,0.42),rgba(185,28,28,0.2)_32%,transparent_62%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-x-6 px-4 sm:px-6 lg:min-h-[min(calc(100svh-5rem),50rem)] lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div className="relative z-10 pb-8 pt-12 lg:py-16">
          <p className="hero-rise text-base font-semibold text-[#f6c453]">
            {t.hero.since}
          </p>
          <h1 className="hero-rise mt-4 text-6xl font-black leading-[0.95] tracking-tight [animation-delay:60ms] sm:text-7xl xl:text-8xl">
            {t.hero.title}
          </h1>
          <p className="hero-rise mt-6 max-w-lg text-xl leading-8 text-white/85 [animation-delay:120ms]">
            {t.hero.text}
          </p>
          <div className="hero-rise mt-9 flex flex-col gap-3 [animation-delay:180ms] sm:flex-row">
            <Link
              href={localizedPath(locale, "/menu")}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-7 py-4 text-base font-bold uppercase tracking-wide text-white transition hover:bg-[#991b1b] active:scale-[0.97]"
            >
              {t.hero.menu}
              <FaArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="tel:+355686417599"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-4 text-base font-bold uppercase tracking-wide text-white transition hover:bg-white/10 active:scale-[0.97]"
            >
              <FaPhoneAlt className="text-sm" />
              {t.nav.order}
            </Link>
          </div>
          <ul className="hero-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/75 [animation-delay:240ms]">
            {t.hero.tags.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-roll mx-auto mb-10 w-full max-w-[36rem] lg:my-6 lg:max-w-none">
          <HeroPizza alt={t.hero.imageAlt} hint={t.hero.spinHint} />
        </div>
      </div>
    </section>
  );
};
