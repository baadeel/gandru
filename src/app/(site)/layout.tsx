import { SiteFooter } from "@/components/layout/SiteFooter";

/** Public pages: each page renders its own header variant; the footer is shared. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
