/** Longest phone the site settings accept (the column's check constraint). */
export const SITE_PHONE_MAX_LENGTH = 30;

/** Digits, spaces, dots, dashes, brackets and at most one "+" (same characters as the contact form). */
const PHONE_CHARACTERS = /^[\d\s().+-]+$/;
const PHONE_MIN_DIGITS = 9;
const PHONE_MAX_DIGITS = 15;

export type SitePhoneError = "too_long" | "invalid";

export type SitePhoneValidation = { kind: "valid"; value: string } | { kind: "invalid"; error: SitePhoneError };

/**
 * Validates the phone typed in the panel's settings. Empty is valid: the site then shows its default
 * number. Otherwise it must look like a phone number (9 to 15 digits).
 */
export function validateSitePhone(input: string): SitePhoneValidation {
  const value = input.trim();
  if (!value) {
    return { kind: "valid", value };
  }
  if (value.length > SITE_PHONE_MAX_LENGTH) {
    return { kind: "invalid", error: "too_long" };
  }
  const digits = value.replace(/\D/g, "").length;
  if (
    !PHONE_CHARACTERS.test(value) ||
    value.split("+").length > 2 ||
    digits < PHONE_MIN_DIGITS ||
    digits > PHONE_MAX_DIGITS
  ) {
    return { kind: "invalid", error: "invalid" };
  }
  return { kind: "valid", value };
}

/** The phone the site shows: the stored one, or `fallback` when none is stored. */
export function resolveSitePhone(stored: string | null | undefined, fallback: string): string {
  const phone = stored?.trim() ?? "";
  return phone || fallback;
}
