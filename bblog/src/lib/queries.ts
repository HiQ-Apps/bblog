import { groq } from "next-sanity";

// A whole post. Photos are left as Sanity stores them: src/lib/photo.ts works out
// their addresses, the same way for the site and for the studio's Preview tab.
const postFields = `
  ...,
  "slug": slug.current,
  content[]{
    ...,
    _type == "downloadGroup" => {
      ...,
      items[]{
        ...,
        "url": file.asset->url,
        "filename": coalesce(downloadName, file.asset->originalFilename)
      }
    }
  }
`;

export const postBySlugQuery = groq`
*[
  _type == "post" &&
  slug.current == $slug &&
  !(_id in path("drafts.**")) &&
  !(_id in path("versions.**")) &&
  coalesce(publishedAt, _createdAt) <= now()
][0]{${postFields}}
`;

// With draft mode on: the draft if there is one, otherwise the published post.
export const postBySlugDraftQuery = groq`
*[
  _type == "post" &&
  slug.current == $slug &&
  !(_id in path("versions.**"))
] | order(select(_id in path("drafts.**") => 0, 1))[0]{${postFields}}
`;

export const allPostPaginatedQuery = groq`
{
  "items": *[
    _type == "post" &&
    defined(slug.current) &&
    !(_id in path("drafts.**")) &&
    coalesce(publishedAt, dateTime(date), _createdAt) <= now()
  ]
  | order(coalesce(publishedAt, dateTime(date), _createdAt) desc, _createdAt desc)
  [$offset...$end]{
    _id,
    title,
    "id": slug.current,
    "date": coalesce(publishedAt, dateTime(date), _createdAt),
    "intro": coalesce(preview, ""),
    "thumbnailUrl": select(defined(heroImage.asset->url) => heroImage.asset->url, null),
    "tags": coalesce(tags, [])
  },
  "total": count(*[
    _type == "post" &&
    defined(slug.current) &&
    !(_id in path("drafts.**")) &&
    coalesce(publishedAt, dateTime(date), _createdAt) <= now()
  ])
}
`;

export const mostRecentPostsQuery = groq`
*[
  _type == "post" &&
  defined(slug.current) &&
  coalesce(publishedAt, dateTime(date), _createdAt) <= now()
]
| order(coalesce(publishedAt, dateTime(date), _createdAt) desc, _createdAt desc)
[0...$limit]{
  _id,
  title,
  "id": slug.current,
  "date": coalesce(publishedAt, dateTime(date), _createdAt),
  "intro": coalesce(preview, ""),
  "thumbnailUrl": heroImage.asset->url,
  tags
}
`;

export const postsRelatedByTagQuery = groq`
*[
  _type == "post" &&
  !(slug.current in $excludeSlugs) &&
  count(tags[@ in $tags]) > 0 &&
  coalesce(publishedAt, _createdAt) <= now()
]
| order(coalesce(publishedAt, _createdAt) desc)
[0...$fetchLimit]{
  _id,
  title,
  "slug": slug.current,
  preview,
  "publishedAt": coalesce(publishedAt, _createdAt),
  heroImage{
    asset->{ url, metadata{ dimensions } },
    alt,
    caption
  },
  tags
}
`;

export const highlightedPostsQuery = groq`
*[
  _type == "post" &&
  coalesce(highlighted, false) == true
]
| order(coalesce(publishedAt, _createdAt) desc){
  _id,
  title,
  "slug": slug.current,
  preview,
  "publishedAt": coalesce(publishedAt, _createdAt),
  "heroImage": heroImage{ asset->{ url }, alt },
  tags
}
`;

export const allPostSlugsQuery = groq`
*[_type == "post" && defined(slug.current)]{
  "slug": slug.current,
  // prefer system timestamp, fall back to your fields
  "updatedAt": coalesce(_updatedAt, publishedAt, date)
}
`;

export const allTagsQuery = groq`
  array::unique(*[
    _type == "post" &&
    defined(tags) &&
    defined(slug.current) &&
    !(_id in path("drafts.**")) &&
    coalesce(publishedAt, dateTime(date), _createdAt) <= now()
  ].tags[])
  | order(@ asc)
`;

export const postsByTagQuery = groq`
*[
  _type == "post" &&
  defined(slug.current) &&
  $tag in tags &&
  !(_id in path("drafts.**")) &&
  coalesce(publishedAt, dateTime(date), _createdAt) <= now()
]
| order(coalesce(publishedAt, dateTime(date), _createdAt) desc, _createdAt desc)
[$offset...$end]{
  _id,
  "id": slug.current,
  title,
  "date": string(coalesce(publishedAt, dateTime(date), _createdAt)),
  "intro": coalesce(preview, ""),
  "thumbnailUrl": heroImage.asset->url,
  tags
}
`;

export const postsByTagsQuery = groq`
*[
  _type == "post" &&
  defined(slug.current) &&
  !(_id in path("drafts.**")) &&
  coalesce(publishedAt, dateTime(date), _createdAt) <= now() &&

  // Toggle between ANY vs ALL using $requireAll (boolean)
  (
    ($requireAll == true  && count((tags[])[@ in $tags]) == count($tags)) ||
    ($requireAll != true && count((tags[])[@ in $tags]) > 0)
  )
]
| order(coalesce(publishedAt, dateTime(date), _createdAt) desc, _createdAt desc)
[$offset...$end]{
  _id,
  "id": slug.current,
  title,
  "date": string(coalesce(publishedAt, dateTime(date), _createdAt)),
  "intro": coalesce(preview, ""),
  "thumbnailUrl": heroImage.asset->url,
  tags
}
`;
