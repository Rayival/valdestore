import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { siteConfig, isConfigured } from "../../data/siteConfig";
import { servicesData } from "../../data/services";
import { buildInquiryMessage, buildWhatsAppUrl, buildMailtoUrl } from "../../utils/whatsappHelper";

const inputBase =
  "mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[16px] text-ink placeholder:text-mute/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-[14px] font-medium">{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] text-[#c4321c]">{error}</p>
      )}
    </div>
  );
}

export default function ContactSection({ preselectedService }) {
  const { lang, t } = useLanguage();
  const f = t.contact.form;

  const [form, setForm] = useState({ name: "", email: "", organization: "", service: "", description: "" });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const [lastPre, setLastPre] = useState(preselectedService);

  // Sinkronkan layanan terpilih dari bagian Services (tanpa effect).
  if (preselectedService !== lastPre) {
    setLastPre(preselectedService);
    if (preselectedService?.id) {
      setForm((p) => ({ ...p, service: preselectedService.id }));
      setErrors((p) => ({ ...p, service: undefined }));
      setPreview(null);
    }
  }

  const serviceLabel = (id) => servicesData.find((s) => s.id === id)?.title[lang] || "";
  const payload = () => ({ ...form, service: serviceLabel(form.service) });

  const validate = () => {
    const next = {};
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.name.trim()) next.name = f.validation.nameRequired;
    if (!form.email.trim()) next.email = f.validation.emailRequired;
    else if (!emailOk.test(form.email.trim())) next.email = f.validation.emailInvalid;
    if (!form.service) next.service = f.validation.serviceRequired;
    if (!form.description.trim()) next.description = f.validation.descRequired;
    else if (form.description.trim().length < 15) next.description = f.validation.descMin;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
    setPreview(null);
  };

  const prepareWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const message = buildInquiryMessage(payload(), lang);
    setPreview({ message, url: buildWhatsAppUrl(message) });
  };

  const sendEmail = () => {
    if (!validate()) return;
    window.location.href = buildMailtoUrl(payload(), lang);
  };

  const direct = buildWhatsAppUrl(
    lang === "id"
      ? "Halo Valdes Store, saya ingin mendiskusikan proyek digital."
      : "Hello Valdes Store, I would like to discuss a digital project."
  );
  const hasWa = isConfigured(siteConfig.contact.whatsappNumber);
  const hasEmail = isConfigured(siteConfig.contact.email);

  const aria = (id) => ({
    "aria-invalid": errors[id] ? "true" : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });
  const border = (id) => (errors[id] ? "border-[#c4321c]" : "border-line");

  return (
    <section id="contact" className="section">
      <div className="page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="h-section">{t.contact.title}</h2>
          <p className="lead mt-5 max-w-md">{t.contact.description}</p>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            <li>
              <a href={direct} target="_blank" rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between py-4">
                <span>
                  <span className="block font-semibold">{t.contact.whatsappLabel}</span>
                  <span className="block text-[14px] text-mute">{t.contact.whatsappNote}</span>
                </span>
                <ChevronRight className="h-5 w-5 text-mute transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
            {hasEmail && (
              <li>
                <a href={`mailto:${siteConfig.contact.email}`}
                  className="group flex min-h-[64px] items-center justify-between py-4">
                  <span>
                    <span className="block font-semibold">{t.contact.emailLabel}</span>
                    <span className="block text-[14px] text-mute">{siteConfig.contact.email}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 text-mute transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
          {!hasWa && (
            <p className="mt-3 text-[13px] text-mute">
              {lang === "id"
                ? "Nomor WhatsApp belum diatur. Isi siteConfig.js agar pesan langsung ke nomor Anda."
                : "WhatsApp number is not set yet. Fill in siteConfig.js so messages reach your number."}
            </p>
          )}
        </div>

        <form onSubmit={prepareWhatsApp} noValidate className="space-y-5 rounded-[28px] bg-canvas p-6 sm:p-10 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label={f.nameLabel} error={errors.name}>
              <input id="name" name="name" autoComplete="name" value={form.name} onChange={onChange}
                placeholder={f.namePlaceholder} className={`${inputBase} ${border("name")}`} {...aria("name")} />
            </Field>
            <Field id="email" label={f.emailLabel} error={errors.email}>
              <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange}
                placeholder={f.emailPlaceholder} className={`${inputBase} ${border("email")}`} {...aria("email")} />
            </Field>
          </div>

          <Field id="organization" label={f.orgLabel}>
            <input id="organization" name="organization" autoComplete="organization" value={form.organization}
              onChange={onChange} placeholder={f.orgPlaceholder} className={`${inputBase} border-line`} />
          </Field>

          <Field id="service" label={f.serviceLabel} error={errors.service}>
            <select id="service" name="service" value={form.service} onChange={onChange}
              className={`${inputBase} ${border("service")}`} {...aria("service")}>
              <option value="">{f.servicePlaceholder}</option>
              {servicesData.map((s) => (
                <option key={s.id} value={s.id}>{s.title[lang]}</option>
              ))}
            </select>
          </Field>

          <Field id="description" label={f.descLabel} error={errors.description}>
            <textarea id="description" name="description" rows={5} value={form.description} onChange={onChange}
              placeholder={f.descPlaceholder} className={`${inputBase} resize-y ${border("description")}`} {...aria("description")} />
          </Field>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-1 pt-2">
            <button type="submit" className="btn-primary">{f.submitWhatsApp}</button>
            <button type="button" onClick={sendEmail} className="btn-link">
              {f.submitEmail}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[13px] text-mute">{f.disclaimer}</p>

          {preview && (
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line" role="region" aria-label={f.previewTitle}>
              <p className="text-[14px] font-semibold">{f.previewTitle}</p>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-mute">{preview.message}</pre>
              <a href={preview.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
                {f.confirmSendWa}
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
