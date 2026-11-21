import type { ContactMessage } from "./contact-message";

/** Port for storing contact requests. */
export interface ContactMessageRepository {
  save(message: ContactMessage): Promise<void>;
}
