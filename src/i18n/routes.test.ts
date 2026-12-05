import { describe, expect, it } from "vitest";
import { alternates, href, internalPath, matchPublicPath, sectionHref } from "./routes";

describe("href", () => {
  it("builds locale-prefixed paths with translated segments", () => {
    expect(href("es", "home")).toBe("/es");
    expect(href("en", "home")).toBe("/en");
    expect(href("es", "about")).toBe("/es/quienes-somos");
    expect(href("en", "about")).toBe("/en/about");
    expect(href("es", "contact")).toBe("/es/contacto");
    expect(href("en", "legalNotice")).toBe("/en/legal-notice");
    expect(href("es", "services")).toBe("/es/servicios");
    expect(href("en", "services")).toBe("/en/services");
  });

  it("fills and encodes the slug", () => {
    expect(href("es", "service", { slug: "ayudas-y-subvenciones" })).toBe("/es/servicios/ayudas-y-subvenciones");
    expect(href("en", "service", { slug: "grants-and-subsidies" })).toBe("/en/services/grants-and-subsidies");
    expect(href("en", "post", { slug: "a b" })).toBe("/en/blog/a%20b");
  });

  it("links to home sections with per-locale anchors", () => {
    expect(sectionHref("es", "services")).toBe("/es#servicios");
    expect(sectionHref("en", "process")).toBe("/en#process");
  });
});

describe("alternates", () => {
  it("lists every locale for routes without parameters", () => {
    expect(alternates("contact")).toEqual({ es: "/es/contacto", en: "/en/contact" });
    expect(alternates("services")).toEqual({ es: "/es/servicios", en: "/en/services" });
  });

  it("lists only the locales with parameters for slug routes", () => {
    expect(alternates("post", { es: { slug: "articulo" } })).toEqual({ es: "/es/blog/articulo" });
    expect(alternates("service", { es: { slug: "ayudas" }, en: { slug: "grants" } })).toEqual({
      es: "/es/servicios/ayudas",
      en: "/en/services/grants",
    });
  });
});

describe("matchPublicPath", () => {
  it("matches localized paths and returns the route, locale and slug", () => {
    expect(matchPublicPath("/es")).toEqual({ locale: "es", route: "home", slug: undefined });
    expect(matchPublicPath("/en/about")).toEqual({ locale: "en", route: "about", slug: undefined });
    expect(matchPublicPath("/es/servicios/ayudas")).toEqual({ locale: "es", route: "service", slug: "ayudas" });
    expect(matchPublicPath("/es/servicios")).toEqual({ locale: "es", route: "services", slug: undefined });
    expect(matchPublicPath("/en/services")).toEqual({ locale: "en", route: "services", slug: undefined });
    expect(matchPublicPath("/en/blog/my-post")).toEqual({ locale: "en", route: "post", slug: "my-post" });
    expect(matchPublicPath("/es/blog/caf%C3%A9")).toEqual({ locale: "es", route: "post", slug: "café" });
  });

  it("rejects segments of another locale, unknown paths and bad encodings", () => {
    expect(matchPublicPath("/en/servicios/ayudas")).toBeNull();
    expect(matchPublicPath("/es/services/ayudas")).toBeNull();
    expect(matchPublicPath("/en/quienes-somos")).toBeNull();
    expect(matchPublicPath("/es/services")).toBeNull();
    expect(matchPublicPath("/en/servicios")).toBeNull();
    expect(matchPublicPath("/fr")).toBeNull();
    expect(matchPublicPath("/es/blog/a/b")).toBeNull();
    expect(matchPublicPath("/es/servicios/%E0")).toBeNull();
    expect(matchPublicPath("/")).toBeNull();
  });
});

describe("internalPath", () => {
  it("maps public routes to the app folders", () => {
    expect(internalPath({ locale: "es", route: "service", slug: "ayudas" })).toBe("/es/services/ayudas");
    expect(internalPath({ locale: "es", route: "about" })).toBe("/es/about");
    expect(internalPath({ locale: "es", route: "services" })).toBe("/es/services");
    expect(internalPath({ locale: "en", route: "home" })).toBe("/en");
  });
});
