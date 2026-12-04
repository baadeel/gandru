/**
 * Site-wide business details, shared by every language. Bracketed values are placeholders
 * from the Maqueta B mockup and must be replaced with the client's real data; they stay
 * single-sourced here (translated copy lives in `src/i18n/dictionaries`).
 */
export const site = {
  name: "Proyectos Rústicos",
  /** Public origin (no trailing slash): `NEXT_PUBLIC_SITE_URL` or the production domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://proyectosrusticos.com").replace(/\/+$/, ""),
  engineerName: "[Nombre]",
  licenseNumber: "1150",
  /** Official name of the professional association; kept in Spanish in every language (proper noun). */
  professionalBody: "Colegio Oficial de Ingenieros Técnicos Agrícolas de Santa Cruz de Tenerife",
  phone: "[Teléfono]",
  email: "[Email]",
  hours: "[Horario de atención]",
  /** Reply promise, per language ("Te respondo en …" / "I reply within …"). */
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

/** Digits (and a leading +) of the phone number, for `tel:` and WhatsApp links. */
function phoneDigits(): string {
  return site.phone.replace(/[^\d+]/g, "");
}

export function phoneHref(): string {
  return `tel:${phoneDigits()}`;
}

export function whatsappHref(): string {
  return `https://wa.me/${phoneDigits().replace("+", "")}`;
}
