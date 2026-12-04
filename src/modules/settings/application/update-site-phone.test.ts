import { describe, expect, it } from "vitest";
import type { SiteSettingsRepository } from "../domain/site-settings-repository";
import { updateSitePhone } from "./update-site-phone";

function fakeRepository(initial = ""): SiteSettingsRepository & { phone: string } {
  return {
    phone: initial,
    async getPhone() {
      return this.phone;
    },
    async setPhone(phone: string) {
      this.phone = phone;
    },
  };
}

describe("updateSitePhone", () => {
  it("stores a valid phone, trimmed", async () => {
    const repository = fakeRepository();

    expect(await updateSitePhone(" +34 922 123 456 ", repository)).toEqual({ status: "saved", phone: "+34 922 123 456" });
    expect(repository.phone).toBe("+34 922 123 456");
  });

  it("clears the phone when the value is empty", async () => {
    const repository = fakeRepository("+34 922 123 456");

    expect(await updateSitePhone("", repository)).toEqual({ status: "saved", phone: "" });
    expect(repository.phone).toBe("");
  });

  it("rejects an invalid phone without storing it", async () => {
    const repository = fakeRepository("+34 922 123 456");

    expect(await updateSitePhone("llámame", repository)).toEqual({ status: "invalid", error: "invalid" });
    expect(repository.phone).toBe("+34 922 123 456");
  });
});
