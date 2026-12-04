import type { ContactMessage } from "./contact-message";

/**
 * Port for storing contact requests. Visitors only `save`; `listAll` and `delete` serve the panel
 * (with Supabase, Row Level Security lets only admins read or delete).
 */
export interface ContactMessageRepository {
  save(message: ContactMessage): Promise<void>;
  /** Every stored request, newest first. */
  listAll(): Promise<ContactMessage[]>;
  delete(id: string): Promise<void>;
}
