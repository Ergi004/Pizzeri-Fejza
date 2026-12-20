"use client";

import { useEffect, useRef, useState } from "react";
import { FaPhoneAlt, FaTimes, FaWhatsapp } from "react-icons/fa";
import { pizzaDiameters } from "@/lib/Data/Data";
import { getDictionary, Locale } from "@/lib/i18n";
import { QuantityControl } from "./QuantityControl";
import type { Order } from "./useOrder";

type OrderPanelProps = {
  order: Order;
  locale: Locale;
};

const phone = "355686417599";

export const OrderPanel = ({ order, locale }: OrderPanelProps) => {
  const t = getDictionary(locale);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { lines, count, total } = order;

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (count === 0) {
      dialogRef.current?.close();
    }
  }, [count]);

  const describe = (line: Order["lines"][number], language: Locale) => {
    const labels = getDictionary(language).menu;

    return line.size
      ? `${line.name[language]}, ${labels[line.size]} (${pizzaDiameters[line.size]} cm)`
      : line.name[language];
  };

  // The pizzeria reads Albanian, the sender has to understand it too.
  const message = [
    t.menu.order.greeting,
    ...lines.map((line) =>
      locale === "al"
        ? `${line.quantity} x ${describe(line, "al")}`
        : `${line.quantity} x ${describe(line, "al")} / ${describe(line, locale)}`
    ),
    `${t.menu.order.total}: ${total} Lekë`,
  ].join("\n");

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
          count > 0 ? "" : "invisible translate-y-full"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            dialogRef.current?.showModal();
            setIsOpen(true);
          }}
          className="mx-auto flex min-h-16 w-full max-w-xl items-center justify-between gap-4 rounded-full bg-[#b91c1c] py-2 pl-7 pr-3 text-left text-white shadow-[0_16px_40px_-8px_rgba(80,12,12,0.6)] transition hover:bg-[#991b1b] active:scale-[0.98]"
        >
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-white/85">
              {t.menu.order.items(count)}
            </span>
            <span key={total} className="price-in block text-xl font-black tabular-nums">
              {total} Lekë
            </span>
          </span>
          <span className="rounded-full bg-white px-5 py-3 text-sm font-black text-[#b91c1c]">
            {t.menu.order.view}
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="order-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="order-sheet m-0 mx-auto mt-auto max-h-[88dvh] w-full max-w-xl overflow-hidden rounded-t-[2rem] bg-[#fff7ed] p-0 text-[#211713] sm:mb-auto sm:rounded-[2rem]"
      >
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-center justify-between gap-4 px-6 pb-2 pt-5">
            <h2 id="order-title" className="text-2xl font-black">
              {t.menu.order.title}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.menu.order.close}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-lg text-[#5f4b3f] transition hover:bg-[#211713]/10"
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>

          <ul className="flex-1 divide-y divide-[#ead7b7] overflow-y-auto overscroll-contain px-6">
            {lines.map((line) => (
              <li key={line.key} className="flex items-center gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-snug">{line.name[locale]}</p>
                  <p className="mt-1 text-sm text-[#5f4b3f]">
                    {line.size &&
                      `${t.menu[line.size]} (${pizzaDiameters[line.size]} cm), `}
                    <span className="font-bold tabular-nums">
                      {line.price * line.quantity} Lekë
                    </span>
                  </p>
                </div>
                <QuantityControl
                  quantity={line.quantity}
                  onChange={(amount) => order.change(line.key, amount)}
                  addLabel={t.menu.order.add(describe(line, locale))}
                  removeLabel={t.menu.order.remove(describe(line, locale))}
                />
              </li>
            ))}
          </ul>

          <div className="border-t border-[#ead7b7] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
            <p className="flex items-baseline justify-between text-lg font-bold">
              {t.menu.order.total}
              <span className="text-2xl font-black tabular-nums text-[#b91c1c]">
                {total} Lekë
              </span>
            </p>
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-6 text-base font-black text-white transition hover:bg-[#991b1b] active:scale-[0.97]"
            >
              <FaWhatsapp aria-hidden="true" className="text-xl" />
              {t.menu.order.whatsapp}
            </a>
            <a
              href={`tel:+${phone}`}
              className="mt-2 flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-base font-bold text-[#211713] transition hover:bg-[#211713]/5"
            >
              <FaPhoneAlt aria-hidden="true" className="text-sm" />
              {t.menu.order.call}
            </a>
            <p className="mt-2 text-center text-sm text-[#5f4b3f]">
              {t.menu.order.note}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
};
