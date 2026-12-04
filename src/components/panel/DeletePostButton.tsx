"use client";

import { useActionState } from "react";
import type { DeletePostAction, DeletePostState } from "./panel-action-state";

type DeletePostButtonProps = {
  action: DeletePostAction;
  postId: string;
  postTitle: string;
};

const initialState: DeletePostState = { status: "idle" };

/** Delete form for one post; asks for confirmation when JavaScript is available. */
export function DeletePostButton({ action, postId, postTitle }: DeletePostButtonProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`¿Eliminar «${postTitle}»? No se puede deshacer.`)) {
          event.preventDefault();
        }
      }}
      className="flex flex-col items-start gap-1"
    >
      <input type="hidden" name="id" value={postId} />
      <button
        type="submit"
        disabled={isPending}
        className="min-h-11 cursor-pointer rounded-md px-3 font-semibold text-error hover:bg-accent-soft disabled:cursor-not-allowed disabled:text-disabled-ink"
      >
        Eliminar<span className="sr-only"> «{postTitle}»</span>
      </button>
      {state.status !== "idle" && (
        <p role="alert" className="text-meta text-error">
          {state.status === "rejected" ? "Tu sesión ha caducado o no tienes acceso." : "No se ha podido eliminar."}
        </p>
      )}
    </form>
  );
}
