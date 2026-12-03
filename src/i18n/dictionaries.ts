import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/es";

export type { Dictionary };

/**
 * One lazily imported module per language, loaded only on the server (Server Components and
 * Server Actions). Client Components never import this: they receive the strings they need as props.
 */
const loaders: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("./dictionaries/es").then((module) => module.es),
  en: () => import("./dictionaries/en").then((module) => module.en),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
