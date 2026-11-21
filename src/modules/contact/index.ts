import type { ContactMessageRepository } from "./domain/contact-message-repository";
import { InMemoryContactMessageRepository } from "./infrastructure/in-memory-contact-message-repository";

export * from "./application/submit-contact-message";
export * from "./domain/contact-message";
export * from "./domain/contact-message-repository";

let repository: ContactMessageRepository | undefined;

/**
 * Composition point for contact storage: the only place that chooses the adapter.
 * Swap the in-memory adapter for the database one here.
 */
export function getContactMessageRepository(): ContactMessageRepository {
  repository ??= new InMemoryContactMessageRepository();
  return repository;
}
