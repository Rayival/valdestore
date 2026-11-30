import { ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { servicesData } from "../../data/services";
import SectionHeader from "../ui/SectionHeader";

export default function ServicesSection({ onSelectService }) {
  const { lang, t } = useLanguage();

  const handleDiscuss = (id) => {
    onSelectService?.(id);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="section bg-canvas">
      <div className="page">
        <SectionHeader title={t.services.title} subtitle={t.services.subtitle} />

        <div className="mt-16 border-t border-ink md:mt-24">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-14"
            >
              <div className="md:col-span-4">
                <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-tight">
                  {service.title[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => handleDiscuss(service.id)}
                  className="btn-link mt-3 -ml-0.5"
                >
                  {t.services.cta}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="max-w-[34ch] text-[17px] text-mute md:col-span-4">
                {service.description[lang]}
              </p>
              <ul className="space-y-2 md:col-span-4">
                {service.items[lang].map((item) => (
                  <li key={item} className="text-[15px]">{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
