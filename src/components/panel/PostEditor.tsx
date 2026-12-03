"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { buttonClassName } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import { POST_FORM_LIMITS, type PostFormField } from "@/modules/blog/application/post-form";
import { POST_CATEGORIES, POST_LOCALES, type PostImage } from "@/modules/blog/domain/post";
import { PanelTopBar } from "./PanelShell";
import {
  initialPostEditorState,
  type PostEditorAction,
  type PostEditorState,
  type PostEditorValues,
  type TranslationOption,
} from "./panel-action-state";
import { localeLabels } from "./post-editor-labels";

const fieldClass = "flex flex-col gap-1.5";
const labelClass = "text-meta font-bold";
const hintClass = "font-normal text-ink-muted";
const inputClass =
  "min-h-11 w-full rounded-md border border-border-field bg-surface px-3 text-base font-normal text-ink aria-invalid:border-error";
const boxClass = "flex flex-col gap-3.5 rounded-card border border-border bg-surface p-5";
const boxTitleClass = "font-display text-lg font-bold";
const toolClass = "min-h-11 min-w-11 cursor-pointer rounded-md px-3 text-meta font-semibold hover:bg-accent-soft";

/** Formatting buttons: each inserts the plain-text syntax of a body block. */
const tools = [
  { label: "Apartado", snippet: "## " },
  { label: "Subapartado", snippet: "### " },
  { label: "Lista", snippet: "- " },
  { label: "Resumen", snippet: "+ " },
  { label: "Imagen", snippet: "![Descripción de la imagen](/images/bancales-anaga.jpg) Pie de foto" },
  { label: "Aviso", snippet: "! A tener en cuenta: " },
] as const;

const syntaxHelp = [
  ["## Apartado", "título de apartado"],
  ["### Subapartado", "título de subapartado"],
  ["- Punto", "lista (una línea por punto)"],
  ["+ Idea clave", "recuadro «En resumen»"],
  ["![descripción](/images/foto.jpg) pie", "imagen con pie de foto opcional"],
  ["! Título: texto", "aviso destacado"],
] as const;

type PostEditorProps = {
  action: PostEditorAction;
  /** Id of the post being edited; absent when creating one. */
  postId?: string;
  defaults: PostEditorValues;
  /** Images authors can pick (cover and images inside the text). */
  images: PostImage[];
  /** Posts that can be the original of this one ("Traducción de"), grouped by language in the select. */
  translationOptions: TranslationOption[];
  /** Trail shown in the top bar. */
  trailLabel: string;
  /** Status shown until the next submission ("Sin guardar", "Borrador guardado"…). */
  initialStatus: string;
  /** Current status of a saved post, shown in "Publicación". */
  currentStatus: string;
  /** Public address of a published post. */
  publicHref?: string;
};

function errorId(field: PostFormField) {
  return `articulo-${field}-error`;
}

function describe(state: PostEditorState, field: PostFormField) {
  const error = state.fieldErrors?.[field];
  return {
    id: `articulo-${field}`,
    name: field,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId(field) : undefined,
  } as const;
}

function FieldError({ state, field }: { state: PostEditorState; field: PostFormField }) {
  const error = state.fieldErrors?.[field];
  return error ? (
    <p id={errorId(field)} className="text-meta text-error">
      {error}
    </p>
  ) : null;
}

function insertSnippet(textarea: HTMLTextAreaElement, snippet: string) {
  const { selectionStart, selectionEnd, value } = textarea;
  const before = value.slice(0, selectionStart);
  const separator = before === "" || before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
  textarea.setRangeText(separator + snippet, selectionStart, selectionEnd, "end");
  textarea.focus();
}

const stateMessages: Partial<Record<PostEditorState["status"], string>> = {
  invalid: "Revisa los campos marcados para poder guardar.",
  error: "No se ha podido guardar. Inténtalo de nuevo.",
  rejected: "El panel está desactivado: no se ha guardado nada.",
  not_found: "Este artículo ya no existe: puede que se haya eliminado.",
};

