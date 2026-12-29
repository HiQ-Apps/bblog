// Every field in the studio. The names of the fields that existed before this studio
// (title, slug, publishedAt, preview, heroImage, content and so on) are kept as they were,
// so every post written earlier still opens and still shows on the site.
import { defineArrayMember, defineField, defineType } from "sanity";
import { site } from "../site.config";
import { AmazonInput } from "./AmazonInput";
import { BodyInput } from "./BodyInput";

const photoFields = [
  defineField({
    name: "alt",
    title: "Describe the photo",
    type: "string",
    description: "For readers who cannot see it, and for search engines.",
    validation: (r) => r.required(),
  }),
  defineField({ name: "caption", title: "Caption", type: "string" }),
];

const amazonProduct = defineType({
  name: "amazonProduct",
  title: "Amazon product",
  type: "object",
  description: "Paste the product's Amazon address and press Fetch. The rest fills itself in.",
  fields: [
    defineField({
      name: "asin",
      title: "Amazon product number (ASIN)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "product",
      title: "Product details",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Name", type: "string" }),
        defineField({
          name: "description",
          title: "Why you recommend it",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "imageUrl",
          title: "Photo",
          type: "object",
          fields: [
            defineField({
              name: "asset",
              type: "object",
              fields: [defineField({ name: "url", title: "Photo address", type: "url" })],
            }),
          ],
        }),
        defineField({ name: "detailPageUrl", title: "Amazon link", type: "url" }),
        defineField({
          name: "priceSnapshot",
          title: "Price when last checked",
          type: "object",
          fields: [
            defineField({ name: "amount", type: "number" }),
            defineField({ name: "currency", type: "string" }),
            defineField({ name: "retrievedAt", title: "Checked on", type: "datetime" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "product.title", asin: "asin" },
    prepare: ({ title, asin }) => ({
      title: title || asin || "Amazon product",
      subtitle: "Amazon product",
    }),
  },
});

const productCard = defineType({
  name: "productCard",
  title: "Product",
  type: "object",
  description: "A product from any shop other than Amazon.",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Describe the photo",
          type: "string",
          description: "For readers who cannot see it, and for search engines.",
        }),
      ],
    }),
    defineField({ name: "productName", title: "Product name", type: "string" }),
    defineField({
      name: "link",
      title: "Link",
      type: "url",
      description: "Your affiliate link, if you have one for it.",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      description: "In your own words, such as “$19.99”.",
    }),
    defineField({
      name: "retailer",
      title: "Brand or shop",
      type: "string",
      description: "Such as “Etsy”.",
    }),
    defineField({ name: "description", title: "Why you recommend it", type: "text", rows: 3 }),
  ],
  preview: {
    select: { title: "productName", subtitle: "retailer", media: "image" },
    prepare: ({ title, subtitle, media }) => ({
      title: title || "Product",
      subtitle: subtitle || "Product",
      media,
    }),
  },
});

const downloadLink = defineType({
  name: "downloadLink",
  title: "Download",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Words on the button",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "file",
      title: "PDF file",
      type: "file",
      options: { storeOriginalFilename: true, accept: "application/pdf" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "forceDownload",
      title: "Download instead of opening",
      type: "boolean",
      initialValue: true,
      description: "When on, the file is saved to the reader's device instead of opening in the browser.",
    }),
    defineField({
      name: "downloadName",
      title: "File name for the reader",
      type: "string",
      description: "Optional, such as “gratitude-journal-1.pdf”. Left empty, the file keeps its own name.",
    }),
  ],
  preview: {
    select: { title: "label", fileName: "file.asset.originalFilename" },
    prepare: ({ title, fileName }) => ({
      title: title || "Download",
      subtitle: fileName || "No file yet",
    }),
  },
});

const downloadGroup = defineType({
  name: "downloadGroup",
  title: "Downloads",
  type: "object",
  description: "One or more PDFs readers can open and save, shown as a row of buttons.",
  fields: [
    defineField({
      name: "items",
      title: "Files",
      type: "array",
      of: [defineArrayMember({ type: "downloadLink" })],
      validation: (r) => r.min(1),
    }),
  ],
  preview: {
    select: { first: "items.0.label", items: "items" },
    prepare: ({ first, items }) => ({
      title: "Downloads",
      subtitle: [first, items?.length > 1 && `and ${items.length - 1} more`].filter(Boolean).join(" "),
    }),
  },
});

