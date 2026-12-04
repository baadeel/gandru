import { validateSitePhone, type SitePhoneError } from "../domain/site-phone";
import type { SiteSettingsRepository } from "../domain/site-settings-repository";

export type UpdateSitePhoneResult = { status: "saved"; phone: string } | { status: "invalid"; error: SitePhoneError };

/** Use case: validate the phone typed in the panel and store it (`""` brings back the default number). */
export async function updateSitePhone(input: string, repository: SiteSettingsRepository): Promise<UpdateSitePhoneResult> {
  const validation = validateSitePhone(input);
  if (validation.kind === "invalid") {
    return { status: "invalid", error: validation.error };
  }
  await repository.setPhone(validation.value);
  return { status: "saved", phone: validation.value };
}
