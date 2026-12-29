"use client";

import { useEffect, useState } from "react";
import Article from "@/components/article/Article";
import { toPost, type Post } from "@/lib/article";

export default function PreviewPost() {
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      // Only the studio on this same address may send a draft.
      if (event.origin !== location.origin || event.data?.type !== "preview-post") return;
      setPost(toPost(event.data.doc ?? {}, event.data.files ?? {}));
    };

    // Links would leave the preview, so they stay put.
    const onClick = (event: MouseEvent) => {
      if (parent !== window && (event.target as Element | null)?.closest?.("a")) {
        event.preventDefault();
      }
    };

    addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    if (parent !== window) parent.postMessage({ type: "preview-ready" }, location.origin);

    return () => {
      removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (!post) {
    return (
      <p className="shell py-24 text-center text-muted-foreground">
        Open a post in the studio and choose the Preview tab to see it here.
      </p>
    );
  }

  return <Article post={post} />;
}
