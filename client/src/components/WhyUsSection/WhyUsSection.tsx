"use client";

import Image from "next/image";
import { FaLeaf, FaTags } from "react-icons/fa";
import { Reveal } from "@/components/Reveal/Reveal";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import { getYearsOpen } from "@/lib/experience";
import { useEffect, useState } from "react";

type WhyUsSectionProps = {
  locale?: Locale;
};

export const WhyUsSection = ({ locale = defaultLocale }: WhyUsSectionProps) => {
  const t = getDictionary(locale);
  const [yearsOpen, setYearsOpen] = useState(() => getYearsOpen());
  const icons = [
    <FaTags key="prices" aria-hidden="true" />,
    <FaLeaf key="ingredients" aria-hidden="true" />,
  ];
  const items = [
    {
      title: t.why.experienceTitle(yearsOpen),
      description: t.why.experienceDescription(yearsOpen),
    },
    ...t.why.items,
  ];

  useEffect(() => {
    setYearsOpen(getYearsOpen());
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#fff7ed] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12">
          <h2 className="max-w-3xl text-4xl font-black tracking-tight text-[#211713] sm:text-5xl lg:text-6xl">
            {t.why.title}
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2">
          {items.map((item, index) => {
            const isMain = index === 0;

            return (
              <Reveal
                key={index}
                delayMs={index * 70}
                className={`flex flex-col rounded-3xl p-8 ${
                  isMain
                    ? "relative isolate min-h-[24rem] justify-end overflow-hidden bg-[#b91c1c] text-white lg:row-span-2"
                    : "bg-[#f8ead3] text-[#211713]"
                }`}
              >
                {isMain ? (
                  <Image
                    src="/images/pizza-cutout-fejza.webp"
                    alt=""
                    width={900}
                    height={900}
                    sizes="400px"
                    className="slow-spin absolute -right-20 -top-24 -z-10 w-72 sm:w-96"
                  />
                ) : (
                  <span className="mb-5 text-4xl text-[#b91c1c]">
                    {icons[index - 1]}
                  </span>
                )}
                <h3
                  className={
                    isMain
                      ? "max-w-sm text-4xl font-black leading-none tracking-tight sm:text-5xl"
                      : "text-2xl font-black"
                  }
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-4 max-w-md text-lg leading-7 ${
                    isMain ? "text-white/90" : "text-[#5f4b3f]"
                  }`}
                >
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
