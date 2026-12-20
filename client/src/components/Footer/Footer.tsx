"use client"; // Ensure this is at the top of the file
import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTiktok,
  FaClock,
  FaWhatsapp 
} from "react-icons/fa";
import { defaultLocale, getDictionary, Locale, localizedPath } from "@/lib/i18n";
import { OpeningHoursText } from "@/components/OpeningHours/OpeningHoursProvider";

type FooterProps = {
  locale?: Locale;
};

export const Footer = ({ locale = defaultLocale }: FooterProps) => {
  const t = getDictionary(locale);

  const scrollToAbout = (e: React.MouseEvent) => {
    const aboutSection = document.getElementById("AboutUs");
    if (aboutSection) {
      e.preventDefault();
      aboutSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    sessionStorage.setItem("scrollToAbout", "true");
  };

  return (
    <footer className="bg-[#211713] pt-16 pb-8 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="mb-4 text-xl font-black text-[#f6c453]">Pizzeria Fejza</h3>
            <p className="text-white/70">
              {t.footer.aboutText}
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=100063568629238"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 transition hover:text-[#f6c453]"
              >
                <FaFacebook className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/pizzeriafejza/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 transition hover:text-[#f6c453]"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.tiktok.com/@pizzeriafejza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-white/60 transition hover:text-[#f6c453]"
              >
                <FaTiktok className="w-6 h-6" />
              </a>
              <a
                 href="https://wa.me/355686417599"
                aria-label="WhatsApp"
                 target="_blank"
                 rel="noopener noreferrer"
                className="text-white/60 transition hover:text-[#f6c453]"
              >
                <FaWhatsapp className="w-6 h-6" />
              </a>
              
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="mb-4 text-xl font-black text-[#f6c453]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={localizedPath(locale, "/menu")}
                  className="text-white/70 transition hover:text-[#f6c453]"
                >
                  {t.nav.menu}
                </Link>
              </li>
              <li>
                <a
                  href={`${localizedPath(locale) === "/" ? "/" : localizedPath(locale)}/#AboutUs`}
                  onClick={scrollToAbout}
                  className="cursor-pointer text-white/70 transition hover:text-[#f6c453]"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "/contact")}
                  className="text-white/70 transition hover:text-[#f6c453]"
                >
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "/faq")}
                  className="text-white/70 transition hover:text-[#f6c453]"
                >
                  {t.footer.faq}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="mb-4 text-xl font-black text-[#f6c453]">{t.footer.contact}</h3>
            <div className="space-y-3 text-white/70">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="h-5 w-5 text-[#f6c453]" />
                <span>{t.nav.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhoneAlt className="h-5 w-5 text-[#f6c453]" />
                <a
                  href="tel:+355686417599"
                  className="transition hover:text-[#f6c453]"
                >
                  +355 68 64 17 599
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaClock className="h-5 w-5 text-[#f6c453]" />
                <span>
                  <OpeningHoursText locale={locale} />
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="mb-4 text-xl font-black text-[#f6c453]">
              {t.footer.specialties}
            </h3>
            <ul className="space-y-2 text-white/70">
              {t.footer.specialtyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50">
          <p>
            © {new Date().getFullYear()} Pizzeria Fejza. {t.footer.rights}
          </p>
          <p className="mt-2 text-sm">{t.footer.developed}</p>
        </div>
      </div>
    </footer>
  );
};
