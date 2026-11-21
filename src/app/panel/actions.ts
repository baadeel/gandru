"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { DeletePostState, PostEditorState, PostEditorValues } from "@/components/panel/panel-action-state";
import { imageLibrarySources } from "@/content/images";
import { postHref } from "@/content/posts";
import { site } from "@/content/site";
import { isPanelEnabled } from "@/lib/panel-guard";
import { getPostRepository, savePost, type PostFormInput, type SavePostResult } from "@/modules/blog";

const EDITOR_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "body",
  "category",
  "publishedOn",
  "coverImageSrc",
  "coverImageAlt",
  "seoTitle",
  "seoDescription",
] as const satisfies ReadonlyArray<keyof PostEditorValues>;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** Today in Tenerife as `YYYY-MM-DD`. */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Canary" }).format(new Date());
}

/** Public pages that list or show posts (all prerendered from the repository). */
function revalidateBlog(...slugs: Array<string | undefined>) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  for (const slug of new Set(slugs)) {
    if (slug) {
      revalidatePath(postHref(slug));
    }
  }
}

export async function savePostAction(state: PostEditorState, formData: FormData): Promise<PostEditorState> {
  const attempt = state.attempt + 1;
  if (!isPanelEnabled()) {
    return { status: "rejected", attempt };
  }

  const values = Object.fromEntries(EDITOR_FIELDS.map((key) => [key, text(formData, key)])) as PostEditorValues;
  const input: PostFormInput = { ...values, id: text(formData, "id"), intent: text(formData, "intent") };

  let result: SavePostResult;
  try {
    result = await savePost(input, {
      repository: getPostRepository(),
      imageSources: imageLibrarySources,
      today: today(),
      author: site.engineerName,
      generateId: randomUUID,
    });
  } catch {
    console.error("Post could not be saved");
    return { status: "error", attempt, values };
  }

  if (result.status === "invalid") {
    return { status: "invalid", attempt, fieldErrors: result.fieldErrors, values };
  }
  if (result.status === "not_found") {
    return { status: "not_found", attempt, values };
  }

  revalidateBlog(result.post.slug, result.previousSlug);
  redirect(`/panel/${result.post.id}?guardado=${result.post.status}`);
}

export async function deletePostAction(_state: DeletePostState, formData: FormData): Promise<DeletePostState> {
  if (!isPanelEnabled()) {
    return { status: "rejected" };
  }

  const id = text(formData, "id");
  try {
    const repository = getPostRepository();
    const post = await repository.getById(id);
    if (post) {
      await repository.delete(id);
      revalidateBlog(post.slug);
    }
  } catch {
    console.error("Post could not be deleted");
    return { status: "error" };
  }
  redirect("/panel?eliminado=1");
}
