import SiteMenu from "./siteMenu";
import SiteName from "./siteName";
import SiteNav from "./siteNav";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteHeader() {
  const { accounts, email } = await getSiteSettings();

  return (
    <>
      <header className="w-full">
        <div className="shell relative">
          <SiteName />
          {/* Phones only. Wider screens get the bar below instead. */}
          <div className="absolute top-1.5 right-[calc(var(--edge)-0.625rem)] md:hidden">
            <SiteMenu accounts={accounts} email={email} />
          </div>
        </div>
      </header>

      <SiteNav />
    </>
  );
}
