import Link from "next/link";
import { services } from "@/content/services";

const fieldClass = "flex flex-col gap-1.5 text-meta font-bold";
const inputClass =
  "min-h-12 w-full rounded-md border border-border-field bg-surface px-3.5 text-base font-normal text-ink aria-invalid:border-error";

/** Options of "Tipo de trabajo": every service plus an "unsure" choice. */
const workTypes = [...services.map((service) => ({ value: service.slug, label: service.name })), { value: "no-lo-se", label: "No lo sé todavía" }];

/**
 * "Pedir estudio previo" form (markup only).
 * Submission is not wired yet: a server action will be attached later.
 */
export function ContactForm() {
  return (
    <form
      method="post"
      encType="multipart/form-data"
      className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] content-start gap-[22px]"
    >
      <label className={fieldClass}>
        Nombre
        <input className={inputClass} type="text" name="name" autoComplete="name" required />
      </label>
      <label className={fieldClass}>
        Teléfono
        <input className={inputClass} type="tel" name="phone" autoComplete="tel" required />
      </label>
      <label className={fieldClass}>
        Email
        <input className={inputClass} type="email" name="email" autoComplete="email" />
      </label>
      <label className={fieldClass}>
        Municipio de la finca
        <input
          className={inputClass}
          type="text"
          name="municipality"
          placeholder="Ej.: La Orotava, Güímar, Granadilla"
        />
      </label>
      <label className={`${fieldClass} col-span-full`}>
        Tipo de trabajo
        <select className={inputClass} name="workType" defaultValue={workTypes[0].value} required>
          {workTypes.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className={`${fieldClass} col-span-full`}>
        Qué necesitas
        <textarea className={`${inputClass} min-h-[150px] py-3`} name="message" rows={5} required />
      </label>
      <label className={`${fieldClass} col-span-full`}>
        <span>
          Fotos o documentos{" "}
          <span className="font-normal text-ink-muted">Opcional: planos, nota simple, fotos de la finca</span>
        </span>
        <input type="file" name="attachments" multiple className="min-h-12 text-meta font-normal" />
      </label>
      <label className="col-span-full flex items-start gap-3 text-meta leading-normal">
        <input type="checkbox" name="privacyAccepted" required className="m-0 size-[22px] shrink-0 accent-accent" />
        <span>
          He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
        </span>
      </label>
      <div className="col-span-full">
        <button
          type="submit"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-md bg-brand px-6 text-body font-semibold text-on-dark hover:bg-brand-hover active:bg-brand-active disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-ink"
        >
          Pedir estudio previo
        </button>
      </div>
    </form>
  );
}
