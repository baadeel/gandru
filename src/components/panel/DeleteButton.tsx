"use client";

import { useActionState } from "react";
import type { DeleteAction, DeleteState } from "./panel-action-state";

type DeleteButtonProps = {
  action: DeleteAction;
  /** Sent as the `id` field. */
  id: string;
  /** What is deleted, for the confirmation and screen readers (e.g. the post title). */
  itemLabel: string;
};

const initialState: DeleteState = { status: "idle" };

/** Delete form for one item (post, contact request); asks for confirmation when JavaScript is available. */
export function DeleteButton({ action, id, itemLabel }: DeleteButtonProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`¿Eliminar «${itemLabel}»? No se puede deshacer.`)) {
          event.preventDefault();
        }
      }}
      className="flex flex-col items-start gap-1"
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={isPending}
        className="min-h-11 cursor-pointer rounded-md px-3 font-semibold text-error hover:bg-accent-soft disabled:cursor-not-allowed disabled:text-disabled-ink"
      >
        Eliminar<span className="sr-only"> «{itemLabel}»</span>
      </button>
      {state.status !== "idle" && (
        <p role="alert" className="text-meta text-error">
          {state.status === "rejected" ? "Tu sesión ha caducado o no tienes acceso." : "No se ha podido eliminar."}
        </p>
      )}
    </form>
  );
}
