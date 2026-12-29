// For Sanity's command-line tool, such as `npx sanity dataset export`.
// The studio itself is part of the site, at /studio.
import { defineCliConfig } from "sanity/cli";
import { site } from "./site.config";

export default defineCliConfig({
  api: { projectId: site.sanity.projectId, dataset: site.sanity.dataset },
});
