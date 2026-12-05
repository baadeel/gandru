import { describe, expect, it } from "vitest";
import { preferredLocale, routeRequest, type RoutingContext } from "./request-routing";

const context: RoutingContext = {
  acceptLanguage: null,
  panelEnabled: false,
  isKnownSlug: (route, locale, slug) =>
    route !== "service" || (locale === "es" ? slug === "ayudas" : slug === "grants"),
};

const route = (pathname: string, overrides: Partial<RoutingContext> = {}) =>
  routeRequest(pathname, { ...context, ...overrides });

describe("routeRequest", () => {
  it("redirects / to the preferred locale with a temporary redirect", () => {
    expect(route("/")).toEqual({ type: "redirect", pathname: "/es", status: 307 });
    expect(route("/", { acceptLanguage: "en-GB,en;q=0.9,es;q=0.5" })).toEqual({
      type: "redirect",
      pathname: "/en",
      status: 307,
    });
  });

  it("permanently redirects legacy unprefixed URLs to Spanish", () => {
    expect(route("/servicios/ayudas")).toEqual({ type: "redirect", pathname: "/es/servicios/ayudas", status: 308 });
    expect(route("/blog")).toEqual({ type: "redirect", pathname: "/es/blog", status: 308 });
    expect(route("/servicios")).toEqual({ type: "redirect", pathname: "/es/servicios", status: 308 });
    expect(route("/quienes-somos", { acceptLanguage: "en" })).toEqual({
      type: "redirect",
      pathname: "/es/quienes-somos",
      status: 308,
    });
  });

  it("serves Spanish paths from the app folders and English ones as they are", () => {
    expect(route("/es/servicios/ayudas")).toEqual({ type: "rewrite", pathname: "/es/services/ayudas" });
    expect(route("/es/contacto")).toEqual({ type: "rewrite", pathname: "/es/contact" });
    expect(route("/es/servicios")).toEqual({ type: "rewrite", pathname: "/es/services" });
    expect(route("/en/services")).toEqual({ type: "next" });
    expect(route("/es/blog/cualquier-cosa")).toEqual({ type: "next" });
    expect(route("/en/services/grants")).toEqual({ type: "next" });
    expect(route("/en")).toEqual({ type: "next" });
  });

  it("answers 404 for unknown locales, foreign segments, unknown service slugs and unknown paths", () => {
    expect(route("/fr")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/en/servicios/ayudas")).toEqual({ type: "notFound", locale: "en" });
    expect(route("/es/services/ayudas")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/es/services")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/en/servicios")).toEqual({ type: "notFound", locale: "en" });
    expect(route("/en/services/ayudas")).toEqual({ type: "notFound", locale: "en" });
    expect(route("/servicios/no-existe")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/no-existe")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/en/a/b/c")).toEqual({ type: "notFound", locale: "en" });
  });

  it("keeps the panel unprefixed and gated by its switch", () => {
    expect(route("/admin")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/admin/abc")).toEqual({ type: "notFound", locale: "es" });
    expect(route("/admin", { panelEnabled: true })).toEqual({ type: "next" });
    expect(route("/admin/nuevo", { panelEnabled: true })).toEqual({ type: "next" });
    expect(route("/panelx", { panelEnabled: true })).toEqual({ type: "notFound", locale: "es" });
  });
});

describe("preferredLocale", () => {
  it("picks the supported language with the highest weight", () => {
    expect(preferredLocale("fr-FR,fr;q=0.9,en;q=0.8,es;q=0.7")).toBe("en");
    expect(preferredLocale("en;q=0.4,es-ES;q=0.8")).toBe("es");
    expect(preferredLocale("de")).toBe("es");
    expect(preferredLocale(null)).toBe("es");
  });
});
