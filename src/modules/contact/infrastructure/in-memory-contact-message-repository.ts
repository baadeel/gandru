import type { ContactMessage } from "../domain/contact-message";
import type { ContactMessageRepository } from "../domain/contact-message-repository";

/**
 * Process-local adapter used until the database adapter exists: messages are
 * lost when the server restarts. Stores and returns copies.
 */
export class InMemoryContactMessageRepository implements ContactMessageRepository {
  private stored: ContactMessage[] = [];

  async save(message: ContactMessage): Promise<void> {
    this.stored.push(structuredClone(message));
  }

  /** Every stored message, oldest first (not part of the port; for tests and debugging). */
  messages(): ContactMessage[] {
    return structuredClone(this.stored);
  }
}
