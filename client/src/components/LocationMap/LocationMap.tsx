// components/LocationMap.tsx
'use client';
import type { ReactNode } from "react";
import { FaLocationArrow } from "react-icons/fa";
import { Reveal } from "@/components/Reveal/Reveal";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";

type LocationMapProps = {
  // Extra details under the title.
  children?: ReactNode;
  locale?: Locale;
};

export const LocationMap = ({
  children,
  locale = defaultLocale,
}: LocationMapProps) => {
  const t = getDictionary(locale);
  const latitude = 41.371666;
  const longitude = 19.780297;
  

  return (
    <section className="bg-[#f8ead3] pb-24 pt-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="text-[#211713]">
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {t.location.title}
            </h2>
            {children && <div className="mt-5">{children}</div>}
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#991b1b] active:scale-[0.97]"
          >
            <FaLocationArrow className="text-xs" />
            {t.location.directions}
          </a>
        </Reveal>

      <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-[#f3e2c8] md:aspect-[21/9]">
        <iframe
          title={t.location.mapTitle}
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2994.1169036791175!2d19.77780301163832!3d41.37154477118222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1350321835093d69%3A0xf0a8af6a7a08c411!2sPiceri%20Fejza!5e0!3m2!1s${t.location.mapLanguage}!2s!4v1738459488289!5m2!1s${t.location.mapLanguage}!2s`}
          className="border-0"
        ></iframe>
      </div>

        <p className="mt-6 text-center text-[#5f4b3f]">
          {t.location.note}
        </p>
      </div>
    </section>
  );
};

 
