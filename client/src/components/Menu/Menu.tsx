// components/MenuPreview.tsx
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/Reveal/Reveal";
import { menuItems } from "@/lib/Data/Data";
import { FaArrowRight } from "react-icons/fa";
import { PizzaSizePicker } from "./PizzaSizePicker";
import { defaultLocale, getDictionary, Locale, localizedPath } from "@/lib/i18n";

type MenuProps = {
  locale?: Locale;
};

export const Menu = ({ locale = defaultLocale }: MenuProps) => {
  const t = getDictionary(locale);
  const previewItems = {
    pizza: menuItems.pizza.slice(0, 4),
    sanduiche: menuItems.sanduiche.slice(0, 3),
  };

  return (
    <section className="bg-[#f8ead3] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-black tracking-tight text-[#211713] sm:text-5xl lg:text-6xl">
            {t.menu.previewTitle}
          </h2>
          <Link
            href={localizedPath(locale, "/menu")}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#211713] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#3a2a24] active:scale-[0.97]"
          >
            {t.menu.fullMenu}
            <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <PizzaSizePicker
              title={t.menu.pizzas}
              sizesLabel={t.menu.threeSizes}
              labels={{
                small: t.menu.small,
                medium: t.menu.medium,
                family: t.menu.family,
              }}
              pizzas={previewItems.pizza.map((item) => ({
                name: item.name[locale],
                sizes: item.sizes,
              }))}
            />
          </Reveal>

          <Reveal
            delayMs={80}
            className="group overflow-hidden rounded-3xl bg-[#211713] text-white"
          >
            <div className="overflow-hidden">
              <Image
                src="/images/sanduic-brume-pice-fejza.webp"
                alt={t.images.sandwich}
                className="photo-zoom h-56 w-full object-cover"
                width={1400}
                height={1050}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-black">{t.menu.sandwiches}</h3>
                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase text-[#f6c453]">
                  {t.menu.pizzaDough}
                </span>
              </div>
          <div className="grid grid-cols-1 gap-4">
            {previewItems.sanduiche.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-5 border-b border-white/15 pb-4 last:border-0 last:pb-0"
              >
                <h4 className="text-base font-semibold text-white/90">
                  {item.name[locale]}
                </h4>
                <p className="shrink-0 font-black text-[#f6c453]">{item.price}</p>
              </div>
            ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
