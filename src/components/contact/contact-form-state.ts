import type { ContactField } from "@/modules/contact/domain/contact-message";

/** Values echoed back after a failed submission so the form keeps what was typed. */
export type ContactFormValues = {
  name: string;
  phone: string;
  email: string;
  municipality: string;
  workType: string;
  message: string;
  privacyAccepted: boolean;
};

export type ContactFormState = {
  status: "idle" | "sent" | "invalid" | "error";
  /** Increments on every submission; remounts the fields with the echoed values. */
  attempt: number;
  /** Messages in the visitor's language, mapped from the domain's error codes by the server action. */
  fieldErrors?: Partial<Record<ContactField, string>>;
  values?: ContactFormValues;
};

export const initialContactFormState: ContactFormState = { status: "idle", attempt: 0 };

export type ContactFormAction = (state: ContactFormState, formData: FormData) => Promise<ContactFormState>;

/** Copy of the form in the visitor's language, with business data already filled in on the server. */
export type ContactFormCopy = {
  requiredLegend: string;
  optional: string;
  invalidSummary: string;
  errorSummary: string;
  name: string;
  phone: string;
  email: string;
  municipality: string;
  municipalityPlaceholder: string;
  workType: string;
  message: string;
  honeypot: string;
  privacyBefore: string;
  privacyLink: string;
  submit: string;
  sending: string;
  sentHeading: string;
  sentText: string;
};
