"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect, useRef, useState } from "react";
import { getDictionary, Locale, localizedPath } from "@/lib/i18n";
import { OpenStatus } from "./OpenStatus";
import { OpeningHoursText } from "@/components/OpeningHours/OpeningHoursProvider";

type Topic = "order" | "where" | "hours" | "delivery";

const topics: Topic[] = ["order", "where", "hours", "delivery"];
const typingMs = 750;

const actionClass =
  "inline-flex min-h-11 items-center rounded-full bg-[#f6dfc3] px-5 text-sm font-bold text-[#8f1f19] transition hover:bg-[#f2d2ae] active:scale-[0.97]";

const PizzeriaBubble = ({ children }: { children: ReactNode }) => (
  <div className="chat-in max-w-[88%] self-start rounded-3xl rounded-bl-md bg-[#fffaf3] px-5 py-4 leading-7 text-[#3d2c24]">
    {children}
  </div>
);

export const QuickChat = ({ locale }: { locale: Locale }) => {
  const t = getDictionary(locale);
  const [asked, setAsked] = useState<Topic[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const log = logRef.current;

    // Scrolls the conversation only, never the page.
    log?.scrollTo({ top: asked.length ? log.scrollHeight : 0, behavior: "smooth" });
  }, [asked, isTyping]);

  const ask = (topic: Topic) => {
    if (isTyping) {
      return;
    }

    setAsked((current) => [...current, topic]);
    setIsTyping(true);
    timer.current = window.setTimeout(() => setIsTyping(false), typingMs);
  };

  const answers: Record<Topic, ReactNode> = {
    order: (
      <>
        <p>{t.contact.chat.orderAnswer}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="tel:+355686417599" className={actionClass}>
            {t.contact.callNow}
          </a>
          <a
            href="https://wa.me/355686417599"
            target="_blank"
            rel="noopener noreferrer"
            className={actionClass}
          >
            WhatsApp
          </a>
          <Link href={localizedPath(locale, "/menu")} className={actionClass}>
            {t.hero.menu}
          </Link>
        </div>
      </>
    ),
    where: (
      <>
        <p>{t.nav.address}</p>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=41.371666,19.780297"
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-3 ${actionClass}`}
        >
          {t.location.directions}
        </a>
      </>
    ),
    hours: (
      <>
        <p>
          <OpeningHoursText locale={locale} />
        </p>
        <div className="mt-3">
          <OpenStatus
            openLabel={t.contact.openNow}
            closedLabel={t.contact.closedNow}
          />
        </div>
      </>
    ),
    delivery: <p>{t.localSeo.deliveryText}</p>,
  };
  const remaining = topics.filter((topic) => !asked.includes(topic));

  return (
    <section
      aria-label={t.contact.chat.label}
      className="flex h-[36rem] flex-col overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#f8ead3] to-[#f5dfc6]"
    >
      <div className="flex items-center gap-4 px-6 pb-4 pt-6">
        <Image
          src="/images/pizzeria-fejza-logo.webp"
          alt=""
          width={96}
          height={96}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div className="leading-tight">
          <p className="text-lg font-black">Pizzeria Fejza</p>
          <p className="mt-1 text-sm text-[#5f4b3f]">{t.contact.chat.label}</p>
        </div>
      </div>

      <div
        ref={logRef}
        role="log"
        tabIndex={0}
        aria-label={t.contact.chat.label}
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-6 pb-2 pt-6 [mask-image:linear-gradient(to_bottom,transparent,#000_1.75rem)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a3241c]/50"
      >
        <PizzeriaBubble>{t.contact.chat.greeting}</PizzeriaBubble>
        {asked.map((topic, index) => (
          <div key={topic} className="flex flex-col gap-3">
            <p className="chat-in max-w-[88%] self-end rounded-3xl rounded-br-md bg-[#eec6a1] px-5 py-3 font-semibold text-[#3d2c24]">
              {t.contact.chat.questions[topic]}
            </p>
            {isTyping && index === asked.length - 1 ? (
              <div
                aria-hidden="true"
                className="chat-in flex gap-1.5 self-start rounded-3xl rounded-bl-md bg-[#fffaf3] px-5 py-5"
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="chat-dot h-2 w-2 rounded-full bg-[#b08f78]"
                    style={{ animationDelay: `${dot * 140}ms` }}
                  />
                ))}
              </div>
            ) : (
              <PizzeriaBubble>{answers[topic]}</PizzeriaBubble>
            )}
          </div>
        ))}
      </div>

      <div className="flex min-h-[5.5rem] flex-wrap content-center items-center gap-2 px-6 py-5">
        {remaining.map((topic) => (
          <button
            key={topic}
            type="button"
            aria-disabled={isTyping}
            onClick={() => ask(topic)}
            className="min-h-11 rounded-full bg-[#fffaf3] px-5 text-sm font-bold text-[#3d2c24] transition hover:bg-white active:scale-[0.97] aria-disabled:opacity-60"
          >
            {t.contact.chat.questions[topic]}
          </button>
        ))}
        {remaining.length === 0 && !isTyping && (
          <button
            type="button"
            onClick={() => setAsked([])}
            className="min-h-11 rounded-full px-2 text-sm font-bold text-[#8f1f19] underline underline-offset-4"
          >
            {t.contact.chat.restart}
          </button>
        )}
      </div>
    </section>
  );
};
