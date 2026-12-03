import { describe, expect, it } from "vitest";
import { blogHref, formatPostDate, parseBlogSearch } from "./blog";

describe("parseBlogSearch", () => {
  it("reads topic, text and page with Spanish parameter names and topic slugs", () => {
    expect(parseBlogSearch("es", { tema: "ayudas", q: " nave ", pagina: "2" })).toEqual({
      category: "Ayudas",
      query: "nave",
      page: 2,
    });
  });

  it("reads English parameter names and topic slugs", () => {
    expect(parseBlogSearch("en", { topic: "grants", q: "shed", page: "3" })).toEqual({
      category: "Ayudas",
      query: "shed",
      page: 3,
    });
    expect(parseBlogSearch("en", { tema: "ayudas", pagina: "2" })).toEqual({ category: undefined, query: undefined, page: 1 });
  });

  it("accepts old capitalised topics", () => {
    expect(parseBlogSearch("es", { tema: "Ayudas" }).category).toBe("Ayudas");
  });

  it("ignores unknown topics, empty text and invalid pages", () => {
    expect(parseBlogSearch("es", { tema: "Todos", q: "", pagina: "-1" })).toEqual({
      category: undefined,
      query: undefined,
      page: 1,
    });
    expect(parseBlogSearch("es", { pagina: ["abc", "2"] }).page).toBe(1);
  });

  it.each(["es", "en"] as const)("round-trips with blogHref in %s", (locale) => {
    const href = blogHref(locale, { category: "Catastro", query: "segregación", page: 3 });
    const params = Object.fromEntries(new URL(href, "https://example.test").searchParams);
    expect(parseBlogSearch(locale, params)).toEqual({ category: "Catastro", query: "segregación", page: 3 });
  });
});

describe("blogHref", () => {
  it("omits defaults and uses each locale's blog path and parameter names", () => {
    expect(blogHref("es")).toBe("/es/blog");
    expect(blogHref("en", { page: 1 })).toBe("/en/blog");
    expect(blogHref("es", { category: "Ayudas", page: 2 })).toBe("/es/blog?tema=ayudas&pagina=2");
    expect(blogHref("en", { category: "Ayudas", page: 2 })).toBe("/en/blog?topic=grants&page=2");
  });
});

describe("formatPostDate", () => {
  it("formats in each language using the Canary Islands time zone", () => {
    expect(formatPostDate("es", "2026-10-31T23:30:00Z")).toBe("31 de octubre de 2026");
    expect(formatPostDate("en", "2026-10-31T23:30:00Z")).toBe("31 October 2026");
  });
});
