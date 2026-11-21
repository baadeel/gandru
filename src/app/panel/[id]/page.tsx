import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PanelShell } from "@/components/panel/PanelShell";
import { PostEditor } from "@/components/panel/PostEditor";
import { editorValuesFromPost, statusLabels } from "@/components/panel/post-editor-defaults";
import { imageLibrary } from "@/content/images";
import { postHref } from "@/content/posts";
import { assertPanelEnabled } from "@/lib/panel-guard";
import { getPostRepository } from "@/modules/blog";
import { savePostAction } from "../actions";

export const metadata: Metadata = { title: "Editar artículo" };

const savedMessages: Record<string, string> = {
  draft: "Borrador guardado",
  published: "Publicado",
};

export default async function EditPostPage({ params, searchParams }: PageProps<"/panel/[id]">) {
  await assertPanelEnabled();
  const [{ id }, { guardado }] = await Promise.all([params, searchParams]);
  const post = await getPostRepository().getById(id);
  if (!post) {
    notFound();
  }

  return (
    <PanelShell>
      <h1 className="sr-only">Editar «{post.title}»</h1>
      <PostEditor
        // Remount after each save so the form shows the stored values.
        key={`${post.id}-${post.slug}-${guardado ?? ""}`}
        action={savePostAction}
        postId={post.id}
        defaults={editorValuesFromPost(post)}
        images={imageLibrary}
        trailLabel={post.title}
        initialStatus={typeof guardado === "string" ? (savedMessages[guardado] ?? "") : ""}
        currentStatus={statusLabels[post.status]}
        publicHref={post.status === "published" ? postHref(post.slug) : undefined}
      />
    </PanelShell>
  );
}
