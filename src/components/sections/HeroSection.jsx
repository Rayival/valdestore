import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function Stage({ stage }) {
  const statusStyle = (i) =>
    i === 0 ? "bg-[#fdf0e4] text-[#a24d05]" : i === 2 ? "bg-canvas text-mute" : "bg-brand-sky text-brand";

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#e6eefb] to-canvas px-4 pb-0 pt-6 sm:rounded-[36px] sm:px-12 sm:pt-12"
    >
      <div className="max-w-[700px] overflow-hidden rounded-t-2xl lg:ml-4 mx-auto lg:mx-0 bg-white shadow-[0_30px_80px_-30px_rgba(10,26,58,0.35)] ring-1 ring-black/5">
        <div className="relative flex h-10 items-center border-b border-line/60 px-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </div>
          <span className="absolute inset-x-0 text-center text-[12px] font-medium text-mute">
            {stage.window}
          </span>
        </div>

        <div className="grid sm:grid-cols-[150px_1fr]">
          <div className="hidden space-y-3 border-r border-line/60 p-4 sm:block">
            <div className="h-2.5 w-16 rounded-full bg-ink/80" />
            <div className="h-2.5 w-20 rounded-full bg-line" />
            <div className="h-2.5 w-14 rounded-full bg-line" />
            <div className="h-2.5 w-[72px] rounded-full bg-line" />
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex items-baseline justify-between">
              <p className="text-[18px] font-semibold tracking-tight text-ink">{stage.heading}</p>
              <span className="flex items-center gap-1.5 text-[12px] text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                Live
              </span>
            </div>
            <ul className="mt-5 divide-y divide-line/60">
              {stage.orders.map((order, i) => (
                <li key={order + i} className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="h-8 w-8 rounded-lg bg-canvas" />
                    <div>
                      <p className="text-[14px] font-medium text-ink">{order}</p>
                      <div className="mt-1 h-1.5 w-24 rounded-full bg-line/70" />
                    </div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${statusStyle(i)}`}>
                    {stage.statuses[i]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-3 hidden w-[190px] translate-y-6 rounded-[28px] bg-ink p-1.5 shadow-[0_30px_60px_-20px_rgba(10,26,58,0.55)] lg:right-12 lg:block">
        <div className="rounded-[22px] bg-white px-4 pb-6 pt-5">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
          <p className="text-[12px] text-mute">{stage.phoneTitle}</p>
          <p className="mt-1 text-[22px] font-semibold tracking-tight">Rp 128.000</p>
          <div className="mt-4 space-y-2">
            <div className="h-2 rounded-full bg-canvas" />
            <div className="h-2 w-4/5 rounded-full bg-canvas" />
          </div>
          <div className="mt-5 rounded-full bg-brand py-2.5 text-center text-[13px] font-medium text-white">
            {stage.phoneCta}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const words = t.hero.headline.split(" ");

  return (
    <section id="home" className="overflow-hidden pt-32 sm:pt-40">
      <div className="page text-center">
        <h1 className="display mx-auto max-w-[16ch] text-[clamp(2.75rem,8.2vw,6.25rem)] text-ink">
          {words.map((word, i) => (
            <motion.span
              key={`${lang}-${i}`}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="lead mx-auto mt-7 max-w-[34rem]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-1"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
        >
          <a href="#contact" className="btn-primary">{t.hero.primaryCta}</a>
          <a href="#services" className="btn-link">
            {t.hero.secondaryCta}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="page mt-16 sm:mt-20"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Stage stage={t.hero.stage} />
      </motion.div>
    </section>
  );
}
