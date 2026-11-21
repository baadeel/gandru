import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Panel del blog", template: "%s · Panel del blog" },
  robots: { index: false, follow: false },
};

/** The panel renders per request (dev switch, editable data): opt it out of static shell validation. */
export const instant = false;

export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return children;
}
