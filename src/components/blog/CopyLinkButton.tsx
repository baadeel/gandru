"use client";

import { useState } from "react";
import { CheckIcon, LinkIcon } from "@/components/ui/icons";

type CopyLinkButtonProps = {
  url: string;
  /** "Copiar enlace" / "Enlace copiado" in the page's language. */
  labels: { copy: string; copied: string };
  className?: string;
};

/** Copies `url` to the clipboard; the icon turns into a check and a live region announces it. */
export function CopyLinkButton({ url, labels, className }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={labels.copy}
      title={copied ? labels.copied : labels.copy}
      className={className}
      data-copied={copied || undefined}
    >
      {copied ? <CheckIcon size={19} className="text-success" /> : <LinkIcon size={19} />}
      <span aria-live="polite" className="sr-only">
        {copied ? labels.copied : ""}
      </span>
    </button>
  );
}
