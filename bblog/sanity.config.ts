"use client";

// The studio, where the posts are written. The site serves it at /studio.
import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { site } from "./site.config";
import { schemaTypes } from "./studio/schema";
import { Preview } from "./studio/Preview";
import { priceUpdaterTool } from "./studio/PriceUpdater";

const { projectId, dataset, apiVersion } = site.sanity;

/** One entry in the left menu: the posts that match, most recently edited first. */
const posts = (
  S: StructureBuilder,
  title: string,
  id: string,
  extra: string,
  params: Record<string, unknown> = {},
) =>
  S.listItem()
    .title(title)
    .id(id)
    .child(
      S.documentList()
        .title(title)
        .id(id)
        .schemaType("post")
        .apiVersion(apiVersion)
        .filter(`_type == "post"${extra}`)
        .params(params)
        .defaultOrdering([{ field: "_updatedAt", direction: "desc" }]),
    );

export default defineConfig({
  name: "default",
  title: site.name,
  projectId,
  dataset,
  basePath: "/studio",
  schema: {
    types: schemaTypes,
    // There is only ever one of each of these, so they are not offered under "Create".
    templates: (all) => all.filter((t) => !["about", "socials", "links"].includes(t.schemaType)),
  },
  plugins: [
    structureTool({
      // A post gets a Preview tab beside its form.
      defaultDocumentNode: (S, { schemaType }) =>
        schemaType === "post"
          ? S.document().views([S.view.form(), S.view.component(Preview).title("Preview")])
          : S.document(),
      structure: (S, context) =>
        S.list()
          .title("Write")
          .items([
            // Posts sorted by how far along they are. A post with no stage set counts as
            // Published once it has been published, and as Writing until then.
            posts(S, "All posts", "all", ""),
            S.divider(),
            posts(S, "Ideas", "ideas", ' && stage == "idea"'),
            posts(
              S,
              "Writing",
              "writing",
              ' && (stage == "writing" || (!defined(stage) && _id in path("drafts.**")))',
            ),
            posts(S, "Ready to publish", "ready", ' && stage == "ready"'),
            posts(
              S,
              "Published",
              "published",
              ' && (stage == "published" || (!defined(stage) && !(_id in path("drafts.**"))))',
            ),
            S.divider(),
            S.listItem()
              .title("By topic")
              .id("topics")
              .child(async () => {
                // Every topic any post has, drafts included.
                const topics = await context
                  .getClient({ apiVersion })
                  .fetch<string[]>(`array::unique(*[_type == "post"].tags[])`);
                const names = topics
                  .filter((topic) => typeof topic === "string" && topic.trim())
                  .sort((a, b) => a.localeCompare(b));
                return S.list()
                  .title("By topic")
                  .items([
                    ...names.map((topic, i) =>
                      posts(S, topic, `topic-${i}-${topic.toLowerCase().replace(/\W+/g, "-")}`, " && $topic in tags", {
                        topic,
                      }),
                    ),
                    posts(S, "No topic", "none", " && (!defined(tags) || count(tags) == 0)"),
                  ]);
              }),
            S.divider(),
            S.listItem()
              .title("Socials")
              .id("socials")
              .child(S.document().schemaType("socials").documentId("socials")),
            S.listItem()
              .title("Links page")
              .id("links")
              .child(S.document().schemaType("links").documentId("links")),
            S.listItem()
              .title("About page")
              .id("about")
              .child(S.document().schemaType("about").documentId("about")),
          ]),
    }),
    priceUpdaterTool(),
  ],
});
