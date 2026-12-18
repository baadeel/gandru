import type { ReactNode } from "react";
import { ClockIcon, EmailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { phoneHref, site, whatsappHref } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
};

function ContactRow({ icon, label, value, href }: ContactRowProps) {
  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-accent">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-caption font-semibold tracking-wide text-ink-muted uppercase">{label}</span>
        <span className="break-words text-body font-semibold text-ink">{value}</span>
      </span>
    </>
  );

  return (
    <li className="border-t border-border first:border-t-0">
      {href ? (
        <a
          href={href}
          className="-mx-3 flex min-h-16 items-center gap-4 rounded-md px-3 py-2.5 no-underline hover:bg-surface/60"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-h-16 items-center gap-4 py-2.5">{content}</div>
      )}
    </li>
  );
}

/** `phone`: the resolved site phone (`getSitePhone()`). */
export function ContactAside({ locale, dict, phone }: { locale: Locale; dict: Dictionary; phone: string }) {
  const copy = dict.contact.aside;
  return (
    <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-7">
      <div className="flex flex-col gap-3 rounded-card bg-surface-sand p-7">
        <h2 className="text-2xl font-bold">{copy.callHeading}</h2>
        <ul className="flex flex-col">
          <ContactRow icon={<PhoneIcon />} label={copy.phone} value={phone} href={phoneHref(phone)} />
          <ContactRow icon={<WhatsAppIcon />} label={copy.whatsapp} value={copy.whatsappValue} href={whatsappHref(phone)} />
          <ContactRow icon={<EmailIcon />} label={copy.email} value={site.email} href={`mailto:${site.email}`} />
          <ContactRow icon={<ClockIcon />} label={copy.hours} value={site.hours[locale]} />
        </ul>
      </div>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-[21px] font-bold">{copy.areaHeading}</h2>
        <span className="text-ink-muted">{copy.areaText}</span>
      </div>
    </aside>
  );
}