const quoteBlock = defineType({
  name: "quoteBlock",
  title: "Quote with a name",
  type: "object",
  description: "Someone else's words, set large, with who said them underneath.",
  fields: [
    defineField({ name: "quote", title: "Quote", type: "text", rows: 4 }),
    defineField({ name: "author", title: "Who said it", type: "string" }),
  ],
  preview: {
    select: { title: "quote", subtitle: "author" },
    prepare: ({ title, subtitle }) => ({ title: title || "Quote", subtitle }),
  },
});

const body = defineType({
  name: "body",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Text", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Smaller heading", value: "h3" },
        { title: "Pull quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullets", value: "bullet" },
        { title: "Numbers", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Address",
                type: "url",
                validation: (r) =>
                  r.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
              }),
              defineField({
                name: "nofollow",
                title: "This is an affiliate or paid link",
                type: "boolean",
                description: "Marks the link as paid for search engines.",
                initialValue: false,
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      title: "Photo",
      options: { hotspot: true },
      fieldsets: [
        {
          name: "size",
          title: "Link and fixed size",
          options: { collapsible: true, collapsed: true },
        },
      ],
      fields: [
        defineField({
          name: "alt",
          title: "Describe the photo",
          type: "string",
          description: "For readers who cannot see it, and for search engines.",
          // Only a warning, so older posts with undescribed photos can still be saved.
          validation: (r) => r.required().warning("Worth adding when you have a minute."),
        }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
        defineField({
          name: "wide",
          title: "Make it wide",
          type: "boolean",
          description: "Lets the photo run past the text column, in the formats that have room for it.",
          initialValue: false,
        }),
        defineField({
          name: "link",
          title: "Link when the photo is clicked",
          type: "url",
          fieldset: "size",
        }),
        defineField({
          name: "width",
          title: "Width in pixels",
          type: "number",
          fieldset: "size",
          description: "Optional. Left empty, the photo fills the text column.",
        }),
        defineField({
          name: "height",
          title: "Height in pixels",
          type: "number",
          fieldset: "size",
          description: "Optional. Left empty, the height follows from the width.",
        }),
      ],
    }),
    defineArrayMember({ type: "amazonProduct", components: { input: AmazonInput } }),
    defineArrayMember({ type: "productCard" }),
    defineArrayMember({ type: "downloadGroup" }),
    defineArrayMember({ type: "quoteBlock" }),
    defineArrayMember({
      name: "facts",
      title: "Good to know",
      type: "object",
      description: "A short table for the practical part: what it costs, where to find it, how long it takes.",
      fields: [
        defineField({ name: "title", type: "string", initialValue: "Good to know" }),
        defineField({
          name: "rows",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "row",
              fields: [
                defineField({ name: "label", type: "string", validation: (r) => r.required() }),
                defineField({ name: "value", type: "text", rows: 2, validation: (r) => r.required() }),
              ],
              preview: { select: { title: "label", subtitle: "value" } },
            }),
          ],
        }),
      ],
      preview: {
        select: { title: "title", rows: "rows" },
        prepare: ({ title, rows }) => ({
          title: title || "Good to know",
          subtitle: `${rows?.length ?? 0} rows`,
        }),
      },
    }),
  ],
});

