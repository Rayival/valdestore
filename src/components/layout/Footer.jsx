import { useLanguage } from "../../context/LanguageContext";
import { siteConfig, isConfigured } from "../../data/siteConfig";
import { servicesData } from "../../data/services";

export default function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();
  const socials = siteConfig.socials.filter((s) => isConfigured(s.url));
  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#contact", label: t.nav.contact },
  ];

  const colTitle = "text-[12px] font-semibold text-ink";
  const link = "text-[12px] text-mute transition-colors hover:text-ink";

  return (
    <footer className="bg-canvas">
      <div className="page py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img src={siteConfig.logoMark} alt="" className="h-5 w-auto" />
              <span className="text-[15px] font-semibold tracking-tight">{siteConfig.brandName}</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-mute">
              {t.footer.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className={colTitle}>{t.footer.navTitle}</h2>
              <ul className="mt-3 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={link}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={colTitle}>{t.footer.servicesTitle}</h2>
              <ul className="mt-3 space-y-2.5">
                {servicesData.map((s) => (
                  <li key={s.id}>
                    <a href="#services" className={link}>{s.title[lang]}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={colTitle}>{t.footer.contactTitle}</h2>
              <ul className="mt-3 space-y-2.5">
                <li><span className="text-[12px] text-mute">Tasikmalaya, Jawa Barat</span></li>
                {isConfigured(siteConfig.contact.email) && (
                  <li><a href={`mailto:${siteConfig.contact.email}`} className={link}>{siteConfig.contact.email}</a></li>
                )}
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-5 text-[12px] text-mute">
          Copyright © {year} {siteConfig.brandName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
