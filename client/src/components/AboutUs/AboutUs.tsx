"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal/Reveal";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import { getYearsOpen } from "@/lib/experience";

type AboutSectionProps = {
  locale?: Locale;
};

export const AboutSection = ({ locale = defaultLocale }: AboutSectionProps) => {
  const [yearsOpen, setYearsOpen] = useState(() => getYearsOpen());
  const t = getDictionary(locale);

  useEffect(() => {
    setYearsOpen(getYearsOpen());
  }, []);

  return (
    <section className="relative bg-[#fff7ed] py-24" id="AboutUs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative isolate mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -inset-2 -z-10 rounded-tl-[5rem] rounded-br-[5rem] border-2 border-[#f6c453] sm:-inset-4" />
            <Reveal
              variant="wipe"
              className="overflow-hidden rounded-tl-[5rem] rounded-br-[5rem]"
            >
              <Image
                src="/images/pizza-ne-pergatitje-fejza-bathore.webp"
                alt={t.images.pizzaPrep}
                className="aspect-[4/5] w-full object-cover object-center"
                width={1400}
                height={1867}
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </Reveal>
          </div>

          <Reveal>
            <h2 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight text-[#211713] [text-wrap:balance] sm:text-5xl lg:text-6xl">
              {t.about.title}
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-[#5f4b3f]">
              <p>{t.about.p1}</p>

              <p>{t.about.p2}</p>

              <p className="border-l-4 border-[#b91c1c] pl-5 font-semibold text-[#211713]">
                {t.about.summary(yearsOpen)}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
