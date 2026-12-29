import SiteFrame from "@/components/site/siteFrame";
import NotFoundMessage from "@/components/site/notFoundMessage";

/**
 * An address that matches no page at all. Nothing else has drawn the header and
 * footer yet, so this page brings its own.
 */
export default function NotFound() {
  return (
    <SiteFrame>
      <NotFoundMessage />
    </SiteFrame>
  );
}
