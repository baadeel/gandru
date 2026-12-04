import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PanelShell } from "@/components/panel/PanelShell";
import { PanelTopBar } from "@/components/panel/PanelTopBar";
import { PostList } from "@/components/panel/PostList";
import { requirePanelAdmin } from "@/lib/panel-guard";
import { getPanelPostRepository } from "@/modules/blog";
import { deletePostAction } from "./actions";

export const metadata: Metadata = { title: "Artículos" };

export default async function PanelPostsPage({ searchParams }: PageProps<"/panel">) {
  const { supabase, email } = await requirePanelAdmin();
  const [{ eliminado }, posts] = await Promise.all([searchParams, getPanelPostRepository(supabase).listAll()]);

  return (
    <PanelShell active="posts" email={email}>
      <PanelTopBar
        trail="Artículos"
        status={eliminado ? "Artículo eliminado" : undefined}
        actions={<ButtonLink href="/panel/nuevo">Nuevo artículo</ButtonLink>}
      />
      <div className="flex flex-col gap-5 p-5 sm:p-8">
        <h1 className="text-[length:clamp(1.75rem,3vw,2.25rem)] font-extrabold tracking-[-0.02em]">
          Artículos <span className="font-sans text-lead font-normal text-ink-muted">({posts.length})</span>
        </h1>
        <PostList posts={posts} deleteAction={deletePostAction} />
      </div>
    </PanelShell>
  );
}
