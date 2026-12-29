// Every typeface the site can be set in. look.ts gives each one a plain name and
// says which jobs it suits; site.config.ts picks the ones in use.
//
// Only the two the site started with are fetched ahead of time. A browser
// fetches each of the others only when a page uses it. Once a look is settled
// on, the typefaces it leaves out can be deleted here and from look.ts.
//
// Each block is written out in full on purpose: the tool that loads these reads
// the settings exactly as typed, so they cannot be shared or shortened.
import {
  Newsreader,
  Fraunces,
  EB_Garamond,
  Libre_Baskerville,
  Bitter,
  Lora,
  Spectral,
  Literata,
  Source_Serif_4,
  Crimson_Pro,
  Libre_Caslon_Text,
  Old_Standard_TT,
  Cormorant_Garamond,
  Bodoni_Moda,
  Playfair_Display,
  DM_Serif_Display,
  Instrument_Serif,
  Libre_Caslon_Display,
  Prata,
  Gloock,
  Abril_Fatface,
  Young_Serif,
  Caprasimo,
  Marcellus,
  Forum,
  Italiana,
  Cinzel,
  Hanken_Grotesk,
  DM_Sans,
  Instrument_Sans,
  Figtree,
  Manrope,
  Libre_Franklin,
  Work_Sans,
  Archivo,
  Karla,
  Jost,
  Josefin_Sans,
  Montserrat,
  Poppins,
  Outfit,
  Raleway,
  Tenor_Sans,
  Nunito,
  Quicksand,
  Bricolage_Grotesque,
  Syne,
  Oswald,
  Courier_Prime,
  Sacramento,
  Parisienne,
  Homemade_Apple,
  Caveat,
  Amatic_SC,
} from "next/font/google";

// ---- Serifs that also suit long reading

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});
const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-baskerville",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora-text",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const spectral = Spectral({
  subsets: ["latin"],
  variable: "--font-spectral",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  preload: false,
});
const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const crimson = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const caslonText = Libre_Caslon_Text({
  subsets: ["latin"],
  variable: "--font-caslon-text",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const oldStandard = Old_Standard_TT({
  subsets: ["latin"],
  variable: "--font-old-standard",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});

// ---- Serifs for the name and headlines

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  preload: false,
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  preload: false,
});
const caslonDisplay = Libre_Caslon_Display({
  subsets: ["latin"],
  variable: "--font-caslon-display",
  display: "swap",
  weight: "400",
  preload: false,
});
const prata = Prata({
  subsets: ["latin"],
  variable: "--font-prata",
  display: "swap",
  weight: "400",
  preload: false,
});
const gloock = Gloock({
  subsets: ["latin"],
  variable: "--font-gloock",
  display: "swap",
  weight: "400",
  preload: false,
});
const abril = Abril_Fatface({
  subsets: ["latin"],
  variable: "--font-abril",
  display: "swap",
  weight: "400",
  preload: false,
});
const youngSerif = Young_Serif({
  subsets: ["latin"],
  variable: "--font-young-serif",
  display: "swap",
  weight: "400",
  preload: false,
});
const caprasimo = Caprasimo({
  subsets: ["latin"],
  variable: "--font-caprasimo",
  display: "swap",
  weight: "400",
  preload: false,
});
const marcellus = Marcellus({
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
  weight: "400",
  preload: false,
});
const forum = Forum({
  subsets: ["latin"],
  variable: "--font-forum",
  display: "swap",
  weight: "400",
  preload: false,
});
const italiana = Italiana({
  subsets: ["latin"],
  variable: "--font-italiana",
  display: "swap",
  weight: "400",
  preload: false,
});
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  preload: false,
});

// ---- Sans serifs

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: false,
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  preload: false,
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});
const franklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-franklin",
  display: "swap",
  preload: false,
});
const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
  preload: false,
});
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  preload: false,
});
const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
  preload: false,
});
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  preload: false,
});
const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
  preload: false,
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins-text",
  display: "swap",
  weight: ["400", "500", "600"],
  preload: false,
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});
const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
  preload: false,
});
const tenor = Tenor_Sans({
  subsets: ["latin"],
  variable: "--font-tenor",
  display: "swap",
  weight: "400",
  preload: false,
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
  preload: false,
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  preload: false,
});
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  preload: false,
});
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  preload: false,
});

// ---- Typewriter and handwriting

const courier = Courier_Prime({
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  preload: false,
});
const sacramento = Sacramento({
  subsets: ["latin"],
  variable: "--font-sacramento",
  display: "swap",
  weight: "400",
  preload: false,
});
const parisienne = Parisienne({
  subsets: ["latin"],
  variable: "--font-parisienne",
  display: "swap",
  weight: "400",
  preload: false,
});
const homemade = Homemade_Apple({
  subsets: ["latin"],
  variable: "--font-homemade",
  display: "swap",
  weight: "400",
  preload: false,
});
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});
const amatic = Amatic_SC({
  subsets: ["latin"],
  variable: "--font-amatic",
  display: "swap",
  weight: ["400", "700"],
  preload: false,
});

/** Goes on the page's outermost element, so any of them can be named from there down. */
export const fontVariables = [
  newsreader,
  fraunces,
  garamond,
  baskerville,
  bitter,
  lora,
  spectral,
  literata,
  sourceSerif,
  crimson,
  caslonText,
  oldStandard,
  cormorant,
  bodoni,
  playfair,
  dmSerif,
  instrumentSerif,
  caslonDisplay,
  prata,
  gloock,
  abril,
  youngSerif,
  caprasimo,
  marcellus,
  forum,
  italiana,
  cinzel,
  hanken,
  dmSans,
  instrument,
  figtree,
  manrope,
  franklin,
  workSans,
  archivo,
  karla,
  jost,
  josefin,
  montserrat,
  poppins,
  outfit,
  raleway,
  tenor,
  nunito,
  quicksand,
  bricolage,
  syne,
  oswald,
  courier,
  sacramento,
  parisienne,
  homemade,
  caveat,
  amatic,
]
  .map((font) => font.variable)
  .join(" ");
