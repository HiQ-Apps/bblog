// The few settings the whole site depends on. Edit them here and nowhere else.
import type { Look } from "./look";

export const site = {
  name: "The Good Standard",
  // The live address. Used for search engines, sharing and the sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://blog.thegoodstandard.org",
  description:
    "The only guide you need for natural living, cleaner products, and choosing better.",

  // Shown on the About page, in the menu and in the footer.
  // If an email is filled in under "About page" in the studio, that is used instead.
  email: "contact@thegoodstandard.org",

  // Where else to find the site. Shown in the menu and in the footer.
  // If accounts are ever added under Socials in the studio, those are used instead.
  accounts: [
    { name: "Instagram", url: "https://www.instagram.com/thegoodstandard" },
    { name: "Etsy shop", url: "https://www.etsy.com/shop/TheGoodStandard" },
  ],

  // How the site looks to visitors: a typeface for each of four jobs, whether
  // the name is in capitals, and how wide the page is. look.ts lists every
  // typeface by the word to write here.
  // On your own computer, the "Try a look" button in the corner of every page
  // tries other looks without changing anything here. Its "Copy the settings"
  // button gives you these lines for the look on screen, ready to paste in.
  look: {
    name: "newsreader",
    headlines: "newsreader",
    text: "newsreader",
    menus: "hanken",
    capitals: false,
    width: "full", // or "column": pages keep to the middle of the window
  } as Look,

  // Whether the home page and the Blog page print a date beside each article.
  // An article always shows its own date at the top, whichever way this is set.
  datesOnCards: false,

  // The headings on the Links page, in the order they are shown.
  // The "Kind" list on a product in the studio offers the same names.
  linkKinds: ["Skincare", "Home", "Kitchen", "Wellness", "Style", "Books"],

  // From sanity.io/manage. Neither value is secret, so it is fine to commit them.
  sanity: {
    projectId: "c7t7wvdr",
    dataset: "production",
    apiVersion: "2025-09-27",
  },
};

export type Account = {
  name: string;
  url: string;
  handle?: string;
  note?: string;
};
