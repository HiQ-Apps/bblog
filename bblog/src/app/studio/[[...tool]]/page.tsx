// The studio, where the posts are written. Everything about it is in sanity.config.ts
// and the studio folder; this page only puts it at /studio.
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
