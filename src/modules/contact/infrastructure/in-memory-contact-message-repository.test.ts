import { describe, expect, it } from "vitest";
import type { ContactMessage } from "../domain/contact-message";
import { InMemoryContactMessageRepository } from "./in-memory-contact-message-repository";

function makeMessage(id: string, receivedAt: string): ContactMessage {
  return { id, receivedAt, name: `Persona ${id}`, phone: "600000000", workType: "Legalización", message: "Hola" };
}

describe("InMemoryContactMessageRepository", () => {
  it("lists every stored message, newest first", async () => {
    const repository = new InMemoryContactMessageRepository();
    await repository.save(makeMessage("a", "2026-12-01T09:00:00.000Z"));
    await repository.save(makeMessage("b", "2026-12-03T09:00:00.000Z"));
    await repository.save(makeMessage("c", "2026-12-02T09:00:00.000Z"));

    expect((await repository.listAll()).map((message) => message.id)).toEqual(["b", "c", "a"]);
  });

  it("deletes a message by id and ignores unknown ids", async () => {
    const repository = new InMemoryContactMessageRepository();
    await repository.save(makeMessage("a", "2026-12-01T09:00:00.000Z"));
    await repository.save(makeMessage("b", "2026-12-02T09:00:00.000Z"));

    await repository.delete("a");
    await repository.delete("missing");

    expect((await repository.listAll()).map((message) => message.id)).toEqual(["b"]);
  });

  it("returns copies, so callers cannot change stored messages", async () => {
    const repository = new InMemoryContactMessageRepository();
    await repository.save(makeMessage("a", "2026-12-01T09:00:00.000Z"));

    const [listed] = await repository.listAll();
    listed.name = "Cambiado";

    expect((await repository.listAll())[0].name).toBe("Persona a");
  });
});
