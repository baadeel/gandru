import { describe, expect, it } from "vitest";
import { en } from "@/i18n/dictionaries/en";
import { es } from "@/i18n/dictionaries/es";
import { localizeContactErrors } from "./contact-errors";

describe("localizeContactErrors", () => {
  it("turns domain error codes into messages in the visitor's language", () => {
    const codes = { name: "required", phone: "invalid", workType: "not_offered" } as const;

    expect(localizeContactErrors(en.contact.errors, codes)).toEqual({
      name: "Please enter your name.",
      phone: "Please enter a valid phone number with at least 9 digits.",
      workType: "Please choose a type of work from the list.",
    });
    expect(localizeContactErrors(es.contact.errors, codes).name).toBe("Escribe tu nombre.");
  });

  it("fills the field's length limit into the too-long message", () => {
    expect(localizeContactErrors(en.contact.errors, { message: "too_long" })).toEqual({
      message: "Please use 5000 characters at most.",
    });
  });
});
