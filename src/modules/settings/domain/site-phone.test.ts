import { describe, expect, it } from "vitest";
import { resolveSitePhone, SITE_PHONE_MAX_LENGTH, validateSitePhone } from "./site-phone";

describe("validateSitePhone", () => {
  it("accepts a phone number with prefix, spaces and separators, trimmed", () => {
    expect(validateSitePhone("  +34 922 123 456 ")).toEqual({ kind: "valid", value: "+34 922 123 456" });
    expect(validateSitePhone("(922) 12-34.56")).toEqual({ kind: "valid", value: "(922) 12-34.56" });
  });

  it("accepts an empty value, which falls back to the default number", () => {
    expect(validateSitePhone("   ")).toEqual({ kind: "valid", value: "" });
  });

  it("rejects values longer than the limit", () => {
    const tooLong = `+34 ${"9".repeat(SITE_PHONE_MAX_LENGTH)}`;
    expect(validateSitePhone(tooLong)).toEqual({ kind: "invalid", error: "too_long" });
  });

  it("rejects letters, several plus signs and too few or too many digits", () => {
    expect(validateSitePhone("922 ABC 456")).toEqual({ kind: "invalid", error: "invalid" });
    expect(validateSitePhone("+34 +922123456")).toEqual({ kind: "invalid", error: "invalid" });
    expect(validateSitePhone("922 123")).toEqual({ kind: "invalid", error: "invalid" });
    expect(validateSitePhone("1234567890123456")).toEqual({ kind: "invalid", error: "invalid" });
  });
});

describe("resolveSitePhone", () => {
  it("uses the stored phone when it has one", () => {
    expect(resolveSitePhone(" +34 922 123 456 ", "[Teléfono]")).toBe("+34 922 123 456");
  });

  it("falls back when nothing is stored", () => {
    expect(resolveSitePhone("", "[Teléfono]")).toBe("[Teléfono]");
    expect(resolveSitePhone("  ", "[Teléfono]")).toBe("[Teléfono]");
    expect(resolveSitePhone(null, "[Teléfono]")).toBe("[Teléfono]");
    expect(resolveSitePhone(undefined, "[Teléfono]")).toBe("[Teléfono]");
  });
});
