import Image from "next/image";
import { Reveal } from "@/components/Reveal/Reveal";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";

type LocalSeoSectionProps = {
  locale?: Locale;
};

export const LocalSeoSection = ({
  locale = defaultLocale,
}: LocalSeoSectionProps) => {
  const t = getDictionary(locale);
  const items = [
    {
      title: t.localSeo.bathoreTitle,
      text: t.localSeo.bathoreText,
    },
    {
      title: t.localSeo.kamezTitle,
      text: t.localSeo.kamezText,
    },
    {
      title: t.localSeo.deliveryTitle,
      text: t.localSeo.deliveryText,
    },
  ];

  return (
    <section className="bg-[#f8ead3] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Reveal className="max-w-2xl">
              <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-[#211713] [text-wrap:balance] sm:text-5xl">
                {t.localSeo.title}
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5f4b3f]">
                {t.localSeo.intro}
              </p>
            </Reveal>

            <Reveal
              variant="wipe"
              className="group mt-8 overflow-hidden rounded-tl-[3rem] rounded-br-[3rem]"
            >
              <Image
                src="/images/pizza-margherita-fejza-bathore.webp"
                alt={t.images.margherita}
                className="photo-zoom h-64 w-full object-cover"
                width={1586}
                height={992}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>

          <div className="space-y-7">
            {items.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 70}>
                <article className="border-t border-[#d8c3a2] pt-7">
                  <h3 className="text-2xl font-black leading-tight text-[#211713]">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[#5f4b3f]">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
