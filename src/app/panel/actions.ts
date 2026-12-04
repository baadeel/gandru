"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import type { DeletePostState, PostEditorState, PostEditorValues } from "@/components/panel/panel-action-state";
import { imageLibrarySources } from "@/content/images";
import { site } from "@/content/site";
import { getPanelAdmin } from "@/lib/panel-guard";
import { getPanelPostRepository, POSTS_CACHE_TAG, savePost, type PostFormInput, type SavePostResult } from "@/modules/blog";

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
  "locale",
  "translationOf",
] as const satisfies ReadonlyArray<keyof PostEditorValues>;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** Today in Tenerife as `YYYY-MM-DD`. */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Canary" }).format(new Date());
}

/**
 * Every public post read is cached under {@link POSTS_CACHE_TAG} (home and blog lists, the post, its
 * translations' `hreflang` alternates, the sitemap): expire it so the next visit shows the change.
 * The sitemap route is also revalidated by path, as it is a route handler of its own.
 */
function revalidateBlog() {
  updateTag(POSTS_CACHE_TAG);
  revalidatePath("/sitemap.xml");
}

export async function savePostAction(state: PostEditorState, formData: FormData): Promise<PostEditorState> {
  const attempt = state.attempt + 1;
  const admin = await getPanelAdmin();
  if (!admin) {
    return { status: "rejected", attempt };
  }

  const values = Object.fromEntries(EDITOR_FIELDS.map((key) => [key, text(formData, key)])) as PostEditorValues;
  const input: PostFormInput = { ...values, id: text(formData, "id"), intent: text(formData, "intent") };

  let result: SavePostResult;
  try {
    result = await savePost(input, {
      repository: getPanelPostRepository(admin.supabase),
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

  revalidateBlog();
  redirect(`/panel/${result.post.id}?guardado=${result.post.status}`);
}

export async function deletePostAction(_state: DeletePostState, formData: FormData): Promise<DeletePostState> {
  const admin = await getPanelAdmin();
  if (!admin) {
    return { status: "rejected" };
  }

  const id = text(formData, "id");
  try {
    const repository = getPanelPostRepository(admin.supabase);
    const post = await repository.getById(id);
    if (post) {
      await repository.delete(id);
      revalidateBlog();
    }
  } catch {
    console.error("Post could not be deleted");
    return { status: "error" };
  }
  redirect("/panel?eliminado=1");
}
