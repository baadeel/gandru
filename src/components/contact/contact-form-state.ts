import type { ContactFieldErrors } from "@/modules/contact";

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
  fieldErrors?: ContactFieldErrors;
  values?: ContactFormValues;
};

export const initialContactFormState: ContactFormState = { status: "idle", attempt: 0 };

export type ContactFormAction = (state: ContactFormState, formData: FormData) => Promise<ContactFormState>;
