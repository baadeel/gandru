import type { ReactNode } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { phoneHref, site, whatsappHref } from "@/content/site";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const icons = {
  phone: (
    <svg {...iconProps}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  ),
  whatsapp: (
    // Outline WhatsApp mark (chat bubble + handset) drawn in the same stroke style as the other icons.
    <svg {...iconProps}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path
        transform="translate(7.2 7.2) scale(0.4)"
        vectorEffect="non-scaling-stroke"
        strokeWidth={1.6}
        d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
      />
    </svg>
  ),
  email: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  hours: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
};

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

export function ContactAside() {
  return (
    <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-7">
      <div className="flex flex-col gap-3 rounded-card bg-surface-sand p-7">
        <h2 className="text-2xl font-bold">¿Prefieres llamar?</h2>
        <ul className="flex flex-col">
          <ContactRow icon={icons.phone} label="Teléfono" value={site.phone} href={phoneHref()} />
          <ContactRow icon={icons.whatsapp} label="WhatsApp" value="Escríbeme un mensaje" href={whatsappHref()} />
          <ContactRow icon={icons.email} label="Email" value={site.email} href={`mailto:${site.email}`} />
          <ContactRow icon={icons.hours} label="Horario" value={site.hours} />
        </ul>
      </div>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-[21px] font-bold">Dónde trabajo</h2>
        <span className="text-ink-muted">En toda la isla de Tenerife, del norte al sur.</span>
        <ImagePlaceholder className="h-60">[Mapa de Tenerife con la zona de trabajo]</ImagePlaceholder>
      </div>
    </aside>
  );
}
