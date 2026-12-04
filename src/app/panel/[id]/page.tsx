import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PanelShell } from "@/components/panel/PanelShell";
import { PostEditor } from "@/components/panel/PostEditor";
import { editorValuesFromPost, statusLabels, translationOptions } from "@/components/panel/post-editor-defaults";
import { postHref } from "@/content/blog";
import { imageLibrary } from "@/content/images";
import { requirePanelAdmin } from "@/lib/panel-guard";
import { getPanelPostRepository } from "@/modules/blog";
import { savePostAction } from "../actions";

export const metadata: Metadata = { title: "Editar artículo" };

const savedMessages: Record<string, string> = {
  draft: "Borrador guardado",
  published: "Publicado",
};

export default async function EditPostPage({ params, searchParams }: PageProps<"/panel/[id]">) {
  const { supabase, email } = await requirePanelAdmin();
  const [{ id }, { guardado }] = await Promise.all([params, searchParams]);
  const repository = getPanelPostRepository(supabase);
  const [post, allPosts] = await Promise.all([repository.getById(id), repository.listAll()]);
  if (!post) {
    notFound();
  }

  return (
    <PanelShell email={email}>
      <h1 className="sr-only">Editar «{post.title}»</h1>
      <PostEditor
        // Remount after each save so the form shows the stored values.
        key={`${post.id}-${post.slug}-${guardado ?? ""}`}
        action={savePostAction}
        postId={post.id}
        defaults={editorValuesFromPost(post, allPosts)}
        images={imageLibrary}
        translationOptions={translationOptions(allPosts, post.id)}
        trailLabel={post.title}
        initialStatus={typeof guardado === "string" ? (savedMessages[guardado] ?? "") : ""}
        currentStatus={statusLabels[post.status]}
        publicHref={post.status === "published" ? postHref(post) : undefined}
      />
    </PanelShell>
  );
}
