import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";

/** Fonts shared by both root layouts (public site and blog panel). */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

/** Classes for `<html>`: font variables plus the shared base classes. */
export const htmlClassName = `${bricolage.variable} ${sourceSans.variable} h-full antialiased`;
