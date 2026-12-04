import { describe, expect, it } from "vitest";
import type { Post } from "../domain/post";
import { SlugInUseError } from "../domain/post-repository";
import { InMemoryPostRepository } from "../infrastructure/in-memory-post-repository";
import type { PostFormInput } from "./post-form";
import { savePost } from "./save-post";

const existing: Post = {
  id: "p1",
  slug: "legalizar-almacen",
  locale: "es",
  translationKey: "almacen",
  title: "Legalizar un almacén",
  excerpt: "Entradilla",
  body: [{ type: "paragraph", text: "Texto" }],
  category: "Legalizaciones",
  coverImage: { src: "/images/bancales-anaga.jpg", alt: "Bancales" },
  author: "Autor original",
  publishedAt: "2026-10-01T09:00:00.000Z",
  readingMinutes: 1,
  status: "published",
};

const form: PostFormInput = {
  title: "Ayudas para regadío",
  excerpt: "Qué ayudas hay.",
  body: "Texto nuevo.",
  category: "Ayudas",
  publishedOn: "2026-11-20",
  coverImageSrc: "/images/bancales-anaga.jpg",
  coverImageAlt: "Bancales de Anaga",
  locale: "es",
  intent: "draft",
};

const english: Post = {
  ...existing,
  id: "p2",
  slug: "legalise-a-shed",
  locale: "en",
  translationKey: "shed",
  title: "Legalise a shed",
};

function setup(seed: Post[] = [existing]) {
  const repository = new InMemoryPostRepository(seed);
  const deps = {
    repository,
    imageSources: ["/images/bancales-anaga.jpg"],
    today: "2026-11-21",
    author: "[Nombre]",
    generateId: () => "new-id",
  };
  return { repository, deps };
}

describe("savePost", () => {
  it("creates a draft with a generated id, slug, author and reading time", async () => {
    const { repository, deps } = setup();

    const result = await savePost(form, deps);

    expect(result.status).toBe("saved");
    const saved = await repository.getById("new-id");
    expect(saved).toMatchObject({
      id: "new-id",
      slug: "ayudas-para-regadio",
      locale: "es",
      translationKey: "new-id",
      status: "draft",
      author: "[Nombre]",
      publishedAt: "2026-11-20T12:00:00.000Z",
      readingMinutes: 1,
    });
  });

  it("updates an existing post, keeping its author and its time when the day is unchanged", async () => {
    const { repository, deps } = setup();

    const result = await savePost(
      { ...form, id: "p1", slug: "legalizar-almacen", publishedOn: "2026-10-01", intent: "publish" },
      deps,
    );

    expect(result).toMatchObject({ status: "saved", previousSlug: "legalizar-almacen" });
    expect(await repository.getById("p1")).toMatchObject({
      title: "Ayudas para regadío",
      author: "Autor original",
      publishedAt: "2026-10-01T09:00:00.000Z",
      status: "published",
    });
  });

  it("surfaces a slug used by another post as a field error and saves nothing", async () => {
    const { repository, deps } = setup();

    const result = await savePost({ ...form, slug: "legalizar-almacen" }, deps);

    expect(result.status).toBe("invalid");
    expect(result.status === "invalid" && result.fieldErrors.slug).toBeTruthy();
    expect(await repository.listAll()).toHaveLength(1);
  });

  it("surfaces a slug taken between the check and the save (storage conflict) as a field error", async () => {
    const { repository, deps } = setup();
    repository.save = async () => {
      throw new SlugInUseError("ayudas-para-regadio");
    };

    const result = await savePost(form, deps);

    expect(result).toEqual({
      status: "invalid",
      fieldErrors: { slug: "Ya hay otro artículo con esta dirección en este idioma. Elige otra." },
    });
  });

  it("returns field errors for invalid input without saving", async () => {
    const { repository, deps } = setup();

    const result = await savePost({ ...form, title: "" }, deps);

    expect(result.status === "invalid" && result.fieldErrors.title).toBeTruthy();
    expect(await repository.listAll()).toHaveLength(1);
  });

  it("reports an unknown id as not found", async () => {
    const { deps } = setup();

    expect(await savePost({ ...form, id: "missing" }, deps)).toEqual({ status: "not_found" });
  });

  describe("languages and translations", () => {
    it("allows the same slug in another language", async () => {
      const { repository, deps } = setup();

      const result = await savePost({ ...form, slug: "legalizar-almacen", locale: "en", intent: "publish" }, deps);

      expect(result.status).toBe("saved");
      expect(await repository.getBySlug("en", "legalizar-almacen")).not.toBeNull();
    });

    it("links a new post to a post of the other language by sharing its translation key", async () => {
      const { repository, deps } = setup([existing]);

      const result = await savePost({ ...form, locale: "en", translationOf: "p1", intent: "publish" }, deps);

      expect(result.status).toBe("saved");
      expect(await repository.getById("new-id")).toMatchObject({ locale: "en", translationKey: "almacen" });
      expect((await repository.findTranslations("almacen")).map((post) => post.id)).toEqual(["p1", "new-id"]);
    });

    it("keeps the link when an edited post still points at the same translation", async () => {
      const linked: Post = { ...english, translationKey: "almacen" };
      const { repository, deps } = setup([existing, linked]);

      await savePost({ ...form, id: "p2", locale: "en", slug: "legalise-a-shed", translationOf: "p1" }, deps);

      expect((await repository.getById("p2"))?.translationKey).toBe("almacen");
    });

    it("gives a post its own key again when the link is removed", async () => {
      const linked: Post = { ...english, translationKey: "almacen" };
      const { repository, deps } = setup([existing, linked]);

      await savePost({ ...form, id: "p2", locale: "en", slug: "legalise-a-shed", translationOf: "" }, deps);

      expect((await repository.getById("p2"))?.translationKey).toBe("p2");
    });

    it("rejects a translation in the same language or an unknown post", async () => {
      const { repository, deps } = setup([existing, english]);

      const sameLanguage = await savePost({ ...form, translationOf: "p1" }, deps);
      const unknown = await savePost({ ...form, translationOf: "missing" }, deps);

      expect(sameLanguage.status === "invalid" && sameLanguage.fieldErrors.translationOf).toBeTruthy();
      expect(unknown.status === "invalid" && unknown.fieldErrors.translationOf).toBeTruthy();
      expect(await repository.listAll()).toHaveLength(2);
    });

    it("rejects a post that already has a translation in this language", async () => {
      const linked: Post = { ...english, translationKey: "almacen" };
      const { deps } = setup([existing, linked]);

      const result = await savePost({ ...form, locale: "en", slug: "other-shed", translationOf: "p1" }, deps);

      expect(result.status === "invalid" && result.fieldErrors.translationOf).toBeTruthy();
    });
  });
});
