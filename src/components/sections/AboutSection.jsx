import { useLanguage } from "../../context/LanguageContext";
import { techCapabilities } from "../../data/services";

export default function AboutSection() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="section">
      <div className="page">
        <p className="max-w-[26ch] text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:max-w-[30ch]">
          {a.intro}
        </p>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-3 md:gap-8">
          {a.philosophy.map((item) => (
            <div key={item.key} className="border-t border-ink pt-5">
              <h3 className="text-[28px] font-semibold tracking-tight">{item.key}</h3>
              <p className="mt-3 max-w-[28ch] text-mute">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="text-[15px] font-medium text-mute">{a.visionLabel}</h3>
            <p className="mt-3 max-w-[22ch] text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight tracking-tight">
              {a.vision}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h3 className="text-[15px] font-medium text-mute">{a.missionLabel}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {a.missions.map((m) => (
                <li key={m} className="py-4 text-[17px]">{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 rounded-[28px] bg-canvas p-7 sm:p-10 md:mt-32">
          <h3 className="text-[15px] font-medium text-mute">{a.techStackLabel}</h3>
          <dl className="mt-6 divide-y divide-line">
            {Object.entries(techCapabilities).map(([key, items]) => (
              <div key={key} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="font-semibold">{a.techCategories[key]}</dt>
                <dd className="text-mute">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
