"use client";

import { useActionState, useEffect, useRef } from "react";
import { buttonClassName } from "@/components/ui/ButtonLink";
import { initialLoginFormState, type LoginAction, type LoginFormState } from "./login-form-state";
import { fieldClass, inputClass, labelClass } from "./panel-styles";

const messages: Partial<Record<LoginFormState["status"], string>> = {
  missing: "Escribe tu email y tu contraseña.",
  invalid: "El email o la contraseña no son correctos.",
  rate_limited: "Demasiados intentos. Espera unos minutos y vuelve a probar.",
  error: "No se ha podido iniciar sesión. Inténtalo de nuevo.",
};

/** Email and password sign-in for the panel. Accounts are created in Supabase; there is no sign-up. */
export function LoginForm({ action }: { action: LoginAction }) {
  const [state, formAction, isPending] = useActionState(action, initialLoginFormState);
  const message = messages[state.status];
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.attempt > 0 && message) {
      errorRef.current?.focus();
    }
  }, [state, message]);

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {message && (
        <p
          ref={errorRef}
          id="acceso-error"
          role="alert"
          tabIndex={-1}
          className="rounded-md border border-error bg-surface p-4 font-semibold text-error"
        >
          {message}
        </p>
      )}
      <div className={fieldClass}>
        <label htmlFor="acceso-email" className={labelClass}>
          Email
        </label>
        <input
          // Remount after each attempt so the echoed email shows.
          key={state.attempt}
          id="acceso-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? "acceso-error" : undefined}
          className={inputClass}
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor="acceso-password" className={labelClass}>
          Contraseña
        </label>
        <input
          id="acceso-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? "acceso-error" : undefined}
          className={inputClass}
        />
      </div>
      <button type="submit" disabled={isPending} className={buttonClassName("primary")}>
        {isPending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
