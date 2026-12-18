import type { SupabaseClient } from "@supabase/supabase-js";
import { formatLeadReceivedAt, leadWorkTypeLabel } from "@/components/panel/lead-labels";
import { site } from "@/content/site";
import { getPublicSupabaseClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ContactMessageNotifier } from "./domain/contact-message-notifier";
import type { ContactMessageRepository } from "./domain/contact-message-repository";
import { InMemoryContactMessageRepository } from "./infrastructure/in-memory-contact-message-repository";
import { NoOpContactMessageNotifier } from "./infrastructure/no-op-contact-message-notifier";
import { parseResendConfig, ResendContactMessageNotifier } from "./infrastructure/resend-contact-message-notifier";
import { SupabaseContactMessageRepository } from "./infrastructure/supabase-contact-message-repository";

export * from "./application/submit-contact-message";
export * from "./domain/contact-message";
export * from "./domain/contact-message-notifier";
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
export function getPanelContactMessageRepository(client: SupabaseClient): ContactMessageRepository {
  return new SupabaseContactMessageRepository(client);
}

/**
 * For the public form: e-mails each new request to `site.email` through Resend. Without
 * `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (server-only, read at request time) alerts are off.
 */
export function getContactMessageNotifier(): ContactMessageNotifier {
  const config = parseResendConfig(process.env.RESEND_API_KEY, process.env.RESEND_FROM_EMAIL, site.email);
  if (!config) {
    return new NoOpContactMessageNotifier();
  }
  return new ResendContactMessageNotifier(config, { workTypeLabel: leadWorkTypeLabel, formatReceivedAt: formatLeadReceivedAt });
}
