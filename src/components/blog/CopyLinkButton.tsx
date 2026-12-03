"use client";

import { useState } from "react";
import { CheckIcon, LinkIcon } from "@/components/ui/icons";

/** Copies `url` to the clipboard; the icon turns into a check and a live region announces it. */
export function CopyLinkButton({ url, className }: { url: string; className?: string }) {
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
      aria-label="Copiar enlace"
      title={copied ? "Enlace copiado" : "Copiar enlace"}
      className={className}
      data-copied={copied || undefined}
    >
      {copied ? <CheckIcon size={19} className="text-success" /> : <LinkIcon size={19} />}
      <span aria-live="polite" className="sr-only">
        {copied ? "Enlace copiado" : ""}
      </span>
    </button>
  );
}
