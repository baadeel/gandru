import { QuickContactBar, QuickContactSpacer } from "@/components/layout/QuickContactBar";
import { SiteFooter } from "@/components/layout/SiteFooter";

/**
 * Public pages: each page renders its own header variant; the footer and the phone-sized quick contact
 * bar are shared (the panel lives outside this group, so it gets neither).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <SiteFooter />
      <QuickContactSpacer />
      <QuickContactBar />
    </>
  );
}
