"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { CONTACT_LIMITS, type ContactField } from "@/modules/contact/domain/contact-message";
import {
  initialContactFormState,
  type ContactFormAction,
  type ContactFormCopy,
  type ContactFormState,
} from "./contact-form-state";

const fieldClass = "flex flex-col gap-1.5";
const labelClass = "text-meta font-bold";
const inputClass =
  "min-h-12 w-full rounded-md border border-border-field bg-surface px-3.5 text-base font-normal text-ink aria-invalid:border-error";
const errorClass = "text-meta text-error";

/** Visible required marker; the `required` attribute carries the meaning for assistive tech. */
function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-1 text-accent">
      *
    </span>
  );
}

function OptionalMark({ label }: { label: string }) {
  return <span className="ml-1.5 font-normal text-ink-muted">{label}</span>;
}

type ContactFormProps = {
  /** Server action that validates and stores the request (bound to the page's locale). */
  action: ContactFormAction;
  copy: ContactFormCopy;
  /** "Tipo de trabajo" options in the visitor's language. */
  workTypes: Array<{ value: string; label: string }>;
  privacyHref: string;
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

function SentMessage({ copy }: { copy: ContactFormCopy }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div
      role="status"
      className="flex min-w-0 flex-[999_1_560px] flex-col gap-3 self-start rounded-card border-2 border-success bg-surface p-7"
    >
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-success">
        {copy.sentHeading}
      </h2>
      <p className="leading-[1.6]">{copy.sentText}</p>
    </div>
  );
}

/**
 * "Pedir estudio previo" form. Works as a plain HTML post before hydration
 * (progressive enhancement of `useActionState`); with JS it shows a pending
 * state and focuses the first field with an error.
 */
export function ContactForm({ action, copy, workTypes, privacyHref }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialContactFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return <SentMessage copy={copy} />;
  }

  const values = state.values;

  return (
    <form
      ref={formRef}
      // Remount after each attempt so the fields show the echoed values.
      key={state.attempt}
      action={formAction}
      className="relative grid min-w-0 flex-[999_1_560px] grid-cols-1 content-start gap-[22px] sm:grid-cols-2"
    >
      <p className="col-span-full text-meta text-ink-muted">
        <span className="text-accent">*</span> {copy.requiredLegend}
      </p>
      {state.status === "invalid" && (
        <p role="alert" className="col-span-full rounded-md border border-error bg-surface p-4 font-semibold text-error">
          {copy.invalidSummary}
        </p>
      )}
      {state.status === "error" && (
        <p role="alert" className="col-span-full rounded-md border border-error bg-surface p-4 font-semibold text-error">
          {copy.errorSummary}
        </p>
      )}

      <div className={fieldClass}>
        <label htmlFor="contacto-name" className={labelClass}>
          {copy.name}
          <RequiredMark />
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
          {copy.phone}
          <RequiredMark />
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
          {copy.email}
          <OptionalMark label={copy.optional} />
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
          {copy.municipality}
          <OptionalMark label={copy.optional} />
        </label>
        <input
          {...describe(state, "municipality")}
          className={inputClass}
          type="text"
          maxLength={CONTACT_LIMITS.municipality}
          placeholder={copy.municipalityPlaceholder}
          defaultValue={values?.municipality}
        />
        <FieldError state={state} field="municipality" />
      </div>
      <div className={cn(fieldClass, "col-span-full")}>
        <label htmlFor="contacto-workType" className={labelClass}>
          {copy.workType}
          <RequiredMark />
        </label>
        <select
          {...describe(state, "workType")}
          className={inputClass}
          defaultValue={values?.workType || workTypes[0]?.value}
          required
        >
          {workTypes.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldError state={state} field="workType" />
      </div>
      <div className={cn(fieldClass, "col-span-full")}>
        <label htmlFor="contacto-message" className={labelClass}>
          {copy.message}
          <RequiredMark />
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
      {/* Honeypot: off-screen and skipped by keyboard and screen readers; only bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contacto-website">{copy.honeypot}</label>
        <input id="contacto-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="col-span-full flex flex-col gap-1.5">
        <div className="flex min-h-11 items-center gap-3 text-meta leading-normal">
          <input
            {...describe(state, "privacyAccepted")}
            type="checkbox"
            defaultChecked={values?.privacyAccepted}
            required
            className="m-0 size-6 shrink-0 cursor-pointer accent-accent"
          />
          {/* Vertical padding makes the whole label row a 44px tap target for the checkbox. */}
          <label htmlFor="contacto-privacyAccepted" className="cursor-pointer py-2.5">
            {copy.privacyBefore} <Link href={privacyHref}>{copy.privacyLink}</Link>
            <RequiredMark />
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
          {isPending ? copy.sending : copy.submit}
        </button>
      </div>
    </form>
  );
}
