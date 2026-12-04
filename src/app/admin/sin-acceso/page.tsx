import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/panel/SignOutButton";
import { buttonClassName } from "@/components/ui/ButtonLink";
import { getPanelViewer, PANEL_LOGIN_PATH } from "@/lib/panel-guard";
import { signOutAction } from "../session-actions";

export const metadata: Metadata = { title: "Sin acceso" };

/** Signed in, but the account is not an admin: no panel data is shown (the database refuses it too). */
export default async function PanelNoAccessPage() {
  const viewer = await getPanelViewer();
  if (viewer.kind === "signed_out") {
    redirect(PANEL_LOGIN_PATH);
  }
  if (viewer.kind === "admin") {
    redirect("/admin");
  }

  return (
    <main id="contenido" className="flex flex-1 items-center justify-center bg-surface-sand px-5 py-12">
      <div className="flex w-full max-w-[460px] flex-col gap-5 rounded-card border border-border bg-surface p-7 sm:p-9">
        <h1 className="text-[length:clamp(1.75rem,3vw,2.25rem)] font-extrabold tracking-[-0.02em]">Sin acceso</h1>
        <p>
          {viewer.email ? (
            <>
              La cuenta <strong>{viewer.email}</strong> no tiene permiso para usar el panel.
            </>
          ) : (
            "Esta cuenta no tiene permiso para usar el panel."
          )}{" "}
          Sal y entra con una cuenta de administración.
        </p>
        <SignOutButton action={signOutAction} className={buttonClassName("primary", "w-full")} />
      </div>
    </main>
  );
}
