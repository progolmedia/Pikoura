import type { Metadata } from "next";
import { unwrapNextImageUrl } from "./imageUrl";

export const SITE_URL = "https://www.pikoura.com";
export const SITE_NAME = "Pikoura";

const DEFAULT_IMAGE = "/images/hero.jpg";

const RESIZED_HOSTS = ["firebasestorage.googleapis.com", "storage.googleapis.com"];

/** This shrinks the picture to 1200px wide, so big uploads still show in WhatsApp. */
const resized = (path: string) =>
  `${SITE_URL}/_next/image?url=${encodeURIComponent(path)}&w=1200&q=75`;

/** A full web address for the picture, sized for sharing. */
export function shareImage(src?: string): string {
  const source = unwrapNextImageUrl((src ?? "").trim() || DEFAULT_IMAGE);

  if (source.startsWith("/")) return resized(source);

  let url: URL;
  try {
    url = new URL(source);
  } catch {
    return resized(DEFAULT_IMAGE);
  }

  if (RESIZED_HOSTS.includes(url.hostname)) return resized(source);

  if (url.hostname === "images.unsplash.com") {
    // ask Unsplash for a 1200 x 630 JPEG, the shape of a share card
    url.searchParams.set("w", "1200");
    url.searchParams.set("h", "630");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("q", "75");
    url.searchParams.set("fm", "jpg");
    url.searchParams.delete("auto");
    return url.toString();
  }

  return source;
}

/** The first sentence or two of some HTML as plain text, about 155 characters, for a meta description. */
export function textExcerpt(html: string, max = 155): string {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

interface ShareInput {
  title: string;
  description?: string;
  /** For example "/health/modern-health". */
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/** Page title, description and share-card tags for Facebook, WhatsApp, X and LinkedIn. */
export function shareMetadata(input: ShareInput): Metadata {
  const url = `${SITE_URL}${input.path === "/" ? "" : input.path}`;
  const image = shareImage(input.image);

  const base = {
    siteName: SITE_NAME,
    url,
    title: input.title,
    description: input.description,
    images: [{ url: image, alt: input.title }],
  };

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph:
      input.type === "article"
        ? {
            ...base,
            type: "article",
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : { ...base, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}