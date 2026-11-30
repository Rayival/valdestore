import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { projectsData } from "../../data/projects";
import SectionHeader from "../ui/SectionHeader";
import ProjectCard from "../ui/ProjectCard";

export default function PortfolioSection() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState("all");

  const categories = ["all", "website", "application", "uiux"];
  const projects =
    selected === "all" ? projectsData : projectsData.filter((p) => p.category === selected);

  return (
    <section id="portfolio" className="section">
      <div className="page">
        <SectionHeader title={t.portfolio.title} subtitle={t.portfolio.subtitle} />

        <div
          role="group"
          aria-label={t.portfolio.title}
          className="mt-12 inline-flex max-w-full flex-wrap gap-1 rounded-full bg-canvas p-1"
        >
          {categories.map((id) => {
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(id)}
                className={`relative min-h-[40px] rounded-full px-4 text-[14px] font-medium transition-colors ${
                  active ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                <span className="relative">{t.portfolio.filters[id]}</span>
              </button>
            );
          })}
        </div>

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-[28px] bg-canvas p-10 text-center text-mute">
            {t.portfolio.emptyState}
          </p>
        )}
      </div>
    </section>
  );
}
