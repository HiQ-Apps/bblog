// The looks the site can wear.
//
// A look is a typeface for each of four jobs (the site's name, the headlines,
// the text of an article, and the menus and small print), whether the name is
// set in capitals, and how wide the page is. site.config.ts holds the look
// visitors see. On your own computer, the "Try a look" button in the corner of
// every page tries any of the others without changing the site.

export type Job = "name" | "headlines" | "text" | "menus";
export type Kind = "serif" | "sans" | "hand" | "typewriter";

export type Face = {
  name: string;
  /** What it is called in src/lib/fonts.ts, where it is loaded. */
  css: string;
  kind: Kind;
  /** The jobs it suits. Handwriting, for one, is only offered for the name. */
  jobs: readonly Job[];
  /** How heavy the name and headlines are set in it. */
  weight: number;
  /**
   * Sizes the name so that it runs from one edge of the page to the other:
   * 100 divided by the width of "The Good Standard" in ems, less a hair.
   * `fit` is for ordinary letters and `fitCaps` for capitals. Both were measured
   * in a browser, at the weight and letter spacing given here, so they need
   * measuring again if either changes, or if the site's name does. A typeface
   * without `fitCaps` is not offered in capitals.
   */
  fit: number;
  fitCaps?: number;
  /** Space added between the name's letters, in ems, when it is not in capitals. */
  spacing?: number;
  /**
   * For typefaces that redraw themselves at large sizes: the size the name is
   * drawn for, so that its width stays the same at every size.
   */
  opsz?: number;
  /** The height of the name's line, for handwriting that reaches far above and below it. */
  leading?: number;
  /** Extra space between the name's words, in ems, for handwriting that runs them together. It counts towards `fit`. */
  wordGap?: number;
};

const every = ["name", "headlines", "text", "menus"] as const;
const titles = ["name", "headlines"] as const;
const titlesAndMenus = ["name", "headlines", "menus"] as const;
const nameOnly = ["name"] as const;

/** The name's letter spacing in ordinary letters, unless a typeface says otherwise. */
const SPACING = -0.025;
/** Capitals need room between them. */
const CAPS_SPACING = 0.05;

