import type { ContactMessage } from "@/modules/contact";
import { DeleteButton } from "./DeleteButton";
import { formatLeadReceivedAt, leadWorkTypeLabel, telHref } from "./lead-labels";
import type { DeleteAction } from "./panel-action-state";

type LeadListProps = {
  leads: ContactMessage[];
  deleteAction: DeleteAction;
};

const termClass = "text-meta font-bold text-ink-muted";

/** Contact requests, newest first, with every field the visitor sent and a delete action. */
export function LeadList({ leads, deleteAction }: LeadListProps) {
  if (leads.length === 0) {
    return (
      <p className="rounded-card border border-border bg-surface p-5">
        Todavía no hay solicitudes. Las que lleguen por el formulario de contacto aparecerán aquí.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {leads.map((lead) => {
        const headingId = `solicitud-${lead.id}`;
        return (
          <li key={lead.id}>
            <article aria-labelledby={headingId} className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5">
              <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div className="flex min-w-0 flex-col gap-1">
                  <h2 id={headingId} className="font-display text-lg font-bold break-words">
                    {lead.name}
                  </h2>
                  <time dateTime={lead.receivedAt} className="text-meta text-ink-muted">
                    {formatLeadReceivedAt(lead.receivedAt)}
                  </time>
                </div>
                <DeleteButton
                  action={deleteAction}
                  id={lead.id}
                  itemLabel={`la solicitud de ${lead.name}`}
                />
              </header>
              <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-6 gap-y-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <dt className={termClass}>Teléfono</dt>
                  <dd>
                    <a href={telHref(lead.phone)} className="font-semibold break-words">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <dt className={termClass}>Email</dt>
                  <dd className="break-all">
                    {lead.email ? (
                      <a href={`mailto:${lead.email}`} className="font-semibold">
                        {lead.email}
                      </a>
                    ) : (
                      <span className="text-ink-muted">No indicado</span>
                    )}
                  </dd>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <dt className={termClass}>Municipio</dt>
                  <dd className="break-words">{lead.municipality ?? <span className="text-ink-muted">No indicado</span>}</dd>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <dt className={termClass}>Tipo de trabajo</dt>
                  <dd className="break-words">{leadWorkTypeLabel(lead.workType)}</dd>
                </div>
                <div className="col-span-full flex min-w-0 flex-col gap-0.5">
                  <dt className={termClass}>Mensaje</dt>
                  <dd className="break-words whitespace-pre-line">{lead.message}</dd>
                </div>
              </dl>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
