import type { PostLocale } from "@/modules/blog/domain/post";

/** Panel names of the post languages (the panel is Spanish-only). Client-safe: no server imports. */
export const localeLabels: Record<PostLocale, string> = {
  es: "Español",
  en: "Inglés",
};