// prettier-ignore
export const faces = {
  // Serifs that also suit long reading
  newsreader:         { name: "Newsreader",           css: "--font-newsreader",       kind: "serif", jobs: every,  weight: 400, fit: 11.76, fitCaps: 8.16, opsz: 72 },
  literata:           { name: "Literata",             css: "--font-literata",         kind: "serif", jobs: every,  weight: 400, fit: 11.3, fitCaps: 8.19 },
  "source-serif":     { name: "Source Serif",         css: "--font-source-serif",     kind: "serif", jobs: every,  weight: 400, fit: 11.51, fitCaps: 8.56 },
  spectral:           { name: "Spectral",             css: "--font-spectral",         kind: "serif", jobs: every,  weight: 500, fit: 11.98, fitCaps: 8.08 },
  crimson:            { name: "Crimson Pro",          css: "--font-crimson",          kind: "serif", jobs: every,  weight: 500, fit: 13.43, fitCaps: 9.65 },
  garamond:           { name: "EB Garamond",          css: "--font-garamond",         kind: "serif", jobs: every,  weight: 500, fit: 13.35, fitCaps: 8.46 },
  baskerville:        { name: "Libre Baskerville",    css: "--font-baskerville",      kind: "serif", jobs: every,  weight: 400, fit: 10.24, fitCaps: 7.22 },
  caslon:             { name: "Libre Caslon Text",    css: "--font-caslon-text",      kind: "serif", jobs: every,  weight: 400, fit: 11.13, fitCaps: 7.76 },
  "old-standard":     { name: "Old Standard",         css: "--font-old-standard",     kind: "serif", jobs: every,  weight: 400, fit: 12.35, fitCaps: 8.15 },
  lora:               { name: "Lora",                 css: "--font-lora-text",        kind: "serif", jobs: every,  weight: 500, fit: 11.46, fitCaps: 8.44 },
  fraunces:           { name: "Fraunces",             css: "--font-fraunces",         kind: "serif", jobs: every,  weight: 400, fit: 14.02, fitCaps: 9.17, opsz: 144 },
  bitter:             { name: "Bitter",               css: "--font-bitter",           kind: "serif", jobs: every,  weight: 500, fit: 11.69, fitCaps: 8.74 },

  // Serifs for the name and headlines
  cormorant:          { name: "Cormorant Garamond",   css: "--font-cormorant",        kind: "serif", jobs: titles, weight: 500, fit: 13.48, fitCaps: 8.72 },
  bodoni:             { name: "Bodoni Moda",          css: "--font-bodoni",           kind: "serif", jobs: titles, weight: 400, fit: 11.88, fitCaps: 8.65, opsz: 96 },
  playfair:           { name: "Playfair Display",     css: "--font-playfair-display", kind: "serif", jobs: titles, weight: 500, fit: 11.92, fitCaps: 8.67 },
  "dm-serif":         { name: "DM Serif Display",     css: "--font-dm-serif",         kind: "serif", jobs: titles, weight: 400, fit: 12.26, fitCaps: 9.39 },
  "instrument-serif": { name: "Instrument Serif",     css: "--font-instrument-serif", kind: "serif", jobs: titles, weight: 400, fit: 16.1, fitCaps: 11.7 },
  "caslon-display":   { name: "Libre Caslon Display", css: "--font-caslon-display",   kind: "serif", jobs: titles, weight: 400, fit: 14.14, fitCaps: 8.77 },
  prata:              { name: "Prata",                css: "--font-prata",            kind: "serif", jobs: titles, weight: 400, fit: 10.92, fitCaps: 7.72 },
  gloock:             { name: "Gloock",               css: "--font-gloock",           kind: "serif", jobs: titles, weight: 400, fit: 11.51, fitCaps: 8.28 },
  abril:              { name: "Abril Fatface",        css: "--font-abril",            kind: "serif", jobs: titles, weight: 400, fit: 11.65, fitCaps: 8.64 },
  "young-serif":      { name: "Young Serif",          css: "--font-young-serif",      kind: "serif", jobs: titles, weight: 400, fit: 10.69, fitCaps: 7.65 },
  caprasimo:          { name: "Caprasimo",            css: "--font-caprasimo",        kind: "serif", jobs: titles, weight: 400, fit: 10.59, fitCaps: 7.8 },
  marcellus:          { name: "Marcellus",            css: "--font-marcellus",        kind: "serif", jobs: titles, weight: 400, fit: 11.72, fitCaps: 8.77 },
  forum:              { name: "Forum",                css: "--font-forum",            kind: "serif", jobs: titles, weight: 400, fit: 13.45, fitCaps: 9.86 },
  italiana:           { name: "Italiana",             css: "--font-italiana",         kind: "serif", jobs: titles, weight: 400, fit: 12.58, fitCaps: 9.73 },
  cinzel:             { name: "Cinzel",               css: "--font-cinzel",           kind: "serif", jobs: nameOnly, weight: 500, fit: 8.96, fitCaps: 8.11, spacing: 0.02 },

  // Sans serifs
  hanken:             { name: "Hanken Grotesk",       css: "--font-hanken",           kind: "sans",  jobs: every,  weight: 500, fit: 11.93, fitCaps: 9.02 },
  "dm-sans":          { name: "DM Sans",              css: "--font-dm-sans",          kind: "sans",  jobs: every,  weight: 500, fit: 11.34, fitCaps: 8.87 },
  instrument:         { name: "Instrument Sans",      css: "--font-instrument",       kind: "sans",  jobs: every,  weight: 500, fit: 11.47, fitCaps: 8.48 },
  figtree:            { name: "Figtree",              css: "--font-figtree",          kind: "sans",  jobs: every,  weight: 600, fit: 11.82, fitCaps: 8.65 },
  manrope:            { name: "Manrope",              css: "--font-manrope",          kind: "sans",  jobs: every,  weight: 600, fit: 11.35, fitCaps: 8.85 },
  franklin:           { name: "Libre Franklin",       css: "--font-franklin",         kind: "sans",  jobs: every,  weight: 600, fit: 11.34, fitCaps: 8.34 },
  "work-sans":        { name: "Work Sans",            css: "--font-work-sans",        kind: "sans",  jobs: every,  weight: 500, fit: 10.97, fitCaps: 8.53 },
  archivo:            { name: "Archivo",              css: "--font-archivo",          kind: "sans",  jobs: every,  weight: 600, fit: 11.64, fitCaps: 8.43 },
  karla:              { name: "Karla",                css: "--font-karla",            kind: "sans",  jobs: every,  weight: 500, fit: 11.82, fitCaps: 9.34 },
  jost:               { name: "Jost",                 css: "--font-jost",             kind: "sans",  jobs: every,  weight: 400, fit: 12.61, fitCaps: 9 },
  montserrat:         { name: "Montserrat",           css: "--font-montserrat",       kind: "sans",  jobs: every,  weight: 600, fit: 10.45, fitCaps: 7.92 },
  poppins:            { name: "Poppins",              css: "--font-poppins-text",     kind: "sans",  jobs: every,  weight: 500, fit: 10.6, fitCaps: 8.66 },
  raleway:            { name: "Raleway",              css: "--font-raleway",          kind: "sans",  jobs: every,  weight: 500, fit: 11.44, fitCaps: 8.63 },
  nunito:             { name: "Nunito",               css: "--font-nunito",           kind: "sans",  jobs: every,  weight: 700, fit: 11.44, fitCaps: 8.31 },
  quicksand:          { name: "Quicksand",            css: "--font-quicksand",        kind: "sans",  jobs: every,  weight: 600, fit: 11.16, fitCaps: 8.68 },
  bricolage:          { name: "Bricolage Grotesque",  css: "--font-bricolage",        kind: "sans",  jobs: every,  weight: 600, fit: 11.23, fitCaps: 8.81 },
  josefin:            { name: "Josefin Sans",         css: "--font-josefin",          kind: "sans",  jobs: titlesAndMenus, weight: 400, fit: 11.67, fitCaps: 8.21 },
  outfit:             { name: "Outfit",               css: "--font-outfit",           kind: "sans",  jobs: titlesAndMenus, weight: 500, fit: 11.91, fitCaps: 8.67 },
  tenor:              { name: "Tenor Sans",           css: "--font-tenor",            kind: "sans",  jobs: titlesAndMenus, weight: 400, fit: 11.04, fitCaps: 7.87 },
  syne:               { name: "Syne",                 css: "--font-syne",             kind: "sans",  jobs: titlesAndMenus, weight: 600, fit: 10.46, fitCaps: 7.84 },
  oswald:             { name: "Oswald",               css: "--font-oswald",           kind: "sans",  jobs: titlesAndMenus, weight: 500, fit: 14.54, fitCaps: 10.93 },

  // Typewriter and handwriting
  courier:            { name: "Courier Prime",        css: "--font-courier",          kind: "typewriter", jobs: every, weight: 400, fit: 9.77, fitCaps: 9.06, spacing: 0 },
  sacramento:         { name: "Sacramento",           css: "--font-sacramento",       kind: "hand",  jobs: nameOnly, weight: 400, fit: 14.02, spacing: 0 },
  parisienne:         { name: "Parisienne",           css: "--font-parisienne",       kind: "hand",  jobs: nameOnly, weight: 400, fit: 12.89, spacing: 0 },
  homemade:           { name: "Homemade Apple",       css: "--font-homemade",         kind: "hand",  jobs: nameOnly, weight: 400, fit: 9.08, spacing: 0, leading: 1.45, wordGap: 0.25 },
  caveat:             { name: "Caveat",               css: "--font-caveat",           kind: "hand",  jobs: nameOnly, weight: 600, fit: 14.98, spacing: 0 },
  amatic:             { name: "Amatic SC",            css: "--font-amatic",           kind: "hand",  jobs: nameOnly, weight: 700, fit: 17.7, fitCaps: 16.05, spacing: 0.02 },
} satisfies Record<string, Face>;

