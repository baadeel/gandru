import { describe, expect, it } from "vitest";
import type { Post } from "../domain/post";
import { isUniqueViolation, postFromRow, postToRow, type PostRow } from "./post-row";

const row: PostRow = {
  id: "p1",
  slug: "legalizar-almacen",
  locale: "es",
  translation_key: "almacen",
  title: "Legalizar un almacén",
  excerpt: "Entradilla",
  body: [{ type: "paragraph", text: "Texto" }],
  category: "Legalizaciones",
  cover_image: { src: "/images/bancales-anaga.jpg", alt: "Bancales" },
  author: "[Nombre]",
  published_at: "2026-10-01T09:00:00+00:00",
  reading_minutes: 2,
  status: "published",
  seo_title: null,
  seo_description: null,
};

const post: Post = {
  id: "p1",
  slug: "legalizar-almacen",
  locale: "es",
  translationKey: "almacen",
  title: "Legalizar un almacén",
  excerpt: "Entradilla",
  body: [{ type: "paragraph", text: "Texto" }],
  category: "Legalizaciones",
  coverImage: { src: "/images/bancales-anaga.jpg", alt: "Bancales" },
  author: "[Nombre]",
  publishedAt: "2026-10-01T09:00:00.000Z",
  readingMinutes: 2,
  status: "published",
};

describe("postFromRow", () => {
  it("maps snake_case columns to the domain post and normalizes the timestamp to ISO UTC", () => {
    expect(postFromRow(row)).toEqual(post);
  });

  it("turns null SEO fields into absent ones and keeps set ones", () => {
    const mapped = postFromRow({ ...row, seo_title: "Título SEO", seo_description: null });
    expect(mapped.seoTitle).toBe("Título SEO");
    expect(mapped).not.toHaveProperty("seoDescription");
  });

  it("converts timestamps in other offsets to the same instant", () => {
    expect(postFromRow({ ...row, published_at: "2026-10-01 10:00:00+01" }).publishedAt).toBe("2026-10-01T09:00:00.000Z");
  });

  it("rejects rows the domain cannot represent", () => {
    expect(() => postFromRow({ ...row, category: "Otra" })).toThrow();
    expect(() => postFromRow({ ...row, locale: "fr" })).toThrow();
    expect(() => postFromRow({ ...row, status: "archived" })).toThrow();
    expect(() => postFromRow({ ...row, body: "texto" })).toThrow();
    expect(() => postFromRow({ ...row, cover_image: null })).toThrow();
    expect(() => postFromRow({ ...row, published_at: "not a date" })).toThrow();
  });
});

describe("postToRow", () => {
  it("maps the domain post to columns, with absent SEO fields as null", () => {
    expect(postToRow(post)).toEqual({ ...row, published_at: "2026-10-01T09:00:00.000Z" });
  });

  it("round-trips through postFromRow", () => {
    const withSeo: Post = { ...post, seoTitle: "SEO", seoDescription: "Descripción" };
    expect(postFromRow(postToRow(withSeo))).toEqual(withSeo);
  });
});

describe("isUniqueViolation", () => {
  it("recognizes a unique violation on the named constraint", () => {
    const error = { code: "23505", message: 'duplicate key value violates unique constraint "posts_locale_slug_key"' };
    expect(isUniqueViolation(error, "posts_locale_slug_key")).toBe(true);
  });

  it("ignores other errors and other constraints", () => {
    expect(isUniqueViolation({ code: "23505", message: 'violates unique constraint "posts_pkey"' }, "posts_locale_slug_key")).toBe(false);
    expect(isUniqueViolation({ code: "42501", message: "posts_locale_slug_key" }, "posts_locale_slug_key")).toBe(false);
    expect(isUniqueViolation(null, "posts_locale_slug_key")).toBe(false);
  });
});
