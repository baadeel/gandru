import { CopyLinkButton } from "./CopyLinkButton";

const itemClass =
  "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-border bg-transparent px-4 font-semibold text-accent no-underline hover:bg-accent-soft hover:text-accent";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const encodedUrl = encodeURIComponent(url);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1.5 text-ink-muted">Compartir</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={itemClass}
      >
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={itemClass}
      >
        Facebook
      </a>
      <CopyLinkButton url={url} className={itemClass} />
    </div>
  );
}