export type FaceId = keyof typeof faces;

/** One typeface, by the word site.config.ts uses for it. */
export const face = (id: FaceId): Face => faces[id];

/** Every typeface, in the order they are listed above. */
export const faceList: (Face & { id: FaceId })[] = (Object.keys(faces) as FaceId[]).map(
  (id) => ({ id, ...face(id) }),
);

export const pageWidths = [
  { id: "full", name: "Full width", note: "Pages run to the edges of the window." },
  { id: "column", name: "Column", note: "Pages keep to a column in the middle of the window." },
] as const;

export type PageWidthId = (typeof pageWidths)[number]["id"];

export type Look = {
  name: FaceId;
  headlines: FaceId;
  text: FaceId;
  menus: FaceId;
  /** The name in capital letters. */
  capitals: boolean;
  width: PageWidthId;
};

type ReadyLook = {
  id: string;
  title: string;
  note: string;
  name: FaceId;
  headlines: FaceId;
  text: FaceId;
  menus: FaceId;
  capitals?: boolean;
};

/** Looks put together ahead of time, for the "Try a look" button to step through. */
// prettier-ignore
export const readyLooks: { title: string; looks: ReadyLook[] }[] = [
  {
    title: "Bookish",
    looks: [
      { id: "editorial",  title: "Editorial",  name: "newsreader", headlines: "newsreader", text: "newsreader", menus: "hanken", note: "A magazine's reading serif beside a plain sans." },
      { id: "paperback",  title: "Paperback",  name: "literata", headlines: "literata", text: "literata", menus: "figtree", note: "Sturdy and friendly, made for long reading." },
      { id: "classic",    title: "Classic",    name: "baskerville", headlines: "baskerville", text: "baskerville", menus: "franklin", note: "Bookish and steady." },
      { id: "journal",    title: "Journal",    name: "spectral", headlines: "spectral", text: "spectral", menus: "karla", note: "Thin and crisp, like a printed journal." },
      { id: "library",    title: "Library",    name: "crimson", headlines: "crimson", text: "crimson", menus: "work-sans", note: "An old book face, light on the page." },
      { id: "broadsheet", title: "Broadsheet", name: "playfair", headlines: "playfair", text: "source-serif", menus: "franklin", note: "Newspaper headlines with strong thick and thin strokes." },
      { id: "periodical", title: "Periodical", name: "caslon-display", headlines: "caslon-display", text: "caslon", menus: "hanken", note: "The classic of fashion and literary magazines." },
      { id: "almanac",    title: "Almanac",    name: "old-standard", headlines: "old-standard", text: "old-standard", menus: "jost", note: "Like a science book from a hundred years ago." },
    ],
  },
  {
    title: "Warm",
    looks: [
      { id: "soft",     title: "Soft",     name: "fraunces", headlines: "fraunces", text: "fraunces", menus: "dm-sans", note: "Rounder and warmer, a little playful." },
      { id: "earthy",   title: "Earthy",   name: "bitter", headlines: "bitter", text: "bitter", menus: "work-sans", note: "Sturdy slab letters, like a field guide." },
      { id: "friendly", title: "Friendly", name: "young-serif", headlines: "young-serif", text: "nunito", menus: "nunito", note: "A chunky serif over a rounded sans." },
      { id: "bold",     title: "Bold",     name: "dm-serif", headlines: "dm-serif", text: "dm-sans", menus: "dm-sans", note: "Big, sure headlines over a clean sans." },
      { id: "retro",    title: "Retro",    name: "caprasimo", headlines: "caprasimo", text: "dm-sans", menus: "dm-sans", note: "Fat, soft letters from a seventies cookbook." },
      { id: "calm",     title: "Calm",     name: "lora", headlines: "lora", text: "lora", menus: "quicksand", note: "Brush-like curves with round, light menus." },
      { id: "ink",      title: "Ink",      name: "gloock", headlines: "gloock", text: "source-serif", menus: "instrument", note: "Dark, sharp headlines with a lot of ink." },
    ],
  },
  {
    title: "Fine",
    looks: [
      { id: "rosymelon",  title: "Rosymelon",  name: "cormorant", headlines: "cormorant", text: "literata", menus: "archivo", note: "The same three typefaces as rosymelon." },
      { id: "fashion",    title: "Fashion",    name: "cormorant", headlines: "cormorant", text: "garamond", menus: "jost", note: "Fine, tall letters with a lot of air." },
      { id: "luxe",       title: "Luxe",       name: "bodoni", headlines: "bodoni", text: "lora", menus: "jost", note: "Sharp thick and thin strokes, glossy." },
      { id: "atelier",    title: "Atelier",    name: "instrument-serif", headlines: "instrument-serif", text: "instrument", menus: "instrument", note: "A narrow, fine serif over a crisp sans." },
      { id: "hairline",   title: "Hairline",   name: "italiana", headlines: "italiana", text: "garamond", menus: "jost", note: "The thinnest strokes of the lot." },
      { id: "apothecary", title: "Apothecary", name: "marcellus", headlines: "marcellus", text: "spectral", menus: "jost", capitals: true, note: "Carved Roman letters, like an old chemist's label." },
      { id: "villa",      title: "Villa",      name: "forum", headlines: "forum", text: "lora", menus: "montserrat", note: "Wide classical letters, calm." },
      { id: "boutique",   title: "Boutique",   name: "prata", headlines: "prata", text: "hanken", menus: "hanken", note: "One sharp display serif, everything else plain." },
      { id: "cover",      title: "Cover",      name: "abril", headlines: "playfair", text: "source-serif", menus: "franklin", note: "A heavy cover line over newspaper serifs." },
      { id: "engraved",   title: "Engraved",   name: "cinzel", headlines: "cormorant", text: "garamond", menus: "jost", note: "The name in capitals cut in stone." },
    ],
  },
  {
    title: "No serif",
    looks: [
      { id: "modern",   title: "Modern",   name: "instrument", headlines: "instrument", text: "instrument", menus: "instrument", note: "Clean, like a skincare label." },
      { id: "label",    title: "Label",    name: "jost", headlines: "jost", text: "jost", menus: "jost", capitals: true, note: "One geometric sans, the name in spaced capitals." },
      { id: "spa",      title: "Spa",      name: "tenor", headlines: "tenor", text: "figtree", menus: "figtree", capitals: true, note: "Wide, calm capitals." },
      { id: "fresh",    title: "Fresh",    name: "bricolage", headlines: "bricolage", text: "figtree", menus: "figtree", note: "A sans with some character." },
      { id: "plain",    title: "Plain",    name: "archivo", headlines: "archivo", text: "archivo", menus: "archivo", note: "Strong and plain-spoken." },
      { id: "gentle",   title: "Gentle",   name: "quicksand", headlines: "quicksand", text: "nunito", menus: "nunito", note: "Round all over." },
      { id: "cheerful", title: "Cheerful", name: "poppins", headlines: "poppins", text: "lora", menus: "poppins", note: "Round geometric headlines over a warm serif." },
      { id: "studio",   title: "Studio",   name: "montserrat", headlines: "montserrat", text: "source-serif", menus: "montserrat", capitals: true, note: "Wide, sure capitals with a serif for reading." },
      { id: "airy",     title: "Airy",     name: "raleway", headlines: "raleway", text: "lora", menus: "raleway", capitals: true, note: "Thin and open." },
      { id: "deco",     title: "Deco",     name: "josefin", headlines: "josefin", text: "lora", menus: "josefin", capitals: true, note: "The geometry of the 1920s." },
      { id: "poster",   title: "Poster",   name: "oswald", headlines: "oswald", text: "work-sans", menus: "work-sans", capitals: true, note: "Tall, tight capitals. Loud." },
      { id: "arty",     title: "Arty",     name: "syne", headlines: "syne", text: "manrope", menus: "manrope", note: "Wide letters, a little like a gallery." },
    ],
  },
  {
    title: "A name written by hand, or typed",
    looks: [
      { id: "signature",   title: "Signature",   name: "sacramento", headlines: "cormorant", text: "garamond", menus: "jost", note: "A signed name over fine serifs." },
      { id: "notebook",    title: "Notebook",    name: "homemade", headlines: "newsreader", text: "newsreader", menus: "hanken", note: "As if written across the top of a notebook." },
      { id: "paris",       title: "Paris",       name: "parisienne", headlines: "playfair", text: "lora", menus: "jost", note: "A flourished script, like a café window." },
      { id: "market",      title: "Market",      name: "amatic", headlines: "bitter", text: "bitter", menus: "work-sans", note: "Hand-drawn capitals from a market chalkboard." },
      { id: "postcard",    title: "Postcard",    name: "caveat", headlines: "lora", text: "lora", menus: "quicksand", note: "A quick handwritten note." },
      { id: "typewriter",  title: "Typewriter",  name: "courier", headlines: "courier", text: "courier", menus: "courier", note: "Typed from start to finish." },
      { id: "field-notes", title: "Field notes", name: "courier", headlines: "literata", text: "literata", menus: "courier", note: "A typed name and labels, with a bookish text." },
    ],
  },
];

