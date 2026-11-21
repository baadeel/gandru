import { describe, expect, it } from "vitest";
import { slugify } from "./slug";

describe("slugify", () => {
  it.each([
    ["¿Cómo legalizar un cuarto de aperos?", "como-legalizar-un-cuarto-de-aperos"],
    ["Ayudas PAC 2026: plazos y requisitos", "ayudas-pac-2026-plazos-y-requisitos"],
    ["  Viña   sobre picón  ", "vina-sobre-picon"],
    ["/blog/mi-articulo/", "blog-mi-articulo"],
    ["!!!", ""],
  ])("slugify(%j) → %j", (text, slug) => {
    expect(slugify(text)).toBe(slug);
  });

  it("caps the length without leaving a trailing dash", () => {
    const slug = slugify(`${"a".repeat(79)} bcd`);

    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug.endsWith("-")).toBe(false);
  });
});
