import type { PostBlock } from "./post";

/**
 * Plain-text syntax for editing a post body in the panel, one block per line
 * (paragraph lines join until a blank line):
 *
 * - `## Apartado`, `### Subapartado`
 * - `- punto` (list), `+ idea` ("En resumen" box)
 * - `![descripción](/images/foto.jpg) pie de foto`
 * - `! Título: texto` (highlighted note)
 */
export const DEFAULT_NOTE_TITLE = "A tener en cuenta";

const IMAGE_LINE = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*(.*)$/;

type ItemsBlock = Extract<PostBlock, { type: "list" | "summary" }>;

export function parsePostBody(text: string): PostBlock[] {
  const blocks: PostBlock[] = [];
  let paragraph: string[] = [];
  let items: ItemsBlock | null = null;

  const flush = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
    items = null;
  };

  const addItem = (type: ItemsBlock["type"], item: string) => {
    if (items?.type === type) {
      items.items.push(item);
      return;
    }
    flush();
    const block: ItemsBlock = { type, items: [item] };
    blocks.push(block);
    items = block;
  };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    const image = IMAGE_LINE.exec(line);

    if (!line) {
      flush();
    } else if (line.startsWith("### ") || line.startsWith("## ")) {
      flush();
      const level = line.startsWith("### ") ? 3 : 2;
      blocks.push({ type: "heading", level, text: line.slice(level + 1).trim() });
    } else if (line.startsWith("- ")) {
      addItem("list", line.slice(2).trim());
    } else if (line.startsWith("+ ")) {
      addItem("summary", line.slice(2).trim());
    } else if (image) {
      flush();
      const [, alt, src, caption] = image;
      blocks.push({ type: "image", image: { src, alt: alt.trim() }, ...(caption && { caption }) });
    } else if (line.startsWith("! ")) {
      flush();
      const content = line.slice(2).trim();
      const separator = content.indexOf(":");
      blocks.push(
        separator > 0
          ? { type: "note", title: content.slice(0, separator).trim(), text: content.slice(separator + 1).trim() }
          : { type: "note", title: DEFAULT_NOTE_TITLE, text: content },
      );
    } else {
      if (items) {
        flush();
      }
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

function formatBlock(block: PostBlock): string {
  switch (block.type) {
    case "summary":
      return block.items.map((item) => `+ ${item}`).join("\n");
    case "list":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "heading":
      return `${"#".repeat(block.level)} ${block.text}`;
    case "paragraph":
      return block.text;
    case "image":
      return `![${block.image.alt}](${block.image.src})${block.caption ? ` ${block.caption}` : ""}`;
    case "note":
      return `! ${block.title}: ${block.text}`;
  }
}

/** Inverse of {@link parsePostBody}: blocks separated by blank lines. */
export function formatPostBody(blocks: PostBlock[]): string {
  return blocks.map(formatBlock).join("\n\n");
}
