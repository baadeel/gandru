"use server";

import { randomUUID } from "node:crypto";
import type { ContactFormState, ContactFormValues } from "@/components/contact/contact-form-state";
import { localizeContactErrors } from "@/components/contact/contact-errors";
import { contactWorkTypeValues } from "@/content/contact";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getContactMessageNotifier,
  getContactMessageRepository,
  submitContactMessage,
  type ContactMessageInput,
} from "@/modules/contact";

function readInput(formData: FormData): ContactMessageInput {
  const text = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : undefined;
  };
  return {
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    municipality: text("municipality"),
    workType: text("workType"),
    message: text("message"),
    privacyAccepted: text("privacyAccepted"),
    website: text("website"),
  };
}

function echo(input: ContactMessageInput): ContactFormValues {
  return {
    name: input.name ?? "",
    phone: input.phone ?? "",
    email: input.email ?? "",
    municipality: input.municipality ?? "",
    workType: input.workType ?? "",
    message: input.message ?? "",
    privacyAccepted: Boolean(input.privacyAccepted),
  };
}

/**
 * Server action behind the "Pedir estudio previo" form, bound to the page's locale so field errors
 * come back in the visitor's language. Logs at most the generated id: never the message contents or
 * personal data. A stored request also e-mails the business; that alert never fails the submission.
 */
export async function sendContactMessage(
  lang: string,
  state: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const attempt = state.attempt + 1;
  const input = readInput(formData);

  try {
    const result = await submitContactMessage(input, {
      repository: getContactMessageRepository(),
      notifier: getContactMessageNotifier(),
      workTypes: contactWorkTypeValues,
      generateId: randomUUID,
      now: () => new Date(),
    });

    if (result.status === "invalid") {
      const dict = await getDictionary(resolveLocale(lang));
      return { status: "invalid", attempt, fieldErrors: localizeContactErrors(dict.contact.errors, result.fieldErrors), values: echo(input) };
    }
    if (result.status === "sent") {
      console.info(`Contact message stored: ${result.id}`);
    }
    // A dropped (honeypot) submission gets the same answer so bots learn nothing.
    return { status: "sent", attempt };
  } catch {
    console.error("Contact message could not be stored");
    return { status: "error", attempt, values: echo(input) };
  }
}
