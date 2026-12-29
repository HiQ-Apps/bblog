import NotFoundMessage from "@/components/site/notFoundMessage";

/**
 * A post or page that is looked up and turns out not to exist (a mistyped post
 * address, the Links page while it is empty). The header and footer are already
 * on the page here, so only the message is drawn.
 */
export default function NotFound() {
  return <NotFoundMessage />;
}
