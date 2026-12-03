import type { Locale } from "@/i18n/config";
import { getServices, serviceIds } from "./services";

/** Value of the "not sure yet" work type (stored as is, like the service ids). */
export const UNSURE_WORK_TYPE = "no-lo-se";

/** Every accepted "Tipo de trabajo" value: language-neutral service ids plus "not sure yet". */
export const contactWorkTypeValues: string[] = [...serviceIds, UNSURE_WORK_TYPE];

/** Options of "Tipo de trabajo" in one language: every service plus an "unsure" choice. */
export function contactWorkTypes(locale: Locale, unsureLabel: string): Array<{ value: string; label: string }> {
  return [
    ...getServices(locale).map((service) => ({ value: service.id, label: service.name })),
    { value: UNSURE_WORK_TYPE, label: unsureLabel },
  ];
}
