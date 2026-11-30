import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const TINT = { website: "#e8f0fc", application: "#eceef3", uiux: "#fdf0e4" };

function Art({ category }) {
  if (category === "application") {
    const cells = [0, 1, 2, 3, 4, 5];
    return (
      <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
        {cells.map((c) => {
          const x = 70 + (c % 3) * 88;
          const y = 52 + Math.floor(c / 3) * 88;
          return (
            <rect key={c} x={x} y={y} width="76" height="76" rx="18"
              fill={c === 4 ? "#f27b13" : c === 1 ? "#0a5cd1" : "#ffffff"} />
          );
        })}
      </svg>
    );
  }
  if (category === "uiux") {
    return (
      <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
        <circle cx="165" cy="125" r="68" fill="#ffffff" />
        <circle cx="235" cy="125" r="68" fill="#f27b13" fillOpacity="0.85" />
        <text x="165" y="141" textAnchor="middle" fontSize="44" fontWeight="600" fill="#0a1a3a">Aa</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
      <rect x="50" y="42" width="300" height="190" rx="16" fill="#ffffff" />
      <rect x="50" y="42" width="300" height="30" rx="16" fill="#ffffff" />
      <line x1="50" y1="72" x2="350" y2="72" stroke="#d2d2d7" />
      <rect x="76" y="94" width="150" height="14" rx="7" fill="#0a1a3a" />
      <rect x="76" y="118" width="210" height="9" rx="4.5" fill="#d2d2d7" />
      <rect x="76" y="136" width="170" height="9" rx="4.5" fill="#d2d2d7" />
      <rect x="76" y="166" width="72" height="26" rx="13" fill="#0a5cd1" />
    </svg>
  );
}

export default function ProjectCard({ project }) {
  const { lang, t } = useLanguage();
  const label = t.portfolio.filters[project.category] || project.category;

  return (
    <article className="flex flex-col overflow-hidden rounded-[28px] bg-canvas">
      <div className="aspect-[8/5] overflow-hidden" style={{ backgroundColor: TINT[project.category] }}>
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <Art category={project.category} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex items-center justify-between gap-3 text-[13px] text-mute">
          <span>{label}</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
            {project.status[lang]}
          </span>
        </div>

        <h3 className="mt-3 text-[22px] font-semibold leading-snug tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 text-[15px] text-mute">{project.description[lang]}</p>

        <div className="mt-6 flex items-end justify-between gap-4">
          <p className="text-[13px] text-mute">{project.technologies.join(", ")}</p>
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.portfolio.viewProject}: ${project.title}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
