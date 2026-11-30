import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { siteConfig } from "../../data/siteConfig";

const SECTION_IDS = ["home", "about", "services", "portfolio", "contact"];

function LangSwitch({ lang, setLang }) {
  return (
    <div role="group" aria-label="Language" className="flex items-center text-[13px] font-medium">
      {["id", "en"].map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-1.5 h-3 w-px bg-line" />}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`min-h-[44px] px-1 uppercase transition-colors ${
              lang === code ? "text-ink" : "text-mute hover:text-ink"
            }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const labels = {
    home: t.nav.home,
    about: t.nav.about,
    services: t.nav.services,
    portfolio: t.nav.portfolio,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-line/70 bg-white/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-white/0"
      }`}
    >
      <nav
        aria-label="Primary"
        className="page flex h-14 items-center justify-between"
      >
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={siteConfig.logoMark} alt="" className="h-6 w-auto" />
          <span className="text-[17px] font-semibold tracking-tight">{siteConfig.brandName}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`text-[14px] transition-colors ${
                  active === id ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {labels[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <LangSwitch lang={lang} setLang={setLang} />
          <a
            href="#contact"
            className="inline-flex min-h-[36px] items-center rounded-full bg-brand px-4 text-[13px] font-medium text-white transition-colors hover:bg-brand-dark"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangSwitch lang={lang} setLang={setLang} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center text-ink"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-white/95 px-5 pb-10 pt-6 backdrop-blur-xl md:hidden"
        >
          <ul>
            {SECTION_IDS.map((id) => (
              <li key={id} className="border-b border-line/70">
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-[28px] font-semibold tracking-tight"
                >
                  {labels[id]}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-8 w-full">
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
