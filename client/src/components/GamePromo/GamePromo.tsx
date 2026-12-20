import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaTrophy } from "react-icons/fa";
import { defaultLocale, getDictionary, Locale, localizedPath } from "@/lib/i18n";

type GamePromoProps = {
  locale?: Locale;
};

export const GamePromo = ({ locale = defaultLocale }: GamePromoProps) => {
  const t = getDictionary(locale);

  return (
    <section className="bg-[#211713] py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f6c453] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#211713]">
            <FaTrophy />
            {t.gamePromo.eyebrow}
          </span>
          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
            {t.gamePromo.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
            {t.gamePromo.text}
          </p>

          <Link
            href={localizedPath(locale, "/game")}
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#b91c1c] px-7 py-4 text-sm font-black uppercase text-white shadow-lg shadow-black/25 transition hover:bg-[#991b1b]"
          >
            {t.gamePromo.cta}
            <FaArrowRight className="text-xs" />
          </Link>

          <div className="mt-7 grid gap-3 text-sm font-black text-white sm:grid-cols-3">
            <span className="rounded-lg border border-[#f6c453]/40 bg-white/10 p-4">
              {t.gamePromo.firstPrize}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 p-4">
              {t.gamePromo.secondPrize}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 p-4">
              {t.gamePromo.thirdPrize}
            </span>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[22rem] rounded-lg border border-white/10 bg-[#fff7ed] p-6 shadow-2xl shadow-black/30">
          <Image
            src="/images/game/ingredient-basil.png"
            alt=""
            width={96}
            height={96}
            className="absolute left-8 top-8 h-14 w-14 object-contain"
          />
          <Image
            src="/images/game/ingredient-tomato.png"
            alt=""
            width={96}
            height={96}
            className="absolute right-10 top-16 h-16 w-16 object-contain"
          />
          <Image
            src="/images/game/ingredient-cheese.png"
            alt=""
            width={96}
            height={96}
            className="absolute left-1/2 top-28 h-16 w-16 -translate-x-1/2 object-contain"
          />
          <Image
            src="/images/game/pizza-box-open.png"
            alt={t.gamePromo.imageAlt}
            width={300}
            height={300}
            className="absolute bottom-6 left-1/2 h-44 w-44 -translate-x-1/2 object-contain"
          />
          <div className="absolute bottom-5 right-5 rounded-full bg-[#b91c1c] px-4 py-2 text-sm font-black text-white">
            +20
          </div>
        </div>
      </div>
    </section>
  );
};