const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  // Tabs across the top of a post, so the writing is not buried under the settings.
  groups: [
    { name: "writing", title: "Writing", default: true },
    { name: "details", title: "Details" },
    { name: "search", title: "Search and sharing" },
  ],
  fields: [
    defineField({
      name: "stage",
      title: "Stage",
      type: "string",
      group: "writing",
      description:
        "Only for you: it sorts the post into Ideas, Writing or Ready in the left menu. It does not publish anything.",
      options: {
        list: [
          { title: "Idea", value: "idea" },
          { title: "Writing", value: "writing" },
          { title: "Ready to publish", value: "ready" },
          { title: "Published", value: "published" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "writing",
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "string",
      group: "writing",
      description: "How the page is laid out. Try each one in the Preview tab.",
      options: {
        list: [
          { title: "Classic: title, one wide photo, a column of text with the contents beside it", value: "classic" },
          { title: "Photo essay: edge-to-edge main photo, photos at mixed sizes", value: "essay" },
          { title: "Split cover: tall main photo beside the title", value: "split" },
          { title: "Journal: no main photo on the page, a large opening line, small photos", value: "journal" },
          { title: "Guide: contents listed first, headings numbered", value: "guide" },
          { title: "Roundup: products side by side in a grid, for gift guides and lists", value: "roundup" },
          { title: "Feature: title on a green band, main photo set into it", value: "feature" },
        ],
        layout: "radio",
      },
      initialValue: "classic",
    }),
    defineField({
      name: "title",
      type: "string",
      group: "writing",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "details",
      description: "The end of the post's address, after /blog/. Changing it on a published post breaks old links to it.",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Date",
      type: "datetime",
      group: "details",
      description: "Shown on the post. A date in the future keeps a published post off the site until then.",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "updated",
      title: "Last updated",
      type: "date",
      group: "details",
      description: "Fill in when you come back and change a post, such as new prices or a product that was discontinued.",
      validation: (r) =>
        r.custom((updated, { document }) =>
          updated && document?.publishedAt && updated < (document.publishedAt as string).slice(0, 10)
            ? "This is before the post was first published."
            : true,
        ),
    }),
    defineField({
      name: "preview",
      title: "Opening line",
      type: "text",
      rows: 3,
      group: "writing",
      description: "One or two sentences. Shown under the title, in lists of articles, in search results and when shared.",
      validation: (r) => [
        r.required(),
        r.max(200).warning("Lists of articles cut the opening line short after about 200 characters."),
      ],
    }),
    defineField({
      name: "tags",
      title: "Topics",
      type: "array",
      group: "details",
      description: "Type a topic and press Enter. Readers browse by these on the Topics page, and they pick the related articles under a post.",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (r) => r.unique(),
    }),
    defineField({
      name: "rating",
      title: "Rating, out of 5",
      type: "number",
      group: "details",
      description:
        "Any number from 0 to 5 with one decimal, such as 3.2 or 4.5. Shown as stars: 3.2 fills three stars and a fifth of the next. Leave empty on posts that are not rating anything.",
      validation: (r) => r.min(0).max(5).precision(1),
    }),
    defineField({
      name: "highlighted",
      title: "Show under Popular on the home page",
      type: "boolean",
      group: "details",
      description: "The home page lists the six newest posts that have this ticked.",
      initialValue: false,
    }),
    defineField({
      name: "experience",
      title: "Experience details",
      description:
        "Only for a post about one thing you tried, such as a treatment, a class or a retreat. Whatever you fill in shows as a short “Good to know” table under the main photo.",
      type: "object",
      group: "details",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: "verdict",
          title: "Verdict",
          type: "string",
          options: {
            list: [
              { title: "Would do it again", value: "again" },
              { title: "Glad I tried it once", value: "once" },
              { title: "Skip it", value: "skip" },
            ],
            layout: "radio",
          },
        }),
        defineField({
          name: "kind",
          title: "What it was",
          type: "string",
          description: "Such as “infrared sauna”, “sound bath” or “facial”.",
        }),
        defineField({ name: "where", title: "Where", type: "string" }),
        defineField({ name: "map", title: "Map link", type: "url" }),
        defineField({
          name: "price",
          title: "Price",
          type: "string",
          description: "In your own words, such as “about $60 a session”.",
        }),
        defineField({
          name: "length",
          title: "How long it takes",
          type: "string",
          description: "Such as “45 minutes” or “a weekend”.",
        }),
        defineField({ name: "website", title: "Website", type: "url" }),
      ],
    }),
    defineField({
      name: "heroImage",
      title: "Main photo",
      type: "image",
      group: "writing",
      options: { hotspot: true },
      fields: photoFields,
    }),
    defineField({ name: "content", title: "Body", type: "body", group: "writing", components: { input: BodyInput } }),
    defineField({
      name: "discountCodes",
      title: "Discount codes",
      type: "array",
      group: "details",
      description: "Shown at the top of the post, each with a Copy button.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "code", title: "Code", type: "string" }),
            defineField({
              name: "description",
              title: "What it gets the reader",
              type: "string",
              description: "Such as “15% off select items at Acure”.",
            }),
          ],
          preview: { select: { title: "code", subtitle: "description" } },
        }),
      ],
    }),
    defineField({
      name: "sources",
      title: "Sources",
      type: "array",
      group: "details",
      description: "Studies and articles the post draws on. Listed at the end of the post.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Name", type: "string" }),
            defineField({ name: "url", title: "Link", type: "url" }),
          ],
          preview: { select: { title: "name", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "affiliateLinks",
      title: "This post has affiliate links",
      type: "boolean",
      group: "details",
      initialValue: false,
      description:
        "Turn on to show the affiliate line at the top of the post. Posts written before this switch existed still show the line: turn it on and then off to remove it from one of those.",
    }),
    defineField({
      name: "sponsor",
      title: "Sponsored by",
      type: "string",
      group: "details",
      description:
        "Leave empty unless someone paid for this post or gave you something free, such as a product or a treatment. Shows a disclosure at the top.",
    }),
    defineField({
      name: "metaTitle",
      title: "Title for search results",
      type: "string",
      group: "search",
      description: "Optional. A plainer title than the headline, with the words someone would search for. Left empty, the headline is used.",
      validation: (r) => r.max(60).warning("Search engines cut titles at about 60 characters."),
    }),
    defineField({
      name: "metaDescription",
      title: "Description for search results",
      type: "text",
      rows: 3,
      group: "search",
      description: "Optional. Left empty, the opening line is used.",
      validation: (r) => r.max(160).warning("Search engines cut descriptions at about 160 characters."),
    }),
    defineField({
      name: "metaImage",
      title: "Photo when shared",
      type: "image",
      group: "search",
      description: "Optional. Left empty, the main photo is used.",
      options: { hotspot: true },
    }),
    defineField({
      name: "canonicalUrl",
      title: "Original address",
      type: "url",
      group: "search",
      description: "Optional. Only for a post that was first published at another address. Left empty, the post's own address is used.",
    }),
    defineField({
      name: "hideFromSearch",
      title: "Keep this post out of search engines",
      type: "boolean",
      group: "search",
      initialValue: false,
    }),
  ],
  orderings: [
    { name: "date", title: "Newest", by: [{ field: "publishedAt", direction: "desc" }] },
    { name: "rating", title: "Best rated", by: [{ field: "rating", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title",
      date: "publishedAt",
      rating: "rating",
      popular: "highlighted",
      media: "heroImage",
    },
    prepare: ({ title, date, rating, popular, media }) => ({
      title,
      subtitle: [
        date && new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        typeof rating === "number" && `${rating}/5`,
        popular && "Popular",
      ]
        .filter(Boolean)
        .join(", "),
      media,
    }),
  },
});

