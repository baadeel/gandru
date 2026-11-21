import { validateContactMessage, type ContactFieldErrors, type ContactMessageInput } from "../domain/contact-message";
import type { ContactMessageRepository } from "../domain/contact-message-repository";

export type SubmitContactMessageDeps = {
  repository: ContactMessageRepository;
  workTypes: readonly string[];
  generateId: () => string;
  now: () => Date;
};

export type SubmitContactMessageResult =
  | { status: "sent"; id: string }
  | { status: "invalid"; fieldErrors: ContactFieldErrors }
  /** Honeypot filled: nothing is stored, but callers answer as if it was sent. */
  | { status: "dropped" };

/** Use case: validate a contact request and store it. */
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
  await deps.repository.save({ id, receivedAt: deps.now().toISOString(), ...result.value });
  return { status: "sent", id };
}
