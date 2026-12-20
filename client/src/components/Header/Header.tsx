"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaMapMarkerAlt, FaPhoneAlt, FaTimes } from "react-icons/fa";
import {
  defaultLocale,
  getDictionary,
  isLocale,
  Locale,
  locales,
  localizedPath,
} from "@/lib/i18n";

type HeaderProps = {
  locale?: Locale;
};

const switchLocalePath = (pathname: string, nextLocale: Locale) => {
  const segments = pathname.split("/").filter(Boolean);
  const hasLocale = segments[0] && isLocale(segments[0]);
  const rest = hasLocale ? segments.slice(1) : segments;
  const path = rest.length ? `/${rest.join("/")}` : "/";

  return localizedPath(nextLocale, path);
};

export const Header = ({ locale = defaultLocale }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const t = getDictionary(locale);
  const addressUrl =
    "https://www.google.com/maps/dir/?api=1&destination=41.371666,19.780297";

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;
      const nearTop = currentScrollY < 24;

      setIsVisible(nearTop || scrollingUp);
      lastScrollY.current = Math.max(currentScrollY, 0);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Lets sticky bars on the page make room for the header, see globals.css.
  useEffect(() => {
    document.documentElement.dataset.header = isVisible ? "shown" : "hidden";
  }, [isVisible]);

  const scrollToAbout = (e: React.MouseEvent) => {
    const aboutSection = document.getElementById("AboutUs");
    if (aboutSection) {
      e.preventDefault();
      aboutSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    sessionStorage.setItem("scrollToAbout", "true");
  };

  useEffect(() => {
    if (sessionStorage.getItem("scrollToAbout") !== "true") {
      return;
    }

    const aboutSection = document.getElementById("AboutUs");
    if (!aboutSection) {
      return;
    }

    sessionStorage.removeItem("scrollToAbout");
    window.requestAnimationFrame(() => {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    });
  }, [pathname]);

  const homeHref = localizedPath(locale);
  const menuHref = localizedPath(locale, "/menu");
  const contactHref = localizedPath(locale, "/contact");
  const aboutHref = `${homeHref === "/" ? "/" : homeHref}/#AboutUs`;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#211713] shadow-lg shadow-black/10 transition-transform duration-300 ease-out md:bg-[#211713]/90 md:backdrop-blur-xl ${
        isVisible || isOpen ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href={homeHref}>
            <div className="flex cursor-pointer items-center gap-3">
              <Image
                src="/images/pizzeria-fejza-logo.webp"
                alt="Pizzeria Fejza Logo"
                className="h-14 w-14 rounded-full border-2 border-[#f6c453] object-cover shadow-md"
                width={56}
                height={56}
                sizes="56px"
              />
              <div className="leading-tight">
                <span className="block text-lg font-black uppercase tracking-wide text-white">
                  Pizzeria Fejza
                </span>
                <span className="text-xs font-semibold uppercase text-[#f6c453]">
                  {t.nav.addressShort}
                </span>
              </div>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex">
          <ul className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide lg:gap-8">
            <li>
              <Link
                href={homeHref}
                className="text-white/85 transition hover:text-[#f6c453]"
              >
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link
                href={menuHref}
                className="text-white/85 transition hover:text-[#f6c453]"
              >
                {t.nav.menu}
              </Link>
            </li>
            <li>
              <Link
                href={aboutHref}
                onClick={scrollToAbout}
                className="cursor-pointer text-white/85 transition hover:text-[#f6c453]"
              >
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link
                href={contactHref}
                className="text-white/85 transition hover:text-[#f6c453]"
              >
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <a
          href={addressUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden max-w-[230px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white/85 transition hover:border-[#f6c453]/50 hover:text-[#f6c453] xl:inline-flex"
        >
          <FaMapMarkerAlt className="shrink-0 text-[#f6c453]" />
          <span className="truncate">{t.nav.addressShort}</span>
        </a>

        <div className="hidden items-center rounded-full border border-white/15 bg-white/10 p-1 lg:flex">
          {locales.map((item) => (
            <Link
              key={item}
              href={switchLocalePath(pathname, item)}
              className={`rounded-full px-3 py-2 text-xs font-black uppercase transition ${
                item === locale
                  ? "bg-[#f6c453] text-[#211713]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="hidden lg:block">
          <Link
            href="tel:+355686417599"
            className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-red-950/20 transition hover:bg-[#991b1b]"
          >
            <FaPhoneAlt className="text-xs" />
            {t.nav.order}
          </Link>
        </div>

      </div>
    </header>
      {isOpen && (
        <div
          className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-[60] h-dvh w-[min(22rem,calc(100vw-1.5rem))] transform overflow-y-auto border-l border-white/10 bg-[#211713] shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="min-h-full bg-gradient-to-b from-[#2b1d17] to-[#160f0c] p-5">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <Link
              href={homeHref}
              className="flex items-center gap-3"
              onClick={() => setIsOpen(false)}
            >
              <Image
                src="/images/pizzeria-fejza-logo.webp"
                alt="Pizzeria Fejza Logo"
                className="h-12 w-12 rounded-full border-2 border-[#f6c453] object-cover"
                width={48}
                height={48}
                sizes="48px"
              />
              <span className="text-sm font-black uppercase tracking-wide text-white">
                Pizzeria Fejza
              </span>
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label={t.nav.closeMenu}
            >
              <FaTimes />
            </button>
          </div>

          <nav className="py-6">
            <ul className="space-y-3 text-lg font-semibold">
              <li>
                <Link
                  href={homeHref}
                  className="block rounded-2xl bg-white/5 px-4 py-4 text-white transition hover:bg-white/10 hover:text-[#f6c453]"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={menuHref}
                  className="block rounded-2xl bg-white/5 px-4 py-4 text-white transition hover:bg-white/10 hover:text-[#f6c453]"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.menu}
                </Link>
              </li>
              <li>
                <Link
                  href={aboutHref}
                  className="block rounded-2xl bg-white/5 px-4 py-4 text-white transition hover:bg-white/10 hover:text-[#f6c453]"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={contactHref}
                  className="block rounded-2xl bg-white/5 px-4 py-4 text-white transition hover:bg-white/10 hover:text-[#f6c453]"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <a
                  href={addressUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/80 hover:text-[#f6c453]"
                  onClick={() => setIsOpen(false)}
                >
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-[#f6c453]" />
                  <span>{t.nav.address}</span>
                </a>
              </li>
              <li>
                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-2">
                  {locales.map((item) => (
                    <Link
                      key={item}
                      href={switchLocalePath(pathname, item)}
                      className={`rounded-xl px-3 py-3 text-center text-sm font-black uppercase transition ${
                        item === locale
                          ? "bg-[#f6c453] text-[#211713]"
                          : "text-white/75"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </li>
              <li className="pt-3">
                <Link
                  href="tel:+355686417599"
                  className="block rounded-full bg-[#b91c1c] px-6 py-4 text-center text-base font-black uppercase tracking-wide text-white transition hover:bg-[#991b1b]"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.order}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};
