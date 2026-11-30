import { useLanguage } from "../../context/LanguageContext";
import SectionHeader from "../ui/SectionHeader";

export default function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="process" className="section bg-canvas">
      <div className="page">
        <SectionHeader title={t.process.title} subtitle={t.process.subtitle} />
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
          {t.process.steps.map((step) => (
            <li key={step.number} className="border-t border-ink pt-5">
              <span className="text-[15px] font-medium text-brand">{step.number}</span>
              <h3 className="mt-3 text-[24px] font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-[30ch] text-mute">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