/** Create/edit form of the blog panel ("Panel del blog" mockup). */
export function PostEditor({
  action,
  postId,
  defaults,
  images,
  translationOptions,
  trailLabel,
  initialStatus,
  currentStatus,
  publicHref,
}: PostEditorProps) {
  const [state, formAction, isPending] = useActionState(action, initialPostEditorState);
  const formRef = useRef<HTMLFormElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const values = state.values ?? defaults;
  const message = stateMessages[state.status];

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  return (
    <form ref={formRef} key={state.attempt} action={formAction} className="flex flex-col">
      {postId && <input type="hidden" name="id" value={postId} />}
      <PanelTopBar
        trail={
          <>
            <Link href="/panel">Artículos</Link> / {trailLabel}
          </>
        }
        status={isPending ? "Guardando…" : state.status === "idle" ? initialStatus : "Sin guardar"}
        actions={
          <>
            <button type="submit" name="intent" value="draft" disabled={isPending} className={buttonClassName("secondary")}>
              Guardar borrador
            </button>
            {publicHref && (
              <Link href={publicHref} className={buttonClassName("secondary")}>
                Ver en la web
              </Link>
            )}
            <button type="submit" name="intent" value="publish" disabled={isPending} className={buttonClassName("primary")}>
              Publicar
            </button>
          </>
        }
      />

      <div className="flex flex-wrap gap-8 p-5 sm:p-8">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
          {message && (
            <p role="alert" className="rounded-md border border-error bg-surface p-4 font-semibold text-error">
              {message}
            </p>
          )}

          <div className={fieldClass}>
            <label htmlFor="articulo-title" className={labelClass}>
              Título
            </label>
            <input
              {...describe(state, "title")}
              type="text"
              required
              maxLength={POST_FORM_LIMITS.title}
              defaultValue={values.title}
              className={cn(inputClass, "min-h-[58px] font-display text-2xl font-bold")}
            />
            <FieldError state={state} field="title" />
          </div>

          <div className={fieldClass}>
            <label htmlFor="articulo-excerpt" className={labelClass}>
              Entradilla <span className={hintClass}>Aparece en el listado del blog</span>
            </label>
            <textarea
              {...describe(state, "excerpt")}
              rows={2}
              required
              maxLength={POST_FORM_LIMITS.excerpt}
              defaultValue={values.excerpt}
              className={cn(inputClass, "min-h-[76px] py-3")}
            />
            <FieldError state={state} field="excerpt" />
          </div>

          <div className={fieldClass}>
            <label htmlFor="articulo-body" className={labelClass}>
              Contenido
            </label>
            <div className="flex flex-col rounded-lg border border-border-field bg-surface">
              <div role="group" aria-label="Formato" className="flex flex-wrap gap-0.5 border-b border-border p-1">
                {tools.map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    className={toolClass}
                    onClick={() => bodyRef.current && insertSnippet(bodyRef.current, tool.snippet)}
                  >
                    {tool.label}
                  </button>
                ))}
              </div>
              <textarea
                {...describe(state, "body")}
                ref={bodyRef}
                required
                maxLength={POST_FORM_LIMITS.body}
                defaultValue={values.body}
                aria-describedby={cn(state.fieldErrors?.body && errorId("body"), "articulo-body-help")}
                className="min-h-[520px] w-full rounded-b-lg border-0 bg-surface p-[26px] font-sans text-base leading-[1.7] text-ink"
              />
            </div>
            <FieldError state={state} field="body" />
            <details id="articulo-body-help" className="text-meta text-ink-muted">
              <summary className="cursor-pointer font-semibold text-ink">Cómo dar formato al texto</summary>
              <p className="mt-2">Deja una línea en blanco entre párrafos. Al principio de una línea:</p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {syntaxHelp.map(([syntax, meaning]) => (
                  <div key={syntax} className="contents">
                    <dt>
                      <code>{syntax}</code>
                    </dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_290px] flex-col gap-5">
          <section aria-labelledby="caja-publicacion" className={boxClass}>
            <h2 id="caja-publicacion" className={boxTitleClass}>
              Publicación
            </h2>
            <p className="text-meta">
              <span className="font-bold">Estado:</span> {currentStatus}
            </p>
            <div className={fieldClass}>
              <label htmlFor="articulo-publishedOn" className={labelClass}>
                Fecha de publicación
              </label>
              <input {...describe(state, "publishedOn")} type="date" defaultValue={values.publishedOn} className={inputClass} />
              <FieldError state={state} field="publishedOn" />
            </div>
          </section>

          <section aria-labelledby="caja-organizacion" className={boxClass}>
            <h2 id="caja-organizacion" className={boxTitleClass}>
              Organización
            </h2>
            <div className={fieldClass}>
              <label htmlFor="articulo-category" className={labelClass}>
                Tema
              </label>
              <select {...describe(state, "category")} defaultValue={values.category} className={inputClass}>
                {POST_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <FieldError state={state} field="category" />
            </div>
            <div className={fieldClass}>
              <label htmlFor="articulo-locale" className={labelClass}>
                Idioma <span className={hintClass}>Sale solo en el blog de ese idioma</span>
              </label>
              <select {...describe(state, "locale")} defaultValue={values.locale} className={inputClass}>
                {POST_LOCALES.map((locale) => (
                  <option key={locale} value={locale}>
                    {localeLabels[locale]}
                  </option>
                ))}
              </select>
              <FieldError state={state} field="locale" />
            </div>
            <div className={fieldClass}>
              <label htmlFor="articulo-translationOf" className={labelClass}>
                Traducción de <span className={hintClass}>Un artículo del otro idioma con el mismo contenido</span>
              </label>
              <select {...describe(state, "translationOf")} defaultValue={values.translationOf} className={inputClass}>
                <option value="">Ninguno (sin traducción)</option>
                {POST_LOCALES.map((locale) => (
                  <optgroup key={locale} label={localeLabels[locale]}>
                    {translationOptions
                      .filter((option) => option.locale === locale)
                      .map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.title}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
              <FieldError state={state} field="translationOf" />
            </div>
          </section>

          <section aria-labelledby="caja-imagen" className={boxClass}>
            <h2 id="caja-imagen" className={boxTitleClass}>
              Imagen principal
            </h2>
            <div className={fieldClass}>
              <label htmlFor="articulo-coverImageSrc" className={labelClass}>
                Imagen <span className={hintClass}>De las fotos disponibles</span>
              </label>
              <select {...describe(state, "coverImageSrc")} defaultValue={values.coverImageSrc} className={inputClass}>
                {images.map((image) => (
                  <option key={image.src} value={image.src}>
                    {image.alt}
                  </option>
                ))}
              </select>
              <FieldError state={state} field="coverImageSrc" />
            </div>
            <div className={fieldClass}>
              <label htmlFor="articulo-coverImageAlt" className={labelClass}>
                Descripción de la imagen <span className={hintClass}>Para buscadores y lectores de pantalla</span>
              </label>
              <input
                {...describe(state, "coverImageAlt")}
                type="text"
                required
                maxLength={POST_FORM_LIMITS.imageAlt}
                defaultValue={values.coverImageAlt}
                className={inputClass}
              />
              <FieldError state={state} field="coverImageAlt" />
            </div>
          </section>

          <section aria-labelledby="caja-google" className={boxClass}>
            <h2 id="caja-google" className={boxTitleClass}>
              Cómo aparece en Google
            </h2>
            <div className={fieldClass}>
              <label htmlFor="articulo-seoTitle" className={labelClass}>
                Título en Google <span className={hintClass}>Si lo dejas vacío, se usa el título</span>
              </label>
              <input
                {...describe(state, "seoTitle")}
                type="text"
                maxLength={POST_FORM_LIMITS.seoTitle}
                defaultValue={values.seoTitle}
                className={inputClass}
              />
              <FieldError state={state} field="seoTitle" />
            </div>
            <div className={fieldClass}>
              <label htmlFor="articulo-seoDescription" className={labelClass}>
                Descripción <span className={hintClass}>Si la dejas vacía, se usa la entradilla</span>
              </label>
              <textarea
                {...describe(state, "seoDescription")}
                rows={3}
                maxLength={POST_FORM_LIMITS.seoDescription}
                defaultValue={values.seoDescription}
                className={cn(inputClass, "min-h-[88px] py-3")}
              />
              <FieldError state={state} field="seoDescription" />
            </div>
            <div className={fieldClass}>
              <label htmlFor="articulo-slug" className={labelClass}>
                Dirección del artículo <span className={hintClass}>Si la dejas vacía, se genera del título</span>
              </label>
              <input
                {...describe(state, "slug")}
                type="text"
                placeholder="/blog/titulo-del-articulo"
                defaultValue={values.slug}
                className={inputClass}
              />
              <FieldError state={state} field="slug" />
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
