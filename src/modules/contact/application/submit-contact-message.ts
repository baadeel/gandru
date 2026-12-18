import { validateContactMessage, type ContactFieldErrors, type ContactMessageInput } from "../domain/contact-message";
import { ContactNotificationError, type ContactMessageNotifier } from "../domain/contact-message-notifier";
import type { ContactMessageRepository } from "../domain/contact-message-repository";

export type SubmitContactMessageDeps = {
  repository: ContactMessageRepository;
  notifier: ContactMessageNotifier;
  workTypes: readonly string[];
  generateId: () => string;
  now: () => Date;
};

export type SubmitContactMessageResult =
  | { status: "sent"; id: string }
  | { status: "invalid"; fieldErrors: ContactFieldErrors }
  /** Honeypot filled: nothing is stored, but callers answer as if it was sent. */
  | { status: "dropped" };

/**
 * Use case: validate a contact request, store it, then alert the business. The alert is best effort:
 * once the request is stored it counts as sent, so a failed notification is only logged (by id, never
 * with personal data).
 */
export async function submitContactMessage(
  input: ContactMessageInput,
  deps: SubmitContactMessageDeps,
): Promise<SubmitContactMessageResult> {
  const result = validateContactMessage(input, { workTypes: deps.workTypes });
  if (result.kind === "spam") {
    return { status: "dropped" };
  }
  if (result.kind === "invalid") {
    return { status: "invalid", fieldErrors: result.fieldErrors };
  }

  const id = deps.generateId();
  const message = { id, receivedAt: deps.now().toISOString(), ...result.value };
  await deps.repository.save(message);

  try {
    await deps.notifier.notify(message);
  } catch (error) {
    // Only the adapter's own safe reason is logged: other errors may quote the visitor's data.
    const reason = error instanceof ContactNotificationError ? `: ${error.message}` : "";
    console.error(`Contact message ${id} stored, but the notification failed${reason}`);
  }
  return { status: "sent", id };
}
