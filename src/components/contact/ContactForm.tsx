"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { contactWorkTypes } from "@/content/contact";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { CONTACT_LIMITS, type ContactField } from "@/modules/contact/domain/contact-message";
import { initialContactFormState, type ContactFormAction, type ContactFormState } from "./contact-form-state";

const fieldClass = "flex flex-col gap-1.5";
const labelClass = "text-meta font-bold";
const inputClass =
  "min-h-12 w-full rounded-md border border-border-field bg-surface px-3.5 text-base font-normal text-ink aria-invalid:border-error";
const errorClass = "text-meta text-error";

type ContactFormProps = {
  /** Server action that validates and stores the request. */
  action: ContactFormAction;
};

/** Accessibility attributes linking a control to its error message. */
function describe(state: ContactFormState, field: ContactField) {
  const error = state.fieldErrors?.[field];
  return {
    id: `contacto-${field}`,
    name: field,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `contacto-${field}-error` : undefined,
  } as const;
}

function FieldError({ state, field }: { state: ContactFormState; field: ContactField }) {
  const error = state.fieldErrors?.[field];
  return error ? (
    <p id={`contacto-${field}-error`} className={errorClass}>
      {error}
    </p>
  ) : null;
}

function SentMessage() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div
      role="status"
      className="flex min-w-0 flex-[999_1_560px] flex-col gap-3 self-start rounded-card border-2 border-success bg-surface p-7"
    >
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-success">
        Mensaje enviado
      </h2>
      <p className="leading-[1.6]">
        Gracias por escribir. Te respondo en {site.responseTime} con los siguientes pasos.
      </p>
    </div>
  );
}

/**
 * "Pedir estudio previo" form. Works as a plain HTML post before hydration
 * (progressive enhancement of `useActionState`); with JS it shows a pending
 * state and focuses the first field with an error.
 */
export function ContactForm({ action }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialContactFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return <SentMessage />;
  }

  const values = state.values;

  return (
    <form
      ref={formRef}
      // Remount after each attempt so the fields show the echoed values.
      key={state.attempt}
      action={formAction}
      className="relative grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] content-start gap-[22px]"
    >
      {state.status === "invalid" && (
        <p role="alert" className="col-span-full rounded-md border border-error bg-surface p-4 font-semibold text-error">
          Revisa los campos marcados para poder enviar la consulta.
        </p>
      )}
      {state.status === "error" && (
        <p role="alert" className="col-span-full rounded-md border border-error bg-surface p-4 font-semibold text-error">
          No se ha podido enviar la consulta. Inténtalo de nuevo o llama al {site.phone}.
        </p>
      )}

      <div className={fieldClass}>
        <label htmlFor="contacto-name" className={labelClass}>
          Nombre
        </label>
        <input
          {...describe(state, "name")}
          className={inputClass}
          type="text"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name}
          defaultValue={values?.name}
          required
        />
        <FieldError state={state} field="name" />
      </div>
      <div className={fieldClass}>
        <label htmlFor="contacto-phone" className={labelClass}>
          Teléfono
        </label>
        <input
          {...describe(state, "phone")}
          className={inputClass}
          type="tel"
          autoComplete="tel"
          maxLength={CONTACT_LIMITS.phone}
          defaultValue={values?.phone}
          required
        />
        <FieldError state={state} field="phone" />
      </div>
      <div className={fieldClass}>
        <label htmlFor="contacto-email" className={labelClass}>
          Email
        </label>
        <input
          {...describe(state, "email")}
          className={inputClass}
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          defaultValue={values?.email}
        />
        <FieldError state={state} field="email" />
      </div>
      <div className={fieldClass}>
        <label htmlFor="contacto-municipality" className={labelClass}>
          Municipio de la finca
        </label>
        <input
          {...describe(state, "municipality")}
          className={inputClass}
          type="text"
          maxLength={CONTACT_LIMITS.municipality}
          placeholder="Ej.: La Orotava, Güímar, Granadilla"
          defaultValue={values?.municipality}
        />
        <FieldError state={state} field="municipality" />
      </div>
      <div className={cn(fieldClass, "col-span-full")}>
        <label htmlFor="contacto-workType" className={labelClass}>
          Tipo de trabajo
        </label>
        <select
          {...describe(state, "workType")}
          className={inputClass}
          defaultValue={values?.workType || contactWorkTypes[0].value}
          required
        >
          {contactWorkTypes.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldError state={state} field="workType" />
      </div>
      <div className={cn(fieldClass, "col-span-full")}>
        <label htmlFor="contacto-message" className={labelClass}>
          Qué necesitas
        </label>
        <textarea
          {...describe(state, "message")}
          className={cn(inputClass, "min-h-[150px] py-3")}
          rows={5}
          maxLength={CONTACT_LIMITS.message}
          defaultValue={values?.message}
          required
        />
        <FieldError state={state} field="message" />
      </div>
      <div className={cn(fieldClass, "col-span-full")}>
        <label htmlFor="contacto-attachments" className={labelClass}>
          Fotos o documentos{" "}
          <span className="font-normal text-ink-muted">Opcional: planos, nota simple, fotos de la finca</span>
        </label>
        {/* Disabled until file storage exists: files must not be accepted and then silently dropped. */}
        <input
          id="contacto-attachments"
          type="file"
          multiple
          disabled
          aria-describedby="contacto-attachments-note"
          className="min-h-12 text-meta font-normal disabled:text-disabled-ink"
        />
        <p id="contacto-attachments-note" className="text-meta text-ink-muted">
          [Adjuntos disponibles cuando se conecte el almacenamiento de archivos]
        </p>
      </div>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers; only bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contacto-website">Web</label>
        <input id="contacto-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="col-span-full flex flex-col gap-1.5">
        <div className="flex items-start gap-3 text-meta leading-normal">
          <input
            {...describe(state, "privacyAccepted")}
            type="checkbox"
            defaultChecked={values?.privacyAccepted}
            required
            className="m-0 size-[22px] shrink-0 accent-accent"
          />
          <label htmlFor="contacto-privacyAccepted">
            He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
          </label>
        </div>
        <FieldError state={state} field="privacyAccepted" />
      </div>
      <div className="col-span-full">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-md bg-brand px-6 text-body font-semibold text-on-dark hover:bg-brand-hover active:bg-brand-active disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-ink"
        >
          {isPending ? "Enviando…" : "Pedir estudio previo"}
        </button>
      </div>
    </form>
  );
}
