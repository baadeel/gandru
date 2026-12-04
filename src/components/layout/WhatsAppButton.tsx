import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappHref } from "@/content/site";

/**
 * Floating WhatsApp shortcut pinned to the bottom-right of public pages below `lg`, so visitors can
 * message without scrolling to the form. `z-20`: under the header (`z-30`), whose full-screen mobile
 * menu therefore covers it while open.
 */
export function WhatsAppButton({ label, phone }: { label: string; phone: string }) {
  return (
    <a
      href={whatsappHref(phone)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 inline-flex size-14 items-center justify-center rounded-full bg-brand text-on-dark no-underline shadow-[0_8px_24px_-8px_rgb(0_0_0/0.45)] hover:bg-brand-hover hover:text-on-dark active:bg-brand-active lg:hidden"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
