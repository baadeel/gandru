import { describe, expect, it } from "vitest";
import { parseSupabaseConfig } from "./config";

describe("parseSupabaseConfig", () => {
  it("returns the URL and publishable key when both are set", () => {
    expect(parseSupabaseConfig("https://abc.supabase.co", "sb_publishable_123")).toEqual({
      url: "https://abc.supabase.co",
      publishableKey: "sb_publishable_123",
    });
  });

  it("trims surrounding whitespace", () => {
    expect(parseSupabaseConfig("  https://abc.supabase.co \n", " sb_publishable_123 ")).toEqual({
      url: "https://abc.supabase.co",
      publishableKey: "sb_publishable_123",
    });
  });

  it("is not configured when either value is missing or blank", () => {
    expect(parseSupabaseConfig(undefined, "sb_publishable_123")).toBeNull();
    expect(parseSupabaseConfig("https://abc.supabase.co", undefined)).toBeNull();
    expect(parseSupabaseConfig("", "")).toBeNull();
    expect(parseSupabaseConfig("   ", "sb_publishable_123")).toBeNull();
  });

  it("is not configured when the URL is not an http(s) URL", () => {
    expect(parseSupabaseConfig("abc.supabase.co", "sb_publishable_123")).toBeNull();
    expect(parseSupabaseConfig("ftp://abc.supabase.co", "sb_publishable_123")).toBeNull();
  });

  it("refuses a secret key, which must never reach a public variable", () => {
    expect(parseSupabaseConfig("https://abc.supabase.co", "sb_secret_123")).toBeNull();
  });
});
