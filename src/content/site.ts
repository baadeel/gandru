/**
 * Site-wide business details, shared by every language. Bracketed values are placeholders
 * from the Maqueta B mockup and must be replaced with the client's real data; they stay
 * single-sourced here (translated copy lives in `src/i18n/dictionaries`).
 */
export const site = {
  name: "Proyectos Rústicos",
  /** Public origin (no trailing slash): `NEXT_PUBLIC_SITE_URL` or the production domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://proyectosrusticos.com").replace(/\/+$/, ""),
  engineerName: "Alejandro Rodríguez Afonso",
  licenseNumber: "1150",
  /** Official name of the professional association; kept in Spanish in every language (proper noun). */
  professionalBody: "Colegio Oficial de Ingenieros Técnicos Agrícolas de Santa Cruz de Tenerife",
  /** Default phone, shown until one is saved in the panel (Ajustes). Read it through `getSitePhone()`. */
  phone: "+34 727 75 28 41",
  email: "alejandro@proyectosrusticos.es",
  /** Opening hours, per language. */
  hours: { es: "Lunes a viernes, 9:00 – 18:00", en: "Monday to Friday, 9:00 – 18:00" },
  /** Reply promise, per language ("Te respondemos en …" / "We reply within …"). */
  responseTime: { es: "menos de 24 horas", en: "24 hours" },
  /**
   * Search engines may index the site only when `SITE_INDEXING=true` (set it on launch day). Until then
   * robots.txt disallows everything and every page carries `noindex`, so placeholder copy never reaches Google.
   */
  indexing: process.env.SITE_INDEXING === "true",
  features: {
    /** Home "Del blog" section. Off while the blog only holds sample posts; turn on when real articles exist. */
    homeLatestPosts: false,
  },
} as const;

/** Digits (and a leading +) of a phone number, for `tel:` and WhatsApp links. */
function phoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

/**
 * Links for the site phone. Pass the resolved number (`getSitePhone()` from `@/modules/settings`:
 * the one saved in the panel, or `site.phone` by default).
 */
export function phoneHref(phone: string): string {
  return `tel:${phoneDigits(phone)}`;
}

export function whatsappHref(phone: string): string {
  return `https://wa.me/${phoneDigits(phone).replace("+", "")}`;
}
