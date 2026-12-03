/** A request sent through the "Pedir estudio previo" form, as stored. */
export type ContactMessage = {
  id: string;
  /** ISO 8601 date-time. */
  receivedAt: string;
  name: string;
  phone: string;
  email?: string;
  municipality?: string;
  workType: string;
  message: string;
};

/** Raw form values (every field is optional text, as posted). */
export type ContactMessageInput = {
  name?: string;
  phone?: string;
  email?: string;
  municipality?: string;
  workType?: string;
  message?: string;
  /** Checkbox value: present (any value) when ticked. */
  privacyAccepted?: string;
  /** Honeypot: hidden from people, so any value means a bot filled it. */
  website?: string;
};

export type ContactField = "name" | "phone" | "email" | "municipality" | "workType" | "message" | "privacyAccepted";

/**
 * Why a field was rejected. Codes, not messages: the domain stays language-agnostic and the
 * delivery edge (the server action) turns each code into copy in the visitor's language.
 */
export type ContactErrorCode = "required" | "invalid" | "too_long" | "not_offered";

export type ContactFieldErrors = Partial<Record<ContactField, ContactErrorCode>>;

export type ValidContactMessage = Omit<ContactMessage, "id" | "receivedAt">;

export type ContactValidationResult =
  | { kind: "valid"; value: ValidContactMessage }
  | { kind: "invalid"; fieldErrors: ContactFieldErrors }
  | { kind: "spam" };

export const CONTACT_LIMITS = {
  name: 100,
  phone: 30,
  email: 254,
  municipality: 100,
  message: 5000,
} as const;

/** Digits, spaces, dots, dashes, brackets and at most one "+" prefix sign. */
const PHONE_CHARACTERS = /^[\d\s().+-]+$/;
const PHONE_MIN_DIGITS = 9;
const PHONE_MAX_DIGITS = 15;
/** Pragmatic check: something@domain.tld with no spaces. */
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

function phoneError(phone: string): ContactErrorCode | undefined {
  if (!phone) {
    return "required";
  }
  const digits = phone.replace(/\D/g, "").length;
  if (phone.length > CONTACT_LIMITS.phone || !PHONE_CHARACTERS.test(phone) || phone.split("+").length > 2 || digits < PHONE_MIN_DIGITS || digits > PHONE_MAX_DIGITS) {
    return "invalid";
  }
  return undefined;
}

function emailError(email: string): ContactErrorCode | undefined {
  if (email && (email.length > CONTACT_LIMITS.email || !EMAIL_FORMAT.test(email))) {
    return "invalid";
  }
  return undefined;
}

/**
 * Validates the contact form. Pure: no I/O, so it runs the same on the
 * server action and in tests. `workTypes` lists the accepted "Tipo de trabajo" values.
 */
export function validateContactMessage(
  input: ContactMessageInput,
  options: { workTypes: readonly string[] },
): ContactValidationResult {
  if (clean(input.website)) {
    return { kind: "spam" };
  }

  const name = clean(input.name);
  const phone = clean(input.phone);
  const email = clean(input.email);
  const municipality = clean(input.municipality);
  const workType = clean(input.workType);
  const message = clean(input.message);
  const fieldErrors: ContactFieldErrors = {};

  if (!name) {
    fieldErrors.name = "required";
  } else if (name.length > CONTACT_LIMITS.name) {
    fieldErrors.name = "too_long";
  }

  const phoneProblem = phoneError(phone);
  if (phoneProblem) {
    fieldErrors.phone = phoneProblem;
  }

  const emailProblem = emailError(email);
  if (emailProblem) {
    fieldErrors.email = emailProblem;
  }

  if (municipality.length > CONTACT_LIMITS.municipality) {
    fieldErrors.municipality = "too_long";
  }

  if (!options.workTypes.includes(workType)) {
    fieldErrors.workType = "not_offered";
  }

  if (!message) {
    fieldErrors.message = "required";
  } else if (message.length > CONTACT_LIMITS.message) {
    fieldErrors.message = "too_long";
  }

  if (!input.privacyAccepted) {
    fieldErrors.privacyAccepted = "required";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { kind: "invalid", fieldErrors };
  }

  return {
    kind: "valid",
    value: {
      name,
      phone,
      ...(email && { email }),
      ...(municipality && { municipality }),
      workType,
      message,
    },
  };
}
