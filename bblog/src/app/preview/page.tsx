// Shows a post as it will look, before it is published. The studio's Preview tab loads
// this page in a frame and hands it the draft, so no draft ever leaves the studio's own login.
// It sits outside the (site) folder so that previews are not counted by analytics or shown ads.
import type { Metadata } from "next";
import SiteFrame from "@/components/site/siteFrame";
import PreviewPost from "./PreviewPost";

export const metadata: Metadata = {
  title: "Preview",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return (
    <SiteFrame>
      <PreviewPost />
    </SiteFrame>
  );
}
