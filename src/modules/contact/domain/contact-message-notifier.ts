import type { ContactMessage } from "./contact-message";

/**
 * Port for alerting the business that a contact request arrived (e-mail through Resend, or nothing
 * when it is not configured). Called only after the request is stored; a failure must never lose it.
 */
export interface ContactMessageNotifier {
  notify(message: ContactMessage): Promise<void>;
}

/**
 * A notification failure whose `message` is safe to log: it names the cause (e.g. a provider error
 * code) and never carries the visitor's data. Adapters throw it so the cause reaches the logs.
 */
export class ContactNotificationError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "ContactNotificationError";
  }
}
