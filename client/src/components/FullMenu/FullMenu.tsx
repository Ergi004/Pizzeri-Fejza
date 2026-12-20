"use client";

import Image from "next/image";
import { useState } from "react";
import { FaPhoneAlt, FaSearch, FaTimes } from "react-icons/fa";
import { Size, SizedPizza, SizeSelector } from "@/components/Menu/PizzaSize";
import { Reveal } from "@/components/Reveal/Reveal";
import { menuItems, pizzaDiameters } from "@/lib/Data/Data";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import { OrderPanel } from "./OrderPanel";
import { QuantityControl } from "./QuantityControl";
import { pizzaKey, useOrder } from "./useOrder";

type FullMenuProps = {
  locale?: Locale;
};

// "kerpudha" has to find "Kërpudha".
const simplify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export const FullMenu = ({ locale = defaultLocale }: FullMenuProps) => {
  const t = getDictionary(locale);
  const [size, setSize] = useState<Size>("medium");
  const [query, setQuery] = useState("");
  const order = useOrder();

  const matches = (item: { name: Record<Locale, string> }) =>
    simplify(item.name[locale]).includes(simplify(query));
  const pizzas = menuItems.pizza.filter(matches);
  const sandwiches = menuItems.sanduiche.filter(matches);
  const sizeLabels = {
    small: t.menu.small,
    medium: t.menu.medium,
    family: t.menu.family,
  };

  return (
    <main
      className={`relative min-h-screen bg-[#fff7ed] text-[#211713] ${
        order.count > 0 ? "pb-28" : ""
      }`}
    >
      <section className="relative isolate px-4 pb-40 pt-32 text-white sm:px-6 sm:pb-52 sm:pt-40 lg:px-8">
        <div className="photo-fade absolute inset-0 -z-10 overflow-hidden bg-[#211713]">
          <Image
            className="h-full w-full object-cover opacity-50"
            src="/images/pizza-fejza-bathore.webp"
            alt={t.images.menuHero}
            width={1920}
            height={1536}
            priority
            sizes="100vw"
          />
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <h1 className="hero-rise text-5xl font-black leading-none tracking-tight sm:text-7xl">
            {t.menu.fullTitle}
          </h1>
          <p className="hero-rise mx-auto mt-5 max-w-xl text-lg leading-8 text-white/90 [animation-delay:60ms]">
            {t.menu.fullText}
          </p>

          <div className="hero-rise mx-auto mt-8 max-w-xl [animation-delay:120ms]">
            <div className="relative text-[#211713]">
              <FaSearch
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-[#6f5a4d]"
              />
              <input
                type="text"
                inputMode="search"
                enterKeyHint="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label={t.menu.search}
                placeholder={t.menu.search}
                maxLength={40}
                className="h-14 w-full rounded-full bg-[#fff7ed] pl-14 pr-14 text-base font-semibold outline-none ring-[#f6c453] placeholder:font-medium placeholder:text-[#6f5a4d] focus:ring-4"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t.menu.clearSearch}
                  className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full text-[#5f4b3f] transition hover:bg-[#211713]/10"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {t.menu.quickSearches.map((word) => {
                const isActive = simplify(query) === simplify(word);

                return (
                  <button
                    key={word}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setQuery(isActive ? "" : word)}
                    className={`min-h-11 rounded-full px-4 text-sm font-bold transition active:scale-95 ${
                      isActive
                        ? "bg-[#f6c453] text-[#211713]"
                        : "bg-[#211713]/80 text-white hover:bg-[#211713]"
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <p role="status" className="sr-only">
        {query && t.menu.results(pizzas.length + sandwiches.length)}
      </p>

      {pizzas.length + sandwiches.length === 0 && (
        <div className="px-4 pb-28 text-center">
          <p className="text-2xl font-black">{t.menu.noResults}</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 min-h-12 rounded-full bg-[#211713] px-7 font-bold text-white transition hover:bg-[#3a2a24] active:scale-[0.97]"
          >
            {t.menu.showAll}
          </button>
        </div>
      )}

      {pizzas.length > 0 && (
        <section className="mx-auto flex max-w-7xl flex-col px-4 pb-20 sm:px-6 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:pb-28">
          {/* On phones the size selector sticks on its own, above the list. */}
          <div className="contents lg:sticky lg:top-28 lg:block lg:self-start">
            <div className="mx-auto w-full max-w-[15rem] lg:max-w-none">
              <SizedPizza size={size} />
            </div>
            <div className="menu-size-bar sticky z-30 -mx-4 bg-[#fff7ed] px-4 py-3 sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:mt-6 lg:px-0">
              <SizeSelector
                size={size}
                onChange={setSize}
                labels={sizeLabels}
                legend={t.menu.threeSizes}
              />
            </div>
          </div>

          <div className="mt-6 lg:mt-0">
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              {t.menu.pizzas}
            </h2>
            <ul className="mt-4 grid gap-x-12 xl:grid-cols-2">
              {pizzas.map((item) => {
                const key = pizzaKey(item.name.en, size);
                const label = `${item.name[locale]}, ${sizeLabels[size]} (${pizzaDiameters[size]} cm)`;

                return (
                  <li
                    key={item.name.en}
                    className="flex min-h-[5.25rem] items-center gap-4 border-b border-[#ead7b7] py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold leading-snug">
                        {item.name[locale]}
                      </h3>
                      <p
                        key={size}
                        className="price-in mt-0.5 font-black tabular-nums text-[#b91c1c]"
                      >
                        {item.sizes[size]}
                      </p>
                    </div>
                    <QuantityControl
                      quantity={order.quantityOf(key)}
                      onChange={(amount) => order.change(key, amount)}
                      addLabel={t.menu.order.add(label)}
                      removeLabel={t.menu.order.remove(label)}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {sandwiches.length > 0 && (
        <section className="bg-[#211713] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-24">
            <Reveal
              variant="wipe"
              className="group overflow-hidden rounded-br-[4rem] rounded-tl-[4rem] lg:sticky lg:top-28 lg:self-start"
            >
              <Image
                src="/images/sanduic-brume-pice-fejza.webp"
                alt={t.images.sandwich}
                className="photo-zoom aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                width={1400}
                height={1050}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>

            <div>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                {t.menu.sandwiches}
              </h2>
              <ul className="mt-4">
                {sandwiches.map((item) => (
                  <li
                    key={item.name.en}
                    className="flex min-h-[5.25rem] items-center gap-4 border-b border-white/15 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold leading-snug">
                        {item.name[locale]}
                      </h3>
                      <p className="mt-0.5 font-black tabular-nums text-[#f6c453]">
                        {item.price}
                      </p>
                    </div>
                    <QuantityControl
                      quantity={order.quantityOf(item.name.en)}
                      onChange={(amount) => order.change(item.name.en, amount)}
                      addLabel={t.menu.order.add(item.name[locale])}
                      removeLabel={t.menu.order.remove(item.name[locale])}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="px-4 py-16 text-center sm:px-6">
        <p className="text-xl font-bold text-[#5f4b3f]">{t.menu.orderNow}</p>
        <a
          href="tel:+355686417599"
          className="mt-3 inline-flex items-center gap-3 whitespace-nowrap text-[clamp(1.5rem,7.5vw,1.875rem)] font-black tracking-tight text-[#b91c1c] transition hover:text-[#991b1b] sm:text-5xl"
        >
          <FaPhoneAlt aria-hidden="true" className="text-[0.65em]" />
          +355 68 64 17 599
        </a>
      </section>

      <OrderPanel order={order} locale={locale} />
    </main>
  );
};
