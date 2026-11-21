import { describe, expect, it } from "vitest";
import { blogHref, formatPostDate, parseBlogSearch } from "./blog";

describe("parseBlogSearch", () => {
  it("reads topic, text and page", () => {
    expect(parseBlogSearch({ tema: "Ayudas", q: " nave ", pagina: "2" })).toEqual({
      category: "Ayudas",
      query: "nave",
      page: 2,
    });
  });

  it("ignores unknown topics, empty text and invalid pages", () => {
    expect(parseBlogSearch({ tema: "Todos", q: "", pagina: "-1" })).toEqual({
      category: undefined,
      query: undefined,
      page: 1,
    });
    expect(parseBlogSearch({ pagina: ["abc", "2"] }).page).toBe(1);
  });

  it("round-trips with blogHref", () => {
    const href = blogHref({ category: "Catastro", query: "segregación", page: 3 });
    const params = Object.fromEntries(new URL(href, "https://example.test").searchParams);
    expect(parseBlogSearch(params)).toEqual({ category: "Catastro", query: "segregación", page: 3 });
  });
});

describe("blogHref", () => {
  it("omits defaults", () => {
    expect(blogHref()).toBe("/blog");
    expect(blogHref({ page: 1 })).toBe("/blog");
  });
});

describe("formatPostDate", () => {
  it("formats in Spanish using the Canary Islands time zone", () => {
    expect(formatPostDate("2026-10-31T23:30:00Z")).toBe("31 de octubre de 2026");
  });
});
