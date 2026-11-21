import { services } from "./services";

/** Options of "Tipo de trabajo": every service plus an "unsure" choice. */
export const contactWorkTypes = [
  ...services.map((service) => ({ value: service.slug, label: service.name })),
  { value: "no-lo-se", label: "No lo sé todavía" },
];

export const contactWorkTypeValues = contactWorkTypes.map((option) => option.value);
