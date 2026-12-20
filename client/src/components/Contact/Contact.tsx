import {
  FaFacebook,
  FaInstagram,
  FaPhoneAlt,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { LocationMap } from "@/components/LocationMap/LocationMap";
import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import { OpenStatus } from "./OpenStatus";
import { QuickChat } from "./QuickChat";
import { OpeningHoursText } from "@/components/OpeningHours/OpeningHoursProvider";

type ContactProps = {
  locale?: Locale;
};

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/pizzeriafejza/",
    Icon: FaInstagram,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@pizzeriafejza",
    Icon: FaTiktok,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100063568629238",
    Icon: FaFacebook,
  },
];

const directClass =
  "flex items-center gap-4 whitespace-nowrap font-black tracking-tight text-[#3d2c24] transition-colors duration-200 hover:text-[#a3241c]";

export const Contact = ({ locale = defaultLocale }: ContactProps) => {
  const t = getDictionary(locale);

  return (
    <main className="min-h-screen bg-[#fff7ed] text-[#3d2c24]">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-center lg:gap-20 lg:px-8 lg:pb-28 lg:pt-36">
        <div>
          <div className="hero-rise -ml-1">
            <OpenStatus
              openLabel={t.contact.openNow}
              closedLabel={t.contact.closedNow}
            />
          </div>
          <h1 className="hero-rise mt-5 text-5xl font-black leading-none tracking-tight [animation-delay:60ms] sm:text-7xl">
            {t.contact.title}
          </h1>
          <p className="hero-rise mt-5 max-w-md text-lg leading-8 text-[#5f4b3f] [animation-delay:120ms]">
            {t.contact.text}
          </p>

          <div className="hero-rise mt-10 space-y-5 [animation-delay:180ms]">
            <a
              href="tel:+355686417599"
              className={`${directClass} text-[clamp(1.4rem,7vw,2.5rem)]`}
            >
              <FaPhoneAlt aria-hidden="true" className="text-[0.6em] text-[#c0573f]" />
              +355 68 64 17 599
            </a>
            <a
              href="https://wa.me/355686417599"
              target="_blank"
              rel="noopener noreferrer"
              className={`${directClass} text-[clamp(1.4rem,7vw,2.5rem)]`}
            >
              <FaWhatsapp aria-hidden="true" className="text-[0.75em] text-[#c0573f]" />
              WhatsApp
            </a>
          </div>

          <div className="hero-rise mt-12 [animation-delay:240ms]">
            <h2 className="font-bold text-[#5f4b3f]">{t.contact.followUs}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {socials.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 rounded-full bg-[#f8ead3] px-5 font-bold transition hover:bg-[#f5dfc6] active:scale-[0.97]"
                  >
                    <Icon aria-hidden="true" className="text-xl text-[#c0573f]" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <QuickChat locale={locale} />
      </div>

      <div className="bg-[#f8ead3] pt-20">
        <LocationMap locale={locale}>
          <p className="text-lg font-bold">{t.nav.address}</p>
          <p className="mt-1 text-[#5f4b3f]">
            <OpeningHoursText locale={locale} />
          </p>
        </LocationMap>
      </div>
    </main>
  );
};
