export default function SectionHeader({ title, subtitle, dark = false, className = "" }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <h2 className={`h-section ${dark ? "!text-white" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`lead mt-5 max-w-2xl ${dark ? "!text-white/70" : ""}`}>{subtitle}</p>
      )}
    </header>
  );
}
