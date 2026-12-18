import { afterEach, describe, expect, it, vi } from "vitest";
import type { ContactMessage, ContactMessageInput } from "../domain/contact-message";
import type { ContactMessageNotifier } from "../domain/contact-message-notifier";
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

class RecordingNotifier implements ContactMessageNotifier {
  readonly notified: ContactMessage[] = [];
  /** Messages already in the repository when `notify` ran. */
  storedAtNotify: ContactMessage[][] = [];

  constructor(private readonly repository: InMemoryContactMessageRepository) {}

  async notify(message: ContactMessage): Promise<void> {
    this.storedAtNotify.push(this.repository.messages());
    this.notified.push(message);
  }
}

function setup() {
  const repository = new InMemoryContactMessageRepository();
  const notifier = new RecordingNotifier(repository);
  const deps = {
    repository,
    notifier,
    workTypes: ["no-lo-se"],
    generateId: () => "msg-1",
    now: () => new Date("2026-11-21T10:00:00.000Z"),
  };
  return { repository, notifier, deps };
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

  describe("notification", () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("notifies once with the stored message, after saving it", async () => {
      const { repository, notifier, deps } = setup();

      await submitContactMessage(valid, deps);

      expect(notifier.notified).toEqual(repository.messages());
      expect(notifier.notified).toHaveLength(1);
      expect(notifier.storedAtNotify).toEqual([repository.messages()]);
    });

    it("does not notify for invalid input", async () => {
      const { notifier, deps } = setup();

      await submitContactMessage({ ...valid, name: "" }, deps);

      expect(notifier.notified).toEqual([]);
    });

    it("does not notify for a honeypot submission", async () => {
      const { notifier, deps } = setup();

      await submitContactMessage({ ...valid, website: "bot" }, deps);

      expect(notifier.notified).toEqual([]);
    });

    it("still answers sent when the notifier fails, logging no personal data", async () => {
      const { repository, deps } = setup();
      const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
      const failing: ContactMessageNotifier = { notify: () => Promise.reject(new Error("Resend is down for ana@example.com")) };

      const result = await submitContactMessage(valid, { ...deps, notifier: failing });

      expect(result).toEqual({ status: "sent", id: "msg-1" });
      expect(repository.messages()).toHaveLength(1);
      expect(errorLog).toHaveBeenCalledTimes(1);
      const logged = errorLog.mock.calls.flat().map(String).join(" ");
      expect(logged).toContain("msg-1");
      for (const personal of ["Ana", "600 123 456", "ana@example.com", "estudio previo"]) {
        expect(logged).not.toContain(personal);
      }
    });
  });
});
