import { FacebookIcon, WhatsAppIcon } from "@/components/ui/icons";
import { CopyLinkButton } from "./CopyLinkButton";

/**
 * Quiet round icon buttons: muted until hovered, so sharing stays available without
 * competing with the article. Each one carries its own accessible name.
 */
export const shareIconClass =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-transparent text-ink-muted no-underline transition-colors duration-150 ease-out-strong motion-reduce:transition-none hover:border-accent hover:bg-accent-soft hover:text-accent";

type ShareLinksProps = {
  url: string;
  title: string;
  labels: { share: string; whatsapp: string; facebook: string; copy: string; copied: string };
};

export function ShareLinks({ url, title, labels }: ShareLinksProps) {
  const encodedUrl = encodeURIComponent(url);
  return (
    <div className="flex items-center gap-2">
      <span id="compartir" className="mr-1 text-meta font-semibold tracking-wide text-ink-muted uppercase">
        {labels.share}
      </span>
      <ul aria-labelledby="compartir" className="m-0 flex list-none gap-2 p-0">
        <li>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.whatsapp}
            title="WhatsApp"
            className={shareIconClass}
          >
            <WhatsAppIcon size={19} />
          </a>
        </li>
        <li>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.facebook}
            title="Facebook"
            className={shareIconClass}
          >
            <FacebookIcon size={19} />
          </a>
        </li>
        <li>
          <CopyLinkButton url={url} labels={{ copy: labels.copy, copied: labels.copied }} className={shareIconClass} />
        </li>
      </ul>
    </div>
  );
}
