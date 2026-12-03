import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import {
  CONTACT_LIMITS,
  type ContactErrorCode,
  type ContactField,
  type ContactFieldErrors,
} from "@/modules/contact/domain/contact-message";

type ErrorCopy = Dictionary["contact"]["errors"];

function tooLong(copy: ErrorCopy, field: ContactField): string {
  const limit = field in CONTACT_LIMITS ? CONTACT_LIMITS[field as keyof typeof CONTACT_LIMITS] : "";
  return format(copy.tooLong, { limit });
}

/** The domain emits one code per field and reason; each pair has one message. */
function message(copy: ErrorCopy, field: ContactField, code: ContactErrorCode): string {
  if (code === "too_long") {
    return tooLong(copy, field);
  }
  switch (field) {
    case "name":
      return copy.nameRequired;
    case "phone":
      return code === "invalid" ? copy.phoneInvalid : copy.phoneRequired;
    case "email":
      return copy.emailInvalid;
    case "workType":
      return copy.workTypeNotOffered;
    case "message":
      return copy.messageRequired;
    case "privacyAccepted":
      return copy.privacyRequired;
    case "municipality":
      return tooLong(copy, field);
  }
}

/**
 * Maps the contact domain's error codes to messages in the visitor's language. Runs on the server
 * (the form's action), so the client only receives the final strings.
 */
export function localizeContactErrors(copy: ErrorCopy, fieldErrors: ContactFieldErrors): Partial<Record<ContactField, string>> {
  return Object.fromEntries(
    (Object.entries(fieldErrors) as Array<[ContactField, ContactErrorCode]>).map(([field, code]) => [
      field,
      message(copy, field, code),
    ]),
  );
}
