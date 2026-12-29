// Turns a photo or file as Sanity stores it into an address the page can load.
// The site and the studio's Preview tab both use this, so it must not need the server.
import { site } from "../../site.config";

const { projectId, dataset } = site.sanity;
const CDN = "https://cdn.sanity.io";

/** How wide a photo that spans the page is drawn, so the browser fetches a file to match. */
export const WIDE_SIZES =
  site.look.width === "full" ? "100vw" : "(min-width: 1152px) 1088px, 100vw";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Where the subject is, as a CSS object-position, for when the photo is cropped. */
  focus?: string;
};

// Browsers cannot show these, so Sanity is asked to hand them over as JPEG.
const CONVERT = ["heif", "heic", "tiff", "tif"];

type Parsed = { id: string; width: number; height: number; ext: string };

function parse(ref?: string): Parsed | null {
  const m = /^image-([a-zA-Z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/.exec(ref ?? "");
  if (!m) return null;
  return { id: m[1], width: Number(m[2]), height: Number(m[3]), ext: m[4] };
}

function address(p: Parsed, params: Record<string, string | number>) {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) query.set(k, String(v));
  if (CONVERT.includes(p.ext) && !query.has("fm")) query.set("fm", "jpg");
  return `${CDN}/images/${projectId}/${dataset}/${p.id}-${p.width}x${p.height}.${p.ext}?${query}`;
}

/** A photo ready for the page. `max` is the widest it will ever be asked for. */
export function toPhoto(image: any, max = 2400): Photo | null {
  const asset = image?.asset;
  if (!asset) return null;

  const hotspot = image.hotspot;
  const focus =
    typeof hotspot?.x === "number" && typeof hotspot?.y === "number"
      ? `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%`
      : undefined;
  const text = {
    alt: image.alt ?? "",
    caption: image.caption || undefined,
    focus,
  };

  const parsed = parse(asset._ref ?? asset._id);
  if (parsed) {
    const width = Math.min(parsed.width, max);
    return {
      src: address(parsed, { w: width, fit: "max", q: 85 }),
      width,
      height: Math.round((width * parsed.height) / parsed.width),
      ...text,
    };
  }

  // Already looked up by the query.
  if (asset.url) {
    const d = asset.metadata?.dimensions;
    return { src: asset.url, width: d?.width ?? 1200, height: d?.height ?? 800, ...text };
  }
  return null;
}

/** The photo cut to the shape social sites show when a page is shared. */
export function toShareImage(image: any): string | null {
  const asset = image?.asset;
  const parsed = parse(asset?._ref ?? asset?._id);
  if (!parsed) return asset?.url ?? null;
  const params: Record<string, string | number> = { w: 1200, h: 630, fit: "crop", fm: "jpg", q: 80 };
  if (typeof image.hotspot?.x === "number") {
    params.crop = "focalpoint";
    params["fp-x"] = image.hotspot.x.toFixed(2);
    params["fp-y"] = image.hotspot.y.toFixed(2);
  }
  return address(parsed, params);
}

/** The address of an uploaded file, such as a PDF. */
export function toFileUrl(file: any): string | null {
  const asset = file?.asset;
  if (asset?.url) return asset.url;
  const m = /^file-([a-zA-Z0-9]+)-([a-z0-9]+)$/.exec(asset?._ref ?? "");
  return m ? `${CDN}/files/${projectId}/${dataset}/${m[1]}.${m[2]}` : null;
}
