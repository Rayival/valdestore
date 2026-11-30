import { useLanguage } from "../../context/LanguageContext";
import SectionHeader from "../ui/SectionHeader";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="why" className="section bg-brand-deep text-white">
      <div className="page">
        <SectionHeader dark title={t.whyUs.title} subtitle={t.whyUs.subtitle} />
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
          {t.whyUs.items.map((item) => (
            <div key={item.title} className="border-t border-white/20 pt-5">
              <h3 className="text-[19px] font-semibold leading-snug tracking-tight">{item.title}</h3>
              <p className="mt-2 text-[15px] text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