/** Whether a typeface is offered in capitals for the name. */
export const takesCapitals = (id: FaceId): boolean => face(id).fitCaps !== undefined;

/** Whether a look's name is set in capitals. */
export const inCapitals = (look: Pick<Look, "name" | "capitals">): boolean =>
  look.capitals && takesCapitals(look.name);

/**
 * A look as the settings the stylesheet reads. They go on the page's outermost
 * element; src/app/globals.css says what each one does.
 */
export function lookVars(look: Look): Record<string, string> {
  const name = face(look.name);
  const headlines = face(look.headlines);
  const capitals = inCapitals(look);
  return {
    "--name-face": `var(${name.css})`,
    "--name-weight": String(name.weight),
    "--name-fit": String(capitals ? name.fitCaps : name.fit),
    "--name-spacing": `${capitals ? CAPS_SPACING : (name.spacing ?? SPACING)}em`,
    "--name-case": capitals ? "uppercase" : "none",
    "--name-opsz": String(name.opsz ?? 72),
    "--name-leading": String(name.leading ?? 0.95),
    "--name-word-gap": `${name.wordGap ?? 0}em`,
    "--display": `var(${headlines.css})`,
    "--display-weight": String(headlines.weight),
    "--reading": `var(${face(look.text).css})`,
    "--ui": `var(${face(look.menus).css})`,
  };
}
