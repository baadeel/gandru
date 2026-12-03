import { describe, expect, it } from "vitest";
import { POST_FORM_LIMITS, validatePostForm, type PostFormInput } from "./post-form";

const imageSources = ["/images/bancales-anaga.jpg", "/images/racimo-platanos.jpg"];
const options = { imageSources, today: "2026-11-21" };

function input(overrides: Partial<PostFormInput> = {}): PostFormInput {
  return {
    title: "¿Cómo legalizar un almacén agrícola?",
    slug: "",
    excerpt: "Lo que necesitas saber antes de empezar.",
    body: "## Apartado\n\nTexto del artículo.",
    category: "Legalizaciones",
    publishedOn: "2026-11-02",
    coverImageSrc: "/images/bancales-anaga.jpg",
    coverImageAlt: "Bancales de Anaga",
    seoTitle: "",
    seoDescription: "",
    locale: "es",
    intent: "draft",
    ...overrides,
  };
}

describe("validatePostForm", () => {
  it("returns the post fields, generating the slug from the title", () => {
    const result = validatePostForm(input(), options);

    expect(result).toEqual({
      kind: "valid",
      value: {
        title: "¿Cómo legalizar un almacén agrícola?",
        slug: "como-legalizar-un-almacen-agricola",
        excerpt: "Lo que necesitas saber antes de empezar.",
        body: [
          { type: "heading", level: 2, text: "Apartado" },
          { type: "paragraph", text: "Texto del artículo." },
        ],
        category: "Legalizaciones",
        publishedOn: "2026-11-02",
        coverImage: { src: "/images/bancales-anaga.jpg", alt: "Bancales de Anaga" },
        locale: "es",
        status: "draft",
      },
    });
  });

  it("keeps the chosen language and rejects an unknown one", () => {
    const english = validatePostForm(input({ locale: "en" }), options);
    const unknown = validatePostForm(input({ locale: "fr" }), options);

    expect(english.kind === "valid" && english.value.locale).toBe("en");
    expect(unknown.kind === "invalid" && unknown.fieldErrors.locale).toBeTruthy();
  });

  it("normalizes a slug typed as an article address", () => {
    const result = validatePostForm(input({ slug: "/blog/Almacén-Agrícola" }), options);

    expect(result.kind === "valid" && result.value.slug).toBe("almacen-agricola");
  });

  it("publishes with the publish intent and keeps optional search fields", () => {
    const result = validatePostForm(
      input({ intent: "publish", seoTitle: " Legalizar un almacén ", seoDescription: "Guía rápida." }),
      options,
    );

    expect(result.kind).toBe("valid");
    if (result.kind === "valid") {
      expect(result.value.status).toBe("published");
      expect(result.value.seoTitle).toBe("Legalizar un almacén");
      expect(result.value.seoDescription).toBe("Guía rápida.");
    }
  });

  it("defaults the date to today", () => {
    const result = validatePostForm(input({ publishedOn: "" }), options);

    expect(result.kind === "valid" && result.value.publishedOn).toBe("2026-11-21");
  });

  it("reports every missing required field", () => {
    const result = validatePostForm(
      { title: " ", excerpt: "", body: "", category: "", coverImageSrc: "", coverImageAlt: "", locale: "" },
      options,
    );

    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual([
        "body",
        "category",
        "coverImageAlt",
        "coverImageSrc",
        "excerpt",
        "locale",
        "title",
      ]);
    }
  });

  it("rejects an unknown category, an invalid date and images outside the library", () => {
    const result = validatePostForm(
      input({
        category: "Otra",
        publishedOn: "2026-02-30",
        coverImageSrc: "https://example.com/a.jpg",
        body: "![Foto](/images/otra.jpg)",
      }),
      options,
    );

    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual(["body", "category", "coverImageSrc", "publishedOn"]);
    }
  });

  it("requires a description for images inside the text", () => {
    const result = validatePostForm(input({ body: "![](/images/racimo-platanos.jpg)" }), options);

    expect(result.kind === "invalid" && result.fieldErrors.body).toBeTruthy();
  });

  it("reports a slug error when the title has no usable characters", () => {
    const result = validatePostForm(input({ title: "¿?" }), options);

    expect(result.kind === "invalid" && result.fieldErrors.slug).toBeTruthy();
  });

  it("enforces maximum lengths", () => {
    const result = validatePostForm(
      input({
        title: "t".repeat(POST_FORM_LIMITS.title + 1),
        excerpt: "e".repeat(POST_FORM_LIMITS.excerpt + 1),
        seoTitle: "s".repeat(POST_FORM_LIMITS.seoTitle + 1),
        seoDescription: "d".repeat(POST_FORM_LIMITS.seoDescription + 1),
      }),
      options,
    );

    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(Object.keys(result.fieldErrors).sort()).toEqual(["excerpt", "seoDescription", "seoTitle", "title"]);
    }
  });
});
