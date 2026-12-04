import type { SupabaseClient } from "@supabase/supabase-js";
import { getPublicSupabaseClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ContactMessageRepository } from "./domain/contact-message-repository";
import { InMemoryContactMessageRepository } from "./infrastructure/in-memory-contact-message-repository";
import { SupabaseContactMessageRepository } from "./infrastructure/supabase-contact-message-repository";

export * from "./application/submit-contact-message";
export * from "./domain/contact-message";
export * from "./domain/contact-message-repository";

let fallback: ContactMessageRepository | undefined;

function fallbackRepository(): ContactMessageRepository {
  fallback ??= new InMemoryContactMessageRepository();
  return fallback;
}

/*
 * Composition point for contact storage: the only place that chooses adapters. Without Supabase
 * configured, requests stay in memory (lost on restart).
 */

/** For the public form: inserts through the anonymous client. */
export function getContactMessageRepository(): ContactMessageRepository {
  return isSupabaseConfigured() ? new SupabaseContactMessageRepository(getPublicSupabaseClient()) : fallbackRepository();
}

/** For the panel: lists and deletes through the signed-in admin's client. */
export function getPanelContactMessageRepository(client?: SupabaseClient): ContactMessageRepository {
  return client ? new SupabaseContactMessageRepository(client) : fallbackRepository();
}
