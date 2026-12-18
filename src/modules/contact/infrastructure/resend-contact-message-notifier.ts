import { Resend } from "resend";
import type { ContactMessage } from "../domain/contact-message";
import { ContactNotificationError, type ContactMessageNotifier } from "../domain/contact-message-notifier";
import { buildContactNotificationEmail, type ContactNotificationEmailOptions } from "./contact-notification-email";

export type ResendNotifierConfig = {
  apiKey: string;
  /** Sender on a domain verified in Resend, e.g. `Web <avisos@proyectosrusticos.es>`. */
  from: string;
  /** The business inbox. */
  to: string;
};

/** Pure: the Resend settings, or `null` when the key or the sender is missing (alerts stay off). */
export function parseResendConfig(apiKey: string | undefined, from: string | undefined, to: string): ResendNotifierConfig | null {
  const cleanKey = apiKey?.trim() ?? "";
  const cleanFrom = from?.trim() ?? "";
  return cleanKey && cleanFrom ? { apiKey: cleanKey, from: cleanFrom, to } : null;
}

/** Sends the new-request alert through Resend; replies go straight to the visitor when they left an e-mail. */
export class ResendContactMessageNotifier implements ContactMessageNotifier {
  private readonly resend: Resend;

  constructor(
    private readonly config: ResendNotifierConfig,
    private readonly emailOptions: ContactNotificationEmailOptions,
  ) {
    this.resend = new Resend(config.apiKey);
  }

  async notify(message: ContactMessage): Promise<void> {
    const email = buildContactNotificationEmail(message, this.emailOptions);
    const { error } = await this.resend.emails.send({
      from: this.config.from,
      to: this.config.to,
      ...(message.email && { replyTo: message.email }),
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    if (error) {
      // The provider's code and status only: its free-text message may quote the addresses.
      throw new ContactNotificationError(`Resend refused the e-mail (${error.name}, ${error.statusCode ?? "no status"})`);
    }
  }
}
