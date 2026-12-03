import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS, validateContactMessage, type ContactMessageInput } from "./contact-message";

const workTypes = ["proyectos-y-legalizaciones", "no-lo-se"] as const;

function input(overrides: Partial<ContactMessageInput> = {}): ContactMessageInput {
  return {
    name: "Ana Pérez",
    phone: "+34 600 123 456",
    email: "",
    municipality: "La Orotava",
    workType: "proyectos-y-legalizaciones",
    message: "Quiero legalizar un cuarto de aperos.",
    privacyAccepted: "on",
    website: "",
    ...overrides,
  };
}

describe("validateContactMessage", () => {
  it("accepts a complete submission and returns trimmed values", () => {
    const result = validateContactMessage(input({ name: "  Ana Pérez  ", email: " ana@example.com " }), { workTypes });

    expect(result).toEqual({
      kind: "valid",
      value: {
        name: "Ana Pérez",
        phone: "+34 600 123 456",
        email: "ana@example.com",
        municipality: "La Orotava",
        workType: "proyectos-y-legalizaciones",
        message: "Quiero legalizar un cuarto de aperos.",
      },
    });
  });

  it("treats email and municipality as optional", () => {
    const result = validateContactMessage(input({ email: undefined, municipality: "  " }), { workTypes });

    expect(result.kind).toBe("valid");
    if (result.kind === "valid") {
      expect(result.value.email).toBeUndefined();
      expect(result.value.municipality).toBeUndefined();
    }
  });

  it("reports every missing required field", () => {
    const result = validateContactMessage(
      { name: " ", phone: "", message: "", privacyAccepted: undefined, workType: "no-lo-se" },
      { workTypes },
    );

    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual(["message", "name", "phone", "privacyAccepted"]);
    }
  });

  it.each(["600 12", "abc 600 123 456", "+34 600 123 456 789 012 345"])("rejects the phone %j", (phone) => {
    const result = validateContactMessage(input({ phone }), { workTypes });

    expect(result.kind === "invalid" && result.fieldErrors.phone).toBeTruthy();
  });

  it.each(["600123456", "922 12 34 56", "(+34) 600-123-456"])("accepts the phone %j", (phone) => {
    expect(validateContactMessage(input({ phone }), { workTypes }).kind).toBe("valid");
  });

  it.each(["ana", "ana@", "ana@example", "ana @example.com"])("rejects the email %j", (email) => {
    const result = validateContactMessage(input({ email }), { workTypes });

    expect(result.kind === "invalid" && result.fieldErrors.email).toBeTruthy();
  });

  it("rejects a work type that is not offered", () => {
    const result = validateContactMessage(input({ workType: "otra-cosa" }), { workTypes });

    expect(result.kind === "invalid" && result.fieldErrors.workType).toBeTruthy();
  });

  it("enforces maximum lengths", () => {
    const result = validateContactMessage(
      input({
        name: "a".repeat(CONTACT_LIMITS.name + 1),
        municipality: "b".repeat(CONTACT_LIMITS.municipality + 1),
        message: "c".repeat(CONTACT_LIMITS.message + 1),
      }),
      { workTypes },
    );

    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual(["message", "municipality", "name"]);
    }
  });

  it("flags a filled honeypot as spam without field errors", () => {
    expect(validateContactMessage(input({ website: "https://spam.example" }), { workTypes })).toEqual({ kind: "spam" });
  });

  it("returns locale-agnostic error codes instead of messages", () => {
    const result = validateContactMessage(
      input({ name: "", phone: "12", email: "ana@", workType: "otra-cosa", message: "c".repeat(CONTACT_LIMITS.message + 1), privacyAccepted: undefined }),
      { workTypes },
    );

    expect(result).toEqual({
      kind: "invalid",
      fieldErrors: {
        name: "required",
        phone: "invalid",
        email: "invalid",
        workType: "not_offered",
        message: "too_long",
        privacyAccepted: "required",
      },
    });
  });
});
