import { estimateReadingMinutes, type Post } from "../domain/post";
import type { PostRepository } from "../domain/post-repository";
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

/** Publication time for a date picked in the panel (midday UTC stays on the same day in Canary time). */
function publicationTime(publishedOn: string, existing: Post | null): string {
  if (existing?.publishedAt.startsWith(publishedOn)) {
    return existing.publishedAt;
  }
  return `${publishedOn}T12:00:00.000Z`;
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
  if (all.some((post) => post.slug === fields.slug && post.id !== postId)) {
    return { status: "invalid", fieldErrors: { slug: "Ya hay otro artículo con esta dirección. Elige otra." } };
  }

  const post: Post = {
    ...fields,
    id: postId,
    author: existing?.author ?? deps.author,
    publishedAt: publicationTime(publishedOn, existing),
    readingMinutes: estimateReadingMinutes(fields.body),
  };
  await deps.repository.save(post);
  return { status: "saved", post, ...(existing && { previousSlug: existing.slug }) };
}
