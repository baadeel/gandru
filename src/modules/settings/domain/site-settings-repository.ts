/** Port for the site-wide settings edited in the panel (a single record). */
export interface SiteSettingsRepository {
  /** The stored phone, `""` when none is set. */
  getPhone(): Promise<string>;
  /** Stores the phone (`""` clears it). Rejects when the change was not applied (not an admin). */
  setPhone(phone: string): Promise<void>;
}
