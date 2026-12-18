import { describe, expect, it } from "vitest";
import { parseResendConfig } from "./resend-contact-message-notifier";

describe("parseResendConfig", () => {
  it("returns the settings when the key and the sender are set", () => {
    expect(parseResendConfig(" re_123 ", " Web <avisos@example.com> ", "info@example.com")).toEqual({
      apiKey: "re_123",
      from: "Web <avisos@example.com>",
      to: "info@example.com",
    });
  });

  it("turns alerts off when the key or the sender is missing or blank", () => {
    expect(parseResendConfig(undefined, "avisos@example.com", "info@example.com")).toBeNull();
    expect(parseResendConfig("re_123", undefined, "info@example.com")).toBeNull();
    expect(parseResendConfig("re_123", "   ", "info@example.com")).toBeNull();
  });
});
