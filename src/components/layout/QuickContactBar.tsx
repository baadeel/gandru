import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { phoneHref, whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Bar height: 1px top border + 8px + 52px button + 8px, plus the bottom safe area.
 * Shared by the bar and its spacer so the footer's last line is never hidden.
 */
const barHeight = "h-[calc(69px+env(safe-area-inset-bottom))]";

const buttonClass =
  "flex min-h-[52px] items-center justify-center gap-2 rounded-md text-body font-semibold no-underline";

/**
 * Phone-sized contact shortcut pinned to the bottom of public pages (below `lg`), so visitors can call
 * or message without scrolling to the form. Sits under the header (z-30) and its mobile menu panel.
 */
export function QuickContactBar() {
  return (
    <nav
      aria-label="Contacto rápido"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(0_0_0/0.35)] lg:hidden"
    >
      <ul className="grid grid-cols-2 gap-2 px-3 py-2">
        <li>
          <a href={phoneHref()} className={cn(buttonClass, "bg-brand text-on-dark hover:bg-brand-hover hover:text-on-dark active:bg-brand-active")}>
            <PhoneIcon size={20} />
            Llamar
          </a>
        </li>
        <li>
          <a
            href={whatsappHref()}
            className={cn(buttonClass, "border-2 border-accent text-accent hover:bg-accent-soft hover:text-accent active:bg-accent-soft")}
          >
            <WhatsAppIcon size={20} />
            WhatsApp
          </a>
        </li>
      </ul>
    </nav>
  );
}

/** Reserves room at the end of the page for `QuickContactBar` on phones and tablets. */
export function QuickContactSpacer() {
  return <div aria-hidden="true" className={cn(barHeight, "bg-surface-dark lg:hidden")} />;
}
