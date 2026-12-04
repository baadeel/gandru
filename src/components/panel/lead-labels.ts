import { contactWorkTypes } from "@/content/contact";

/** Spanish label of the "no lo sé" work type (the public dictionary's wording). */
const UNSURE_LABEL = "No lo sé todavía";

/** "Tipo de trabajo" as the visitor read it in Spanish; unknown stored values are shown as is. */
export function leadWorkTypeLabel(value: string): string {
  return contactWorkTypes("es", UNSURE_LABEL).find((option) => option.value === value)?.label ?? value;
}

const receivedFormatter = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Atlantic/Canary",
});

/** When a request arrived, in Canary time (e.g. "4 de diciembre de 2026, 10:15"). */
export function formatLeadReceivedAt(isoDate: string): string {
  return receivedFormatter.format(new Date(isoDate));
}

/** Digits and a leading "+" of a phone, for a `tel:` link. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
