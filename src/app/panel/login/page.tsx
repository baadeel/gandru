import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/panel/LoginForm";
import { site } from "@/content/site";
import { getPanelViewer } from "@/lib/panel-guard";
import { signInAction } from "../session-actions";

export const metadata: Metadata = { title: "Entrar" };

export default async function PanelLoginPage() {
  const viewer = await getPanelViewer();
  if (viewer.kind === "admin") {
    redirect("/panel");
  }

  return (
    <main id="contenido" className="flex flex-1 items-center justify-center bg-surface-sand px-5 py-12">
      <div className="flex w-full max-w-[420px] flex-col gap-6 rounded-card border border-border bg-surface p-7 sm:p-9">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-lg font-bold text-accent">{site.name}</span>
          <h1 className="text-[length:clamp(1.75rem,3vw,2.25rem)] font-extrabold tracking-[-0.02em]">Entrar al panel</h1>
        </div>
        <LoginForm action={signInAction} />
      </div>
    </main>
  );
}
