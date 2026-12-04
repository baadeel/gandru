import { describe, expect, it } from "vitest";
import type { Post } from "../domain/post";
import { SlugInUseError } from "../domain/post-repository";
import { InMemoryPostRepository } from "./in-memory-post-repository";

function makePost(overrides: Partial<Post> & Pick<Post, "id">): Post {
  return {
    slug: `post-${overrides.id}`,
    locale: "es",
    translationKey: `key-${overrides.id}`,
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

      const result = await repository.listPublished({ locale: "es" });

      expect(ids(result.items)).toEqual(["2", "3", "5", "1"]);
      expect(result.totalItems).toBe(4);
    });

    it("filters by category", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ locale: "es", category: "Legalizaciones" });

      expect(ids(result.items)).toEqual(["2", "5"]);
      expect(result.totalItems).toBe(2);
    });

    it("filters by text in title or excerpt, ignoring case and accents", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(ids((await repository.listPublished({ locale: "es", query: "ALMACEN" })).items)).toEqual(["2"]);
      expect(ids((await repository.listPublished({ locale: "es", query: "nave agricola" })).items)).toEqual(["5"]);
    });

    it("paginates with page metadata", async () => {
      const repository = new InMemoryPostRepository(seed);

      const first = await repository.listPublished({ locale: "es", page: 1, pageSize: 3 });
      const second = await repository.listPublished({ locale: "es", page: 2, pageSize: 3 });

      expect(ids(first.items)).toEqual(["2", "3", "5"]);
      expect(ids(second.items)).toEqual(["1"]);
      expect(second).toMatchObject({ page: 2, pageSize: 3, totalItems: 4, totalPages: 2 });
    });

    it("defaults to page 1 of 6 items and treats invalid pages as page 1", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ locale: "es", page: 0 });

      expect(result).toMatchObject({ page: 1, pageSize: 6, totalPages: 1 });
    });

    it("returns no items for a page past the end", async () => {
      const repository = new InMemoryPostRepository(seed);

      const result = await repository.listPublished({ locale: "es", page: 5, pageSize: 3 });

      expect(result.items).toEqual([]);
      expect(result.totalPages).toBe(2);
    });
  });

  describe("getBySlug", () => {
    it("returns the published post with that slug", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect((await repository.getBySlug("es", "post-3"))?.id).toBe("3");
    });

    it("returns null for an unknown slug", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(await repository.getBySlug("es", "no-existe")).toBeNull();
    });

    it("returns null for a draft", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(await repository.getBySlug("es", "post-4")).toBeNull();
    });
  });

  describe("listRecent", () => {
    it("returns the newest published posts by publishedAt, up to the limit", async () => {
      const repository = new InMemoryPostRepository(seed);

      expect(ids(await repository.listRecent("es", 3))).toEqual(["2", "3", "5"]);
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

  describe("per locale", () => {
    const bilingual: Post[] = [
      makePost({ id: "es-1", slug: "legalizar-almacen", translationKey: "almacen", publishedAt: "2026-02-01T09:00:00.000Z" }),
      makePost({ id: "en-1", slug: "legalise-a-shed", locale: "en", translationKey: "almacen", title: "Legalise a shed" }),
      makePost({ id: "es-2", slug: "ayudas", translationKey: "ayudas", publishedAt: "2026-03-01T09:00:00.000Z" }),
      makePost({ id: "en-2", slug: "ayudas", locale: "en", translationKey: "solo-en", publishedAt: "2026-03-02T09:00:00.000Z" }),
      makePost({ id: "en-3", slug: "draft-en", locale: "en", translationKey: "ayudas", status: "draft" }),
    ];

    it("lists, paginates and searches only the posts of the requested locale", async () => {
      const repository = new InMemoryPostRepository(bilingual);

      expect(ids((await repository.listPublished({ locale: "es" })).items)).toEqual(["es-2", "es-1"]);
      expect(ids((await repository.listPublished({ locale: "en" })).items)).toEqual(["en-2", "en-1"]);
      expect(ids((await repository.listPublished({ locale: "en", query: "shed" })).items)).toEqual(["en-1"]);
      expect((await repository.listPublished({ locale: "en", pageSize: 1 })).totalPages).toBe(2);
    });

    it("finds a post by locale and slug, even when another locale uses the same slug", async () => {
      const repository = new InMemoryPostRepository(bilingual);

      expect((await repository.getBySlug("es", "ayudas"))?.id).toBe("es-2");
      expect((await repository.getBySlug("en", "ayudas"))?.id).toBe("en-2");
      expect(await repository.getBySlug("en", "legalizar-almacen")).toBeNull();
    });

    it("lists the recent posts of one locale", async () => {
      const repository = new InMemoryPostRepository(bilingual);

      expect(ids(await repository.listRecent("en", 5))).toEqual(["en-2", "en-1"]);
    });

    it("finds the published translations sharing a key, in locale order", async () => {
      const repository = new InMemoryPostRepository(bilingual);

      expect(ids(await repository.findTranslations("almacen"))).toEqual(["es-1", "en-1"]);
      expect(ids(await repository.findTranslations("ayudas"))).toEqual(["es-2"]);
      expect(await repository.findTranslations("missing")).toEqual([]);
    });

    it("save rejects a slug already used in the same locale only", async () => {
      const repository = new InMemoryPostRepository(bilingual);

      await expect(repository.save(makePost({ id: "es-3", slug: "legalizar-almacen" }))).rejects.toThrow(/slug/i);
      await expect(repository.save(makePost({ id: "en-4", slug: "legalizar-almacen", locale: "en" }))).resolves.toBeUndefined();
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

      expect(await repository.getBySlug("es", "post-6")).not.toBeNull();
      expect((await repository.getBySlug("es", "post-1"))?.title).toBe("Título nuevo");
      expect(await repository.listAll()).toHaveLength(6);
    });

    it("save rejects a slug already used by another post", async () => {
      const repository = new InMemoryPostRepository(seed);

      await expect(repository.save(makePost({ id: "7", slug: "post-2" }))).rejects.toBeInstanceOf(SlugInUseError);
    });

    it("delete removes the post", async () => {
      const repository = new InMemoryPostRepository(seed);

      await repository.delete("2");

      expect(await repository.getBySlug("es", "post-2")).toBeNull();
      expect(await repository.listAll()).toHaveLength(4);
    });

    it("does not mutate the seed array or returned posts", async () => {
      const repository = new InMemoryPostRepository(seed);

      const [first] = await repository.listRecent("es", 1);
      first.title = "Cambiado";
      await repository.delete("1");

      expect(seed).toHaveLength(5);
      expect((await repository.getBySlug("es", "post-2"))?.title).toBe("Legalizar un almacén");
    });
  });
});
