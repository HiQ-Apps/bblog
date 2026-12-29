// The site's look: a typeface for each of four jobs (the site's name, the
// headlines, the text of an article, and the menus and small print), whether
// the name is set in capitals, and how wide the page is. site.config.ts holds
// the choices; this file lists the typefaces there are to choose from.
//
// The three here are the ones rosymelon uses, doing the same jobs.
//
// To add a typeface: load it in src/lib/fonts.ts, then add a line for it below.

type Face = {
  name: string;
  /** What it is called in src/lib/fonts.ts, where it is loaded. */
  css: string;
  /** How heavy headlines are set in it. */
  weight: number;
  /** How heavy the site's name is set in it. */
  nameWeight: number;
  /**
   * Sizes the name so that it runs from one edge of the page to the other:
   * 100 divided by the width of "The Good Standard" in ems, less a hair.
   * `fit` is for ordinary letters and `fitCaps` for capitals. Both were measured
   * in a browser, at the weight and letter spacing used here, so they need
   * measuring again if either changes, or if the site's name does.
   */
  fit: number;
  fitCaps: number;
};

/** The space between the name's letters, in ems. Capitals need room between them. */
const SPACING = -0.025;
const CAPS_SPACING = 0.04;

// prettier-ignore
const faces = {
  cormorant: { name: "Cormorant", css: "--font-cormorant", weight: 500, nameWeight: 400, fit: 13.56, fitCaps: 8.89 },
  literata:  { name: "Literata",  css: "--font-literata",  weight: 500, nameWeight: 400, fit: 11.51, fitCaps: 8.64 },
  archivo:   { name: "Archivo",   css: "--font-archivo",   weight: 500, nameWeight: 500, fit: 11.83, fitCaps: 8.55 },
} satisfies Record<string, Face>;

export type FaceId = keyof typeof faces;

export type Look = {
  name: FaceId;
  headlines: FaceId;
  text: FaceId;
  menus: FaceId;
  /** The name in capital letters. */
  capitals: boolean;
  /** "full": pages run to the edges of the window. "column": they keep to the middle. */
  width: "full" | "column";
};

/**
 * A look as the settings the stylesheet reads. They go on the page's outermost
 * element; src/app/globals.css says what each one does.
 */
export function lookVars(look: Look): Record<string, string> {
  const name: Face = faces[look.name];
  const headlines: Face = faces[look.headlines];
  return {
    "--name-face": `var(${name.css})`,
    "--name-weight": String(name.nameWeight),
    "--name-fit": String(look.capitals ? name.fitCaps : name.fit),
    "--name-spacing": `${look.capitals ? CAPS_SPACING : SPACING}em`,
    "--name-case": look.capitals ? "uppercase" : "none",
    "--display": `var(${headlines.css})`,
    "--display-weight": String(headlines.weight),
    "--reading": `var(${faces[look.text].css})`,
    "--ui": `var(${faces[look.menus].css})`,
  };
}
