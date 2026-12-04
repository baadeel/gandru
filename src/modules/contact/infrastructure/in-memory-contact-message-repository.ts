import type { ContactMessage } from "../domain/contact-message";
import type { ContactMessageRepository } from "../domain/contact-message-repository";

function newestFirst(a: ContactMessage, b: ContactMessage): number {
  return Date.parse(b.receivedAt) - Date.parse(a.receivedAt);
}

/**
 * Process-local adapter: the fallback when Supabase is not configured. Messages are lost when the
 * server restarts. Stores and returns copies.
 */
export class InMemoryContactMessageRepository implements ContactMessageRepository {
  private stored: ContactMessage[] = [];

  async save(message: ContactMessage): Promise<void> {
    this.stored.push(structuredClone(message));
  }

  async listAll(): Promise<ContactMessage[]> {
    return structuredClone([...this.stored].sort(newestFirst));
  }

  async delete(id: string): Promise<void> {
    this.stored = this.stored.filter((message) => message.id !== id);
  }

  /** Every stored message, oldest first (for tests and debugging). */
  messages(): ContactMessage[] {
    return structuredClone(this.stored);
  }
}
