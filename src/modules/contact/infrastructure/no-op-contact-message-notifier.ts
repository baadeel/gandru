import type { ContactMessageNotifier } from "../domain/contact-message-notifier";

/** Used when Resend is not configured: requests are still stored, nobody is e-mailed. */
export class NoOpContactMessageNotifier implements ContactMessageNotifier {
  async notify(): Promise<void> {}
}
