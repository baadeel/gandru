import type { SupabaseClient } from "@supabase/supabase-js";
import type { ContactMessage } from "../domain/contact-message";
import type { ContactMessageRepository } from "../domain/contact-message-repository";
import {
  CONTACT_MESSAGE_COLUMNS,
  contactMessageFromRow,
  contactMessageToRow,
  type ContactMessageRow,
} from "./contact-message-row";

/**
 * `public.contact_messages` adapter. With the anonymous client it can only insert (visitors never
 * read a request back, so `save` asks for no returned row); the panel's admin client lists and deletes.
 */
export class SupabaseContactMessageRepository implements ContactMessageRepository {
  constructor(private readonly client: SupabaseClient) {}

  async save(message: ContactMessage): Promise<void> {
    const { error } = await this.client.from("contact_messages").insert(contactMessageToRow(message));
    if (error) {
      throw new Error(`Contact message insert failed: ${error.code ?? error.message}`);
    }
  }

  async listAll(): Promise<ContactMessage[]> {
    const { data, error } = await this.client
      .from("contact_messages")
      .select(CONTACT_MESSAGE_COLUMNS)
      .order("received_at", { ascending: false });
    if (error) {
      throw new Error(`Contact messages listing failed: ${error.message}`);
    }
    return ((data ?? []) as ContactMessageRow[]).map(contactMessageFromRow);
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.client.from("contact_messages").delete().eq("id", id);
    if (error) {
      throw new Error(`Contact message delete failed: ${error.message}`);
    }
  }
}
