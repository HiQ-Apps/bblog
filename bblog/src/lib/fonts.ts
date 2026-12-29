// The typefaces the site is set in, the same three as rosymelon. look.ts says
// which does which job.
//
// Each block is written out in full on purpose: the tool that loads these reads
// the settings exactly as typed, so they cannot be shared or shortened.
import { Cormorant, Literata, Archivo } from "next/font/google";

// The name and headlines.
const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
});

// The text of an article. Only fetched by pages that use it.
const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});

// Menus, buttons and small print.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

/** Goes on the page's outermost element, so any of them can be named from there down. */
export const fontVariables = [cormorant, literata, archivo]
  .map((font) => font.variable)
  .join(" ");
