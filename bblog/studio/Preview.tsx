// The Preview tab on a post: the page as it will look on the site, updating as you type.
// It loads the site's own /preview page in a frame and hands it the draft that is open,
// so no draft ever leaves the studio's own login.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useClient } from "sanity";
import { site } from "../site.config";

interface Named {
  _id: string;
  originalFilename?: string;
  url?: string;
}

const widths = { Desktop: "100%", Phone: "390px" };

export function Preview({ document }: { document: { displayed: Record<string, any> } }) {
  const doc = document.displayed;
  const client = useClient({ apiVersion: site.sanity.apiVersion });
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [named, setNamed] = useState<Named[]>([]);
  const [width, setWidth] = useState<keyof typeof widths>("Desktop");

  // Uploaded files are stored as pointers, so look up the names they were uploaded with.
  const fileIds: string = (doc.content ?? [])
    .flatMap((block: any) => (block._type === "downloadGroup" ? (block.items ?? []) : []))
    .map((item: any) => item.file?.asset?._ref)
    .filter(Boolean)
    .join();
  const ids = useMemo(() => (fileIds ? fileIds.split(",") : []), [fileIds]);

  useEffect(() => {
    if (ids.length === 0) return setNamed([]);
    let current = true;
    client
      .fetch<Named[]>(`*[_id in $ids]{ _id, originalFilename, url }`, { ids })
      .then((found) => current && setNamed(found))
      .catch(() => current && setNamed([]));
    return () => {
      current = false;
    };
  }, [client, ids]);

  const send = useCallback(() => {
    const files = Object.fromEntries(
      named.map((file) => [file._id, { url: file.url, filename: file.originalFilename }]),
    );
    frame.current?.contentWindow?.postMessage({ type: "preview-post", doc, files }, location.origin);
  }, [doc, named]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin === location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data?.type === "preview-ready"
      ) {
        setReady(true);
      }
    };
    addEventListener("message", onMessage);
    return () => removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (ready) send();
  }, [ready, send]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#e8e8e8" }}>
      <div style={{ display: "flex", gap: 8, padding: 8, background: "#fff", borderBottom: "1px solid #d9d9d9" }}>
        {(Object.keys(widths) as Array<keyof typeof widths>).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setWidth(name)}
            aria-pressed={width === name}
            style={{
              font: "inherit",
              fontSize: 13,
              padding: "4px 12px",
              cursor: "pointer",
              border: "1px solid #000",
              borderRadius: 0,
              background: width === name ? "#000" : "#fff",
              color: width === name ? "#fff" : "#000",
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <iframe
        ref={frame}
        src="/preview"
        title="Preview of this post"
        style={{ flex: 1, width: widths[width], maxWidth: "100%", margin: "0 auto", border: 0, background: "#fff" }}
      />
    </div>
  );
}
