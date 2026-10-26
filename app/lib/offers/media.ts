export type VideoSource =
  | { kind: "embed"; src: string }
  | { kind: "file"; src: string };

/** Turns a pasted video link into something we can show, or null if it isn't a link. */
export function parseVideo(input: string): VideoSource | null {
  const value = input.trim();
  if (!value) return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = url.hostname.replace(/^www\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  let youtubeId: string | null = null;
  if (host === "youtu.be") {
    youtubeId = parts[0] ?? null;
  } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
    if (parts[0] === "watch") youtubeId = url.searchParams.get("v");
    else if (["embed", "shorts", "live"].includes(parts[0])) youtubeId = parts[1] ?? null;
  }
  if (youtubeId && /^[\w-]{11}$/.test(youtubeId)) {
    return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0` };
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = parts.find((p) => /^\d+$/.test(p));
    if (id) return { kind: "embed", src: `https://player.vimeo.com/video/${id}` };
  }

  return { kind: "file", src: value };
}