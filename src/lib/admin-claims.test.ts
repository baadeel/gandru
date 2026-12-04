import { describe, expect, it } from "vitest";
import { claimsEmail, isAdminClaims } from "./admin-claims";

describe("isAdminClaims", () => {
  it("accepts a user whose app_metadata role is admin", () => {
    expect(isAdminClaims({ sub: "u1", app_metadata: { role: "admin", provider: "email" } })).toBe(true);
  });

  it("refuses other roles and missing app_metadata", () => {
    expect(isAdminClaims({ sub: "u1", app_metadata: { role: "editor" } })).toBe(false);
    expect(isAdminClaims({ sub: "u1", app_metadata: { role: "Admin" } })).toBe(false);
    expect(isAdminClaims({ sub: "u1", app_metadata: {} })).toBe(false);
    expect(isAdminClaims({ sub: "u1" })).toBe(false);
  });

  it("never trusts user_metadata, which the user can edit", () => {
    expect(isAdminClaims({ sub: "u1", user_metadata: { role: "admin" } })).toBe(false);
    expect(isAdminClaims({ sub: "u1", role: "admin" })).toBe(false);
  });

  it("refuses missing or malformed claims", () => {
    expect(isAdminClaims(null)).toBe(false);
    expect(isAdminClaims(undefined)).toBe(false);
    expect(isAdminClaims("admin")).toBe(false);
    expect(isAdminClaims({ app_metadata: "admin" })).toBe(false);
  });
});

describe("claimsEmail", () => {
  it("returns the email claim, or an empty string", () => {
    expect(claimsEmail({ email: "ana@example.com" })).toBe("ana@example.com");
    expect(claimsEmail({ email: 42 })).toBe("");
    expect(claimsEmail(null)).toBe("");
  });
});
