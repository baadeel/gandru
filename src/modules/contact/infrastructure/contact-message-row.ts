import type { ContactMessage } from "../domain/contact-message";

/** A `public.contact_messages` row as PostgREST returns it. */
export type ContactMessageRow = {
  id: string;
  /** timestamptz. */
  received_at: string;
  name: string;
  phone: string;
  email: string | null;
  municipality: string | null;
  work_type: string;
  message: string;
};

export const CONTACT_MESSAGE_COLUMNS = "id, received_at, name, phone, email, municipality, work_type, message";

/** Stored row → domain message (timestamp normalized to ISO UTC, null optional fields left out). */
export function contactMessageFromRow(row: ContactMessageRow): ContactMessage {
  return {
    id: row.id,
    receivedAt: new Date(row.received_at).toISOString(),
    name: row.name,
    phone: row.phone,
    ...(row.email !== null && { email: row.email }),
    ...(row.municipality !== null && { municipality: row.municipality }),
    workType: row.work_type,
    message: row.message,
  };
}

/** Domain message → row to insert. */
export function contactMessageToRow(message: ContactMessage): ContactMessageRow {
  return {
    id: message.id,
    received_at: message.receivedAt,
    name: message.name,
    phone: message.phone,
    email: message.email ?? null,
    municipality: message.municipality ?? null,
    work_type: message.workType,
    message: message.message,
  };
}
