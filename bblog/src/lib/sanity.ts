// The site's connection to Sanity, where the posts are written.
import { createClient } from "next-sanity";
import { defineLive } from "next-sanity/live";
import { site } from "../../site.config";

const { projectId, dataset, apiVersion } = site.sanity;

// Only needed to read drafts. Without it the site still shows everything published.
const token = process.env.SANITY_STUDIO_READ_TOKEN;

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  perspective: "raw",
  useCdn: false,
  token,
  stega: { studioUrl: "/studio" },
});

export const { SanityLive, sanityFetch } = defineLive({
  client,
  browserToken: false,
  serverToken: token ?? false,
});
