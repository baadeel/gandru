import { describe, expect, it } from "vitest";
import { estimateReadingMinutes, isPostCategory } from "./post";

describe("estimateReadingMinutes", () => {
  it("is at least one minute", () => {
    expect(estimateReadingMinutes([{ type: "paragraph", text: "Hola" }])).toBe(1);
  });

  it("rounds up at 200 words per minute across all text blocks", () => {
    const words = (n: number) => Array.from({ length: n }, () => "palabra").join(" ");
    expect(
      estimateReadingMinutes([
        { type: "heading", level: 2, text: words(100) },
        { type: "list", items: [words(150), words(151)] },
      ]),
    ).toBe(3);
  });
});

describe("isPostCategory", () => {
  it("accepts known categories only", () => {
    expect(isPostCategory("Catastro")).toBe(true);
    expect(isPostCategory("catastro")).toBe(false);
    expect(isPostCategory(undefined)).toBe(false);
  });
});
