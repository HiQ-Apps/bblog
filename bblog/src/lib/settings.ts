// The few things the header and footer read from the studio: the accounts under Socials
// and the contact email on the About page. Also whether the Links page has anything on it
// yet, which decides whether search engines are told about it.
import "server-only";
import { unstable_cache } from "next/cache";
import { client } from "./sanity";
import { site, type Account } from "../../site.config";

export type SiteSettings = {
  accounts: Account[];
  email: string;
  hasLinks: boolean;
};

const query = `{
  "accounts": *[_id == "socials"][0].accounts[defined(name) && defined(url)]{ name, handle, url, note },
  "email": *[_id == "about"][0].email,
  "hasLinks": count(*[_id == "links"][0].items) > 0
}`;

const fallback: SiteSettings = {
  accounts: site.accounts,
  email: site.email,
  hasLinks: false,
};

// Looked up at most once every two minutes, however many pages are read.
export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    try {
      const found = await client.fetch(query);
      return {
        accounts: found?.accounts?.length ? found.accounts : site.accounts,
        email: found?.email || site.email,
        hasLinks: Boolean(found?.hasLinks),
      };
    } catch {
      return fallback;
    }
  },
  ["site-settings"],
  { revalidate: 120 },
);
