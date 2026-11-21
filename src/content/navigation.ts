export type NavKey = "servicios" | "proceso" | "quien-soy" | "blog";

export type NavItem = {
  key: NavKey;
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { key: "servicios", label: "Servicios", href: "/#servicios" },
  { key: "proceso", label: "Cómo trabajo", href: "/#proceso" },
  { key: "quien-soy", label: "Quién soy", href: "/quien-soy" },
  { key: "blog", label: "Blog", href: "/blog" },
];

export const primaryCta = {
  label: "Pedir estudio previo",
  href: "/contacto",
} as const;

export const legalLinks = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Cookies", href: "/cookies" },
] as const;
