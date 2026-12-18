import type { ContactMessage } from "../domain/contact-message";

export type ContactNotificationEmail = { subject: string; html: string; text: string };

export type ContactNotificationEmailOptions = {
  /** Spanish label of a stored "Tipo de trabajo" value. */
  workTypeLabel: (value: string) => string;
  /** When the request arrived, as the business reads it. */
  formatReceivedAt: (isoDate: string) => string;
};

const MISSING = "No indicado";

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

/**
 * The e-mail that alerts the business of a new request, in Spanish. Pure: every visitor value is
 * HTML-escaped here, so the adapter only sends what it gets.
 */
export function buildContactNotificationEmail(
  message: ContactMessage,
  options: ContactNotificationEmailOptions,
): ContactNotificationEmail {
  const workType = options.workTypeLabel(message.workType);
  const fields: Array<[label: string, value: string]> = [
    ["Nombre", message.name],
    ["Teléfono", message.phone],
    ["Email", message.email ?? MISSING],
    ["Municipio", message.municipality ?? MISSING],
    ["Tipo de trabajo", workType],
    ["Recibida", options.formatReceivedAt(message.receivedAt)],
  ];

  const rows = fields
    .map(([label, value]) => `<p style="margin: 0 0 8px"><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
    .join("\n");
  const html = `<h2 style="margin: 0 0 16px">Nueva consulta desde la web</h2>
${rows}
<hr />
<p style="margin: 0 0 8px"><strong>Mensaje:</strong></p>
<p style="margin: 0; white-space: pre-wrap">${escapeHtml(message.message)}</p>`;

  const text = [
    "Nueva consulta desde la web",
    "",
    ...fields.map(([label, value]) => `${label}: ${value}`),
    "",
    "Mensaje:",
    message.message,
  ].join("\n");

  // One line: a pasted line break must not reach the e-mail header.
  const subject = `Nueva consulta web: ${message.name} · ${workType}`.replace(/\s+/g, " ");
  return { subject, html, text };
}
