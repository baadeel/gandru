import { describe, expect, it } from "vitest";
import type { Post } from "../domain/post";
import { InMemoryPostRepository } from "./in-memory-post-repository";

function makePost(overrides: Partial<Post> & Pick<Post, "id">): Post {
  return {
    slug: `post-${overrides.id}`,
    title: `Post ${overrides.id}`,
    excerpt: "Entradilla",
    body: [{ type: "paragraph", text: "Texto" }],
    category: "Legalizaciones",
    coverImage: { src: "/images/bancales-anaga.jpg", alt: "Bancales" },
    author: "[Nombre]",
    publishedAt: "2026-01-01T09:00:00.000Z",
    readingMinutes: 1,
    status: "published",
    ...overrides,
  };
}

const seed: Post[] = [
  makePost({ id: "1", publishedAt: "2026-01-10T09:00:00.000Z", category: "Ayudas" }),
  makePost({ id: "2", publishedAt: "2026-03-05T09:00:00.000Z", category: "Legalizaciones", title: "Legalizar un almacén" }),
  makePost({ id: "3", publishedAt: "2026-02-20T09:00:00.000Z", category: "Catastro" }),
  makePost({ id: "4", publishedAt: "2026-04-01T09:00:00.000Z", status: "draft" }),
  makePost({ id: "5", publishedAt: "2026-01-25T09:00:00.000Z", category: "Legalizaciones", excerpt: "Cómo regularizar una nave agrícola" }),
];

const ids = (posts: Post[]) => posts.map((post) => post.id);

describe("InMemoryPostRepository", () => {
  describe("listPublished", () => {
    it("returns only published posts, newest first", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished();

      expect(ids(result.items)).toEqual(["2", "3", "5", "1"]);
      expect(result.totalItems).toBe(4);
    });

    it("filters by category", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ category: "Legalizaciones" });

      expect(ids(result.items)).toEqual(["2", "5"]);
      expect(result.totalItems).toBe(2);
    });

    it("filters by text in title or excerpt, ignoring case and accents", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(ids((await repository.listPublished({ query: "ALMACEN" })).items)).toEqual(["2"]);
      expect(ids((await repository.listPublished({ query: "nave agricola" })).items)).toEqual(["5"]);
    });

    it("paginates with page metadata", async () => {
      const repository = new InMemoryPostRepository(seed);

      const first = await repository.listPublished({ page: 1, pageSize: 3 });
      const second = await repository.listPublished({ page: 2, pageSize: 3 });

      expect(ids(first.items)).toEqual(["2", "3", "5"]);
      expect(ids(second.items)).toEqual(["1"]);
      expect(second).toMatchObject({ page: 2, pageSize: 3, totalItems: 4, totalPages: 2 });
    });

    it("defaults to page 1 of 6 items and treats invalid pages as page 1", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ page: 0 });

      expect(result).toMatchObject({ page: 1, pageSize: 6, totalPages: 1 });
    });

    it("returns no items for a page past the end", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ page: 5, pageSize: 3 });

      expect(result.items).toEqual([]);
      expect(result.totalPages).toBe(2);
    });
  });

  describe("getBySlug", () => {
    it("returns the published post with that slug", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect((await repository.getBySlug("post-3"))?.id).toBe("3");
    });

    it("returns null for an unknown slug", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(await repository.getBySlug("no-existe")).toBeNull();
    });

    it("returns null for a draft", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(await repository.getBySlug("post-4")).toBeNull();
    });
  });

  describe("listRecent", () => {
    it("returns the newest published posts by publishedAt, up to the limit", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(ids(await repository.listRecent(3))).toEqual(["2", "3", "5"]);
    });
  });

  describe("getById", () => {
    it("returns a post whatever its status", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect((await repository.getById("4"))?.status).toBe("draft");
      expect((await repository.getById("2"))?.slug).toBe("post-2");
    });

    it("returns null for an unknown id", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(await repository.getById("missing")).toBeNull();
    });

    it("returns a copy", async () => {
      const repository = new InMemoryPostRepository(seed);

      const post = await repository.getById("2");
      post!.title = "Cambiado";

      expect((await repository.getById("2"))?.title).toBe("Legalizar un almacén");
    });
  });

  describe("admin operations", () => {
    it("listAll includes drafts, newest first", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(ids(await repository.listAll())).toEqual(["4", "2", "3", "5", "1"]);
    });

    it("save inserts a new post and replaces an existing one by id", async () => {
      const repository = new InMemoryPostRepository(seed);

      await repository.save(makePost({ id: "6", publishedAt: "2026-05-01T09:00:00.000Z" }));
      await repository.save({ ...seed[0], title: "Título nuevo" });

      expect(await repository.getBySlug("post-6")).not.toBeNull();
      expect((await repository.getBySlug("post-1"))?.title).toBe("Título nuevo");
      expect(await repository.listAll()).toHaveLength(6);
    });

    it("save rejects a slug already used by another post", async () => {
      const repository = new InMemoryPostRepository(seed);

      await expect(repository.save(makePost({ id: "7", slug: "post-2" }))).rejects.toThrow(/slug/i);
    });

    it("delete removes the post", async () => {
      const repository = new InMemoryPostRepository(seed);

      await repository.delete("2");

      expect(await repository.getBySlug("post-2")).toBeNull();
      expect(await repository.listAll()).toHaveLength(4);
    });

    it("does not mutate the seed array or returned posts", async () => {
      const repository = new InMemoryPostRepository(seed);

      const [first] = await repository.listRecent(1);
      first.title = "Cambiado";
      await repository.delete("1");

      expect(seed).toHaveLength(5);
      expect((await repository.getBySlug("post-2"))?.title).toBe("Legalizar un almacén");
    });
  });
});
