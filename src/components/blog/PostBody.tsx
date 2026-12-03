import Image from "next/image";
import type { PostBlock } from "@/modules/blog";

/** Renders structured article blocks as plain-text elements (no raw HTML). */
function Block({ block, summaryHeading }: { block: PostBlock; summaryHeading: string }) {
  switch (block.type) {
    case "summary":
      return (
        <aside aria-label={summaryHeading} className="flex flex-col gap-2.5 rounded-card bg-surface-sand px-[26px] py-6">
          <strong className="font-display text-xl">{summaryHeading}</strong>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {block.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </aside>
      );
    case "heading":
      return block.level === 2 ? (
        <h2 className="mt-7 text-[28px] leading-[1.2] font-extrabold tracking-[-0.01em]">{block.text}</h2>
      ) : (
        <h3 className="mt-3 text-[22px] font-bold">{block.text}</h3>
      );
    case "paragraph":
      return <p>{block.text}</p>;
    case "list":
      return (
        <ul className="flex list-disc flex-col gap-1.5 pl-[22px]">
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="my-3 flex flex-col gap-2">
          <span className="relative block h-[240px] overflow-hidden rounded-card sm:h-[340px]">
            <Image src={block.image.src} alt={block.image.alt} fill sizes="(min-width: 760px) 680px, 100vw" className="object-cover" />
          </span>
          {block.caption && <figcaption className="text-meta text-ink-muted">{block.caption}</figcaption>}
        </figure>
      );
    case "note":
      return (
        <aside className="flex flex-col gap-2 rounded-card border-2 border-accent px-[22px] py-5">
          <strong className="font-display text-lead text-accent">{block.title}</strong>
          <span>{block.text}</span>
        </aside>
      );
  }
}

export function PostBody({ blocks, summaryHeading }: { blocks: PostBlock[]; summaryHeading: string }) {
  return (
    <>
      {blocks.map((block, index) => (
        <Block key={index} block={block} summaryHeading={summaryHeading} />
      ))}
    </>
  );
}
