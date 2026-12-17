import type { Metadata } from "next";
import { getAllTags } from "@/queries/Post";
import PostsByTagsBrowser from "@/components/composite/postsByTagsBrowser";
import HorizontalAd from "@/components/composite/horizontalAd";

export const metadata: Metadata = {
  title: "Topics",
  alternates: { canonical: "/blog/tags" },
};

const BlogTagsPage = async () => {
  const tags = await getAllTags();

  return (
    <div className="shell pt-10 md:pt-14">
      <header>
        <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
          Topics
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Pick one or more topics to find articles about them.
        </p>
      </header>

      {!tags || tags.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          No topics yet. Browse all articles instead.
        </p>
      ) : (
        <div className="mt-10">
          <PostsByTagsBrowser availableTags={tags} />
        </div>
      )}

      <HorizontalAd className="mt-10" />
    </div>
  );
};

export default BlogTagsPage;
