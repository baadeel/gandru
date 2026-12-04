"use client";

import { useActionState } from "react";
import { buttonClassName } from "@/components/ui/ButtonLink";
import type { SitePhoneAction, SitePhoneFormState } from "./panel-action-state";
import { boxClass, boxTitleClass, fieldClass, hintClass, inputClass, labelClass } from "./panel-styles";

type SitePhoneFormProps = {
  action: SitePhoneAction;
  /** Stored phone (`""` when none). */
  stored: string;
  /** Number the site shows when none is stored. */
  fallback: string;
  /** Longest accepted value. */
  maxLength: number;
};

const fieldErrors: Record<NonNullable<SitePhoneFormState["error"]>, string> = {
  too_long: "Es demasiado largo.",
  invalid: "Escribe un teléfono válido: de 9 a 15 cifras, con espacios, + ( ) - o puntos si quieres.",
};

function statusMessage(state: SitePhoneFormState, fallback: string): { text: string; isError: boolean } | null {
  switch (state.status) {
    case "saved":
      return state.value
        ? { text: "Teléfono guardado. La web ya muestra el nuevo número.", isError: false }
        : { text: `Teléfono borrado: la web vuelve a mostrar «${fallback}».`, isError: false };
    case "invalid":
      return { text: "Revisa el teléfono para poder guardarlo.", isError: true };
    case "error":
      return { text: "No se ha podido guardar. Inténtalo de nuevo.", isError: true };
    case "rejected":
      return { text: "Tu sesión ha caducado o no tienes acceso: no se ha guardado nada. Vuelve a entrar.", isError: true };
    default:
      return null;
  }
}

/** "Teléfono de contacto" setting: shown in the header, footer, contact page and WhatsApp links. */
export function SitePhoneForm({ action, stored, fallback, maxLength }: SitePhoneFormProps) {
  const [state, formAction, isPending] = useActionState(action, { status: "idle", attempt: 0, value: stored });
  const message = statusMessage(state, fallback);
  const fieldError = state.status === "invalid" && state.error ? fieldErrors[state.error] : undefined;

  return (
    <form action={formAction} className={`${boxClass} max-w-[560px]`} noValidate>
      <h2 className={boxTitleClass}>Teléfono de contacto</h2>
      <div className={fieldClass}>
        <label htmlFor="ajustes-telefono" className={labelClass}>
          Teléfono <span className={hintClass}>Cabecera, pie, contacto y WhatsApp</span>
        </label>
        <input
          // Remount after each attempt so the field shows the echoed or saved value.
          key={state.attempt}
          id="ajustes-telefono"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          maxLength={maxLength}
          defaultValue={state.value}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError ? "ajustes-telefono-ayuda ajustes-telefono-error" : "ajustes-telefono-ayuda"}
          className={inputClass}
        />
        <p id="ajustes-telefono-ayuda" className="text-meta text-ink-muted">
          Incluye el prefijo (+34) para que el enlace de WhatsApp funcione. Déjalo vacío para mostrar «{fallback}».
        </p>
        {fieldError && (
          <p id="ajustes-telefono-error" className="text-meta text-error">
            {fieldError}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isPending} className={buttonClassName("primary")}>
          {isPending ? "Guardando…" : "Guardar"}
        </button>
        <p role="status" className={message?.isError ? "font-semibold text-error" : "font-semibold text-success"}>
          {message?.text}
        </p>
      </div>
    </form>
  );
}
