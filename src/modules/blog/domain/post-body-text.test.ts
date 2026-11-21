import { describe, expect, it } from "vitest";
import { seedPosts } from "@/content/posts";
import type { PostBlock } from "./post";
import { formatPostBody, parsePostBody } from "./post-body-text";

describe("parsePostBody", () => {
  it("parses every block syntax", () => {
    const text = [
      "+ Idea 1",
      "+ Idea 2",
      "",
      "## Apartado",
      "### Subapartado",
      "Primera línea",
      "segunda línea.",
      "",
      "- Uno",
      "- Dos",
      "![Bancales de Anaga](/images/bancales-anaga.jpg) Pie de foto",
      "! A tener en cuenta: Matiz importante.",
    ].join("\n");

    expect(parsePostBody(text)).toEqual<PostBlock[]>([
      { type: "summary", items: ["Idea 1", "Idea 2"] },
      { type: "heading", level: 2, text: "Apartado" },
      { type: "heading", level: 3, text: "Subapartado" },
      { type: "paragraph", text: "Primera línea segunda línea." },
      { type: "list", items: ["Uno", "Dos"] },
      {
        type: "image",
        image: { src: "/images/bancales-anaga.jpg", alt: "Bancales de Anaga" },
        caption: "Pie de foto",
      },
      { type: "note", title: "A tener en cuenta", text: "Matiz importante." },
    ]);
  });

  it("separates paragraphs on blank lines and ignores surrounding whitespace", () => {
    expect(parsePostBody("\r\n  Uno  \r\n\r\n\r\nDos\n")).toEqual([
      { type: "paragraph", text: "Uno" },
      { type: "paragraph", text: "Dos" },
    ]);
  });

  it("omits the caption when an image has none and gives a note without title a default one", () => {
    expect(parsePostBody("![Alt](/images/a.jpg)\n\n! Solo texto")).toEqual([
      { type: "image", image: { src: "/images/a.jpg", alt: "Alt" } },
      { type: "note", title: "A tener en cuenta", text: "Solo texto" },
    ]);
  });

  it("returns no blocks for empty text", () => {
    expect(parsePostBody("  \n \n")).toEqual([]);
  });
});

describe("formatPostBody", () => {
  it("round-trips the seed article body", () => {
    const body = seedPosts[0].body;

    expect(parsePostBody(formatPostBody(body))).toEqual(body);
  });

  it("writes one block per paragraph separated by blank lines", () => {
    expect(
      formatPostBody([
        { type: "heading", level: 2, text: "Apartado" },
        { type: "paragraph", text: "Texto" },
        { type: "list", items: ["a", "b"] },
      ]),
    ).toBe("## Apartado\n\nTexto\n\n- a\n- b");
  });
});