const socials = defineType({
  name: "socials",
  title: "Socials",
  type: "document",
  fields: [
    defineField({
      name: "accounts",
      description: "Shown in the menu and in the footer, in this order. Left empty, the accounts already on the site are used.",
      type: "array",
      of: [
        defineArrayMember({
          name: "account",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Where",
              type: "string",
              description: "Instagram, Etsy shop, Pinterest…",
              validation: (r) => r.required(),
            }),
            defineField({ name: "handle", title: "Your handle", type: "string" }),
            defineField({ name: "url", title: "Link", type: "url", validation: (r) => r.required() }),
            defineField({ name: "note", title: "What you post there", type: "string" }),
          ],
          preview: { select: { title: "name", subtitle: "handle" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Socials" }) },
});

const links = defineType({
  name: "links",
  title: "Links page",
  type: "document",
  fields: [
    defineField({
      name: "items",
      title: "Links",
      description:
        "The links you want to keep in one place: products you recommend, your shop, anything that stays useful. Drag to reorder: the page shows them in this order, grouped by kind. One with a photo is shown as a picture tile, one without as a line of text.",
      type: "array",
      of: [
        defineArrayMember({
          name: "item",
          title: "Link",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Name", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "url",
              title: "Link",
              type: "url",
              description: "Your affiliate link, if you have one for it.",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "affiliate",
              title: "This is an affiliate or paid link",
              type: "boolean",
              description: "Marks the link for search engines and adds the disclosure line to the page.",
              initialValue: true,
            }),
            defineField({ name: "photo", type: "image", options: { hotspot: true }, fields: photoFields }),
            defineField({ name: "shop", title: "Brand or shop", type: "string" }),
            defineField({
              name: "price",
              type: "string",
              description: "In your own words, such as “$48” or “about $120”. Prices change, so leaving it out is fine.",
            }),
            defineField({
              name: "category",
              title: "Kind",
              type: "string",
              description: "The heading it sits under. Pick one or type your own.",
              options: { list: site.linkKinds },
            }),
            defineField({ name: "note", title: "A line about it", type: "string", description: "Why you recommend it, or what the link is for." }),
          ],
          preview: { select: { title: "title", subtitle: "shop", media: "photo" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Links page" }) },
});

const about = defineType({
  name: "about",
  title: "About page",
  type: "document",
  fields: [
    defineField({
      name: "photo",
      type: "image",
      description: "Shown beside the text on the About page.",
      options: { hotspot: true },
      fields: photoFields,
    }),
    defineField({
      name: "title",
      type: "string",
      description: "Optional. Left empty, the page is headed “About”.",
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "body",
      description: "Optional. Left empty, the text already on the About page stays as it is.",
    }),
    defineField({
      name: "email",
      title: "Contact email",
      type: "string",
      description: `Optional. Anyone can see it, so use one you are happy to publish. Left empty, ${site.email} is used.`,
      validation: (r) => r.email(),
    }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const schemaTypes = [
  post,
  socials,
  links,
  about,
  body,
  amazonProduct,
  productCard,
  downloadLink,
  downloadGroup,
  quoteBlock,
];
