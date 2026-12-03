import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/**
 * Public pages: each page renders its own header variant; the footer and the phone-sized floating
 * WhatsApp button are shared (the panel lives outside this group, so it gets neither).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
