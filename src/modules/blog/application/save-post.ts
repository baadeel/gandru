import { estimateReadingMinutes, type Post, type PostLocale } from "../domain/post";
import { SlugInUseError, type PostRepository } from "../domain/post-repository";
import { validatePostForm, type PostFormErrors, type PostFormInput, type PostFormOptions } from "./post-form";

export type SavePostDeps = PostFormOptions & {
  repository: PostRepository;
  /** Author of new posts. */
  author: string;
  generateId: () => string;
};

export type SavePostResult =
  | { status: "saved"; post: Post; previousSlug?: string }
  | { status: "invalid"; fieldErrors: PostFormErrors }
  | { status: "not_found" };

const SLUG_IN_USE_ERROR = "Ya hay otro artículo con esta dirección en este idioma. Elige otra.";

/** Publication time for a date picked in the panel (midday UTC stays on the same day in Canary time). */
function publicationTime(publishedOn: string, existing: Post | null): string {
  if (existing?.publishedAt.startsWith(publishedOn)) {
    return existing.publishedAt;
  }
  return `${publishedOn}T12:00:00.000Z`;
}

type TranslationLink = { kind: "linked"; translationKey: string } | { kind: "none" } | { kind: "invalid"; error: string };

/**
 * Resolves "Traducción de": the chosen post must exist, be written in the other language and not
 * already have another translation in this post's language. A linked post shares its translation key.
 */
function resolveTranslation(all: Post[], postId: string, locale: PostLocale, translationOf: string): TranslationLink {
  if (!translationOf) {
    return { kind: "none" };
  }
  const original = all.find((post) => post.id === translationOf);
  if (!original || original.id === postId || original.locale === locale) {
    return { kind: "invalid", error: "Elige un artículo del otro idioma." };
  }
  const taken = all.some(
    (post) => post.id !== postId && post.locale === locale && post.translationKey === original.translationKey,
  );
  if (taken) {
    return { kind: "invalid", error: "Ese artículo ya tiene una traducción en este idioma." };
  }
  return { kind: "linked", translationKey: original.translationKey };
}

/** Use case: create or update a post from the panel editor. */
export async function savePost(input: PostFormInput, deps: SavePostDeps): Promise<SavePostResult> {
  const id = input.id?.trim();
  const existing = id ? await deps.repository.getById(id) : null;
  if (id && !existing) {
    return { status: "not_found" };
  }

  const validation = validatePostForm(input, deps);
  if (validation.kind === "invalid") {
    return { status: "invalid", fieldErrors: validation.fieldErrors };
  }

  const { publishedOn, ...fields } = validation.value;
  const postId = existing?.id ?? deps.generateId();
  const all = await deps.repository.listAll();
  const fieldErrors: PostFormErrors = {};
  if (all.some((post) => post.locale === fields.locale && post.slug === fields.slug && post.id !== postId)) {
    fieldErrors.slug = SLUG_IN_USE_ERROR;
  }
  const translation = resolveTranslation(all, postId, fields.locale, input.translationOf?.trim() ?? "");
  if (translation.kind === "invalid") {
    fieldErrors.translationOf = translation.error;
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "invalid", fieldErrors };
  }

  const post: Post = {
    ...fields,
    id: postId,
    // Without a link the post keeps a key of its own (its id), so no other post shares it by accident.
    translationKey: translation.kind === "linked" ? translation.translationKey : postId,
    author: existing?.author ?? deps.author,
    publishedAt: publicationTime(publishedOn, existing),
    readingMinutes: estimateReadingMinutes(fields.body),
  };
  try {
    await deps.repository.save(post);
  } catch (error) {
    // Another save took the slug after the check above (storage enforces it per locale).
    if (error instanceof SlugInUseError) {
      return { status: "invalid", fieldErrors: { slug: SLUG_IN_USE_ERROR } };
    }
    throw error;
  }
  return { status: "saved", post, ...(existing && { previousSlug: existing.slug }) };
}
