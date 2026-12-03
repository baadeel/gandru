import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Public pages: each page renders its own header variant; the footer and the phone-sized floating
 * WhatsApp button are shared (the panel has its own root layout, so it gets neither).
 */
export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return (
    <>
      {children}
      <SiteFooter locale={locale} />
      <WhatsAppButton label={dict.footer.whatsappLabel} />
    </>
  );
}
