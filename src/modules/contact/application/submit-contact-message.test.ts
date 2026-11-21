import { describe, expect, it } from "vitest";
import type { ContactMessageInput } from "../domain/contact-message";
import { InMemoryContactMessageRepository } from "../infrastructure/in-memory-contact-message-repository";
import { submitContactMessage } from "./submit-contact-message";

const valid: ContactMessageInput = {
  name: "Ana Pérez",
  phone: "600 123 456",
  email: "ana@example.com",
  municipality: "",
  workType: "no-lo-se",
  message: "Necesito un estudio previo.",
  privacyAccepted: "on",
  website: "",
};

function setup() {
  const repository = new InMemoryContactMessageRepository();
  const deps = {
    repository,
    workTypes: ["no-lo-se"],
    generateId: () => "msg-1",
    now: () => new Date("2026-11-21T10:00:00.000Z"),
  };
  return { repository, deps };
}

describe("submitContactMessage", () => {
  it("saves a valid message with id and timestamp", async () => {
    const { repository, deps } = setup();

    const result = await submitContactMessage(valid, deps);

    expect(result).toEqual({ status: "sent", id: "msg-1" });
    expect(repository.messages()).toEqual([
      {
        id: "msg-1",
        receivedAt: "2026-11-21T10:00:00.000Z",
        name: "Ana Pérez",
        phone: "600 123 456",
        email: "ana@example.com",
        workType: "no-lo-se",
        message: "Necesito un estudio previo.",
      },
    ]);
  });

  it("returns field errors and saves nothing for invalid input", async () => {
    const { repository, deps } = setup();

    const result = await submitContactMessage({ ...valid, phone: "12", privacyAccepted: undefined }, deps);

    expect(result.status).toBe("invalid");
    if (result.status === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual(["phone", "privacyAccepted"]);
    }
    expect(repository.messages()).toEqual([]);
  });

  it("drops a submission with the honeypot filled without saving it", async () => {
    const { repository, deps } = setup();

    const result = await submitContactMessage({ ...valid, website: "bot" }, deps);

    expect(result).toEqual({ status: "dropped" });
    expect(repository.messages()).toEqual([]);
  });
});
