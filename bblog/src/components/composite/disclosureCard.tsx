import Link from "next/link";

/**
 * The note at the top of a post: the affiliate line, if the post is marked as
 * having affiliate links, and who paid for the post, if anyone did. A post with
 * neither shows nothing.
 */
const Disclosure = ({
  affiliateLinks,
  sponsor,
}: {
  affiliateLinks: boolean;
  sponsor?: string | null;
}) => {
  if (!affiliateLinks && !sponsor) return null;
  return (
    <p className="quiet-box font-sans text-sm leading-relaxed text-muted-foreground">
      {sponsor && (
        <>
          <strong className="font-semibold text-foreground">
            Sponsored by {sponsor}.
          </strong>{" "}
        </>
      )}
      {affiliateLinks && (
        <>
          This post contains affiliate links. If you click and purchase, I may
          earn a small commission at no extra cost to you.{" "}
        </>
      )}
      <Link href="/disclaimer" className="text-link text-foreground">
        Read the full disclosure
      </Link>
    </p>
  );
};

export default Disclosure;
