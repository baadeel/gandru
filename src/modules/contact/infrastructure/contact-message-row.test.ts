import { describe, expect, it } from "vitest";
import type { ContactMessage } from "../domain/contact-message";
import { contactMessageFromRow, contactMessageToRow, type ContactMessageRow } from "./contact-message-row";

const row: ContactMessageRow = {
  id: "m1",
  received_at: "2026-12-04T10:15:00+00:00",
  name: "Ana",
  phone: "+34 600 000 000",
  email: null,
  municipality: "La Laguna",
  work_type: "Legalización",
  message: "Quiero legalizar un almacén.",
};

const message: ContactMessage = {
  id: "m1",
  receivedAt: "2026-12-04T10:15:00.000Z",
  name: "Ana",
  phone: "+34 600 000 000",
  municipality: "La Laguna",
  workType: "Legalización",
  message: "Quiero legalizar un almacén.",
};

describe("contactMessageFromRow", () => {
  it("maps columns to the domain message, dropping null optional fields", () => {
    const mapped = contactMessageFromRow(row);
    expect(mapped).toEqual(message);
    expect(mapped).not.toHaveProperty("email");
  });

  it("keeps the email when present", () => {
    expect(contactMessageFromRow({ ...row, email: "ana@example.com" }).email).toBe("ana@example.com");
  });
});

describe("contactMessageToRow", () => {
  it("maps the domain message to columns, with absent optional fields as null", () => {
    expect(contactMessageToRow(message)).toEqual({ ...row, received_at: "2026-12-04T10:15:00.000Z" });
  });

  it("round-trips through contactMessageFromRow", () => {
    const full: ContactMessage = { ...message, email: "ana@example.com" };
    expect(contactMessageFromRow(contactMessageToRow(full))).toEqual(full);
  });
});
