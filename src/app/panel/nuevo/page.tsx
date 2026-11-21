import type { Metadata } from "next";
import { PanelShell } from "@/components/panel/PanelShell";
import { PostEditor } from "@/components/panel/PostEditor";
import { emptyEditorValues } from "@/components/panel/post-editor-defaults";
import { imageLibrary } from "@/content/images";
import { assertPanelEnabled } from "@/lib/panel-guard";
import { savePostAction } from "../actions";

export const metadata: Metadata = { title: "Nuevo artículo" };

export default async function NewPostPage() {
  await assertPanelEnabled();

  return (
    <PanelShell active="new">
      <h1 className="sr-only">Nuevo artículo</h1>
      <PostEditor
        action={savePostAction}
        defaults={emptyEditorValues(imageLibrary)}
        images={imageLibrary}
        trailLabel="Nuevo artículo"
        initialStatus="Sin guardar"
        currentStatus="Sin guardar"
      />
    </PanelShell>
  );
}
