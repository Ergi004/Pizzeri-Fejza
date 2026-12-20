import Link from "next/link";
import { FaGamepad } from "react-icons/fa";
import { Reveal } from "@/components/Reveal/Reveal";
import { defaultLocale, getDictionary, Locale, localizedPath } from "@/lib/i18n";
import { GameDemo } from "./GameDemo";

type GameHeroBannerProps = {
  locale?: Locale;
};

export const GameHeroBanner = ({
  locale = defaultLocale,
}: GameHeroBannerProps) => {
  const t = getDictionary(locale);
  const prizes = [
    { place: t.game.firstPrize, reward: t.game.prizes.first },
    { place: t.game.secondPrize, reward: t.game.prizes.second },
    { place: t.game.thirdPrize, reward: t.game.prizes.third },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#211713] py-20 text-white lg:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_45%,rgba(185,28,28,0.5),transparent_48%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20 lg:px-8">
        <div>
          <Reveal>
            <h2 className="max-w-2xl text-5xl font-black leading-none tracking-tight [text-wrap:balance] lg:text-7xl">
              {t.gameBanner.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              {t.gameBanner.text}
            </p>
            <Link
              href={localizedPath(locale, "/game")}
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#f6c453] px-8 py-4 text-base font-black uppercase tracking-wide text-[#211713] transition hover:bg-[#ffd878] active:scale-[0.97]"
            >
              <FaGamepad className="text-xl transition-transform duration-200 group-hover:-rotate-12" />
              {t.gameBanner.cta}
            </Link>
          </Reveal>

          <ol className="mt-12 border-t border-white/15">
            {prizes.map((prize, index) => (
              <li key={prize.place}>
                <Reveal
                  delayMs={index * 70}
                  className="flex items-baseline gap-5 border-b border-white/15 py-4"
                >
                  <span className="w-28 shrink-0 font-bold text-[#f6c453]">
                    {prize.place}
                  </span>
                  <span className="text-xl font-black">{prize.reward}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="relative mx-auto w-full max-w-[19rem] lg:max-w-none">
          <div className="rounded-[2.2rem] bg-[#0f0907] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] lg:rotate-3">
            <GameDemo label={t.gameBanner.screenAlt} />
          </div>
          <div className="absolute -right-3 -top-9 flex h-28 w-28 rotate-6 items-center justify-center rounded-full bg-[#b91c1c] p-4 text-center text-xs font-black uppercase leading-4 text-white ring-4 ring-[#f6c453] lg:-right-5">
            {t.gameBanner.badge}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
