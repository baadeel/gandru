import {
  isPostCategory,
  isPostLocale,
  type PostBlock,
  type PostCategory,
  type PostImage,
  type PostLocale,
  type PostStatus,
} from "../domain/post";
import { parsePostBody } from "../domain/post-body-text";
import { SLUG_MAX_LENGTH, slugify } from "../domain/slug";

/** Raw values posted by the panel editor. */
export type PostFormInput = {
  id?: string;
  title?: string;
  /** "Dirección del artículo"; generated from the title when empty. */
  slug?: string;
  excerpt?: string;
  /** Body in the plain-text syntax of `parsePostBody`. */
  body?: string;
  category?: string;
  /** `YYYY-MM-DD`; today when empty. */
  publishedOn?: string;
  coverImageSrc?: string;
  coverImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Language of the post ("es" or "en"). */
  locale?: string;
  /** Id of a post in the other language that this post translates; empty for none. */
  translationOf?: string;
  /** Which button was pressed: "publish" publishes, anything else saves a draft. */
  intent?: string;
};

export type PostFormField =
  | "title"
  | "slug"
  | "excerpt"
  | "body"
  | "category"
  | "publishedOn"
  | "coverImageSrc"
  | "coverImageAlt"
  | "seoTitle"
  | "seoDescription"
  | "locale"
  | "translationOf";

export type PostFormErrors = Partial<Record<PostFormField, string>>;

export type ValidPostForm = {
  title: string;
  slug: string;
  excerpt: string;
  body: PostBlock[];
  category: PostCategory;
  publishedOn: string;
  coverImage: PostImage;
  seoTitle?: string;
  seoDescription?: string;
  locale: PostLocale;
  status: PostStatus;
};

export type PostFormValidation = { kind: "valid"; value: ValidPostForm } | { kind: "invalid"; fieldErrors: PostFormErrors };

export type PostFormOptions = {
  /** Image paths authors may use (cover and images inside the text). */
  imageSources: readonly string[];
  /** Today as `YYYY-MM-DD`, the default publication date. */
  today: string;
};

export const POST_FORM_LIMITS = {
  title: 120,
  excerpt: 300,
  body: 50_000,
  imageAlt: 200,
  seoTitle: 70,
  seoDescription: 160,
} as const;

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

function isCalendarDate(value: string): boolean {
  if (!DATE_FORMAT.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function tooLong(limit: number): string {
  return `Usa como máximo ${limit} caracteres.`;
}

function bodyError(text: string, blocks: PostBlock[], imageSources: readonly string[]): string | undefined {
  if (blocks.length === 0) {
    return "Escribe el contenido del artículo.";
  }
  if (text.length > POST_FORM_LIMITS.body) {
    return tooLong(POST_FORM_LIMITS.body);
  }
  for (const block of blocks) {
    if (block.type !== "image") {
      continue;
    }
    if (!imageSources.includes(block.image.src)) {
      return `La imagen ${block.image.src} no está en la lista de imágenes disponibles.`;
    }
    if (!block.image.alt) {
      return "Cada imagen del texto necesita una descripción: ![descripción](/images/foto.jpg).";
    }
  }
  return undefined;
}

/** Validates the panel editor form. Pure: slug uniqueness and translation links are checked by `savePost`. */
export function validatePostForm(input: PostFormInput, options: PostFormOptions): PostFormValidation {
  const title = clean(input.title);
  const excerpt = clean(input.excerpt);
  const bodyText = clean(input.body);
  const body = parsePostBody(bodyText);
  const category = clean(input.category);
  const publishedOn = clean(input.publishedOn) || options.today;
  const coverImageSrc = clean(input.coverImageSrc);
  const coverImageAlt = clean(input.coverImageAlt);
  const seoTitle = clean(input.seoTitle);
  const seoDescription = clean(input.seoDescription);
  const locale = clean(input.locale);
  const slug = slugify(clean(input.slug).replace(/^\/?(?:(?:es|en)\/)?blog\//, "") || title);
  const fieldErrors: PostFormErrors = {};

  if (!title) {
    fieldErrors.title = "Escribe el título del artículo.";
  } else if (title.length > POST_FORM_LIMITS.title) {
    fieldErrors.title = tooLong(POST_FORM_LIMITS.title);
  } else if (!slug) {
    fieldErrors.slug = "Escribe una dirección con letras o números.";
  }
  if (slug.length > SLUG_MAX_LENGTH) {
    fieldErrors.slug = tooLong(SLUG_MAX_LENGTH);
  }

  if (!excerpt) {
    fieldErrors.excerpt = "Escribe la entradilla.";
  } else if (excerpt.length > POST_FORM_LIMITS.excerpt) {
    fieldErrors.excerpt = tooLong(POST_FORM_LIMITS.excerpt);
  }

  const bodyProblem = bodyError(bodyText, body, options.imageSources);
  if (bodyProblem) {
    fieldErrors.body = bodyProblem;
  }

  if (!isPostCategory(category)) {
    fieldErrors.category = "Elige un tema de la lista.";
  }

  if (!isCalendarDate(publishedOn)) {
    fieldErrors.publishedOn = "Escribe una fecha válida.";
  }

  if (!options.imageSources.includes(coverImageSrc)) {
    fieldErrors.coverImageSrc = "Elige la imagen principal de la lista.";
  }
  if (!coverImageAlt) {
    fieldErrors.coverImageAlt = "Describe la imagen principal.";
  } else if (coverImageAlt.length > POST_FORM_LIMITS.imageAlt) {
    fieldErrors.coverImageAlt = tooLong(POST_FORM_LIMITS.imageAlt);
  }

  if (seoTitle.length > POST_FORM_LIMITS.seoTitle) {
    fieldErrors.seoTitle = tooLong(POST_FORM_LIMITS.seoTitle);
  }
  if (seoDescription.length > POST_FORM_LIMITS.seoDescription) {
    fieldErrors.seoDescription = tooLong(POST_FORM_LIMITS.seoDescription);
  }

  if (!isPostLocale(locale)) {
    fieldErrors.locale = "Elige el idioma del artículo.";
  }

  if (Object.keys(fieldErrors).length > 0 || !isPostCategory(category) || !isPostLocale(locale)) {
    return { kind: "invalid", fieldErrors };
  }

  return {
    kind: "valid",
    value: {
      title,
      slug,
      excerpt,
      body,
      category,
      publishedOn,
      coverImage: { src: coverImageSrc, alt: coverImageAlt },
      ...(seoTitle && { seoTitle }),
      ...(seoDescription && { seoDescription }),
      locale,
      status: input.intent === "publish" ? "published" : "draft",
    },
  };
}
