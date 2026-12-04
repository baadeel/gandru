import type { Metadata } from "next";
import { PanelShell } from "@/components/panel/PanelShell";
import { PostEditor } from "@/components/panel/PostEditor";
import { emptyEditorValues, translationOptions } from "@/components/panel/post-editor-defaults";
import { imageLibrary } from "@/content/images";
import { requirePanelAdmin } from "@/lib/panel-guard";
import { getPanelPostRepository } from "@/modules/blog";
import { savePostAction } from "../actions";

export const metadata: Metadata = { title: "Nuevo artículo" };

export default async function NewPostPage() {
  const { supabase, email } = await requirePanelAdmin();
  const allPosts = await getPanelPostRepository(supabase).listAll();

  return (
    <PanelShell active="new" email={email}>
      <h1 className="sr-only">Nuevo artículo</h1>
      <PostEditor
        action={savePostAction}
        defaults={emptyEditorValues(imageLibrary)}
        images={imageLibrary}
        translationOptions={translationOptions(allPosts)}
        trailLabel="Nuevo artículo"
        initialStatus="Sin guardar"
        currentStatus="Sin guardar"
      />
    </PanelShell>
  );
}
