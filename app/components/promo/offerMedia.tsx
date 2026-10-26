import { parseVideo } from "../../lib/offers/media";
import type { OfferMedia as OfferMediaData } from "../../lib/types";

/** Fills its parent. The parent must be `relative` and have a size. */
export default function OfferMedia({ media, title }: { media: OfferMediaData; title: string }) {
  if (!media.src) return null;

  if (media.type === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={media.src} alt={media.alt ?? ""} className="absolute inset-0 size-full object-cover" />
    );
  }

  const video = parseVideo(media.src);
  if (!video) return null;

  if (video.kind === "embed") {
    return (
      <iframe
        src={video.src}
        title={`Video: ${title}`}
        allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 size-full border-0"
      />
    );
  }

  return (
    <video
      src={`${video.src}#t=0.1`}
      controls
      playsInline
      preload="metadata"
      className="absolute inset-0 size-full bg-ink object-cover"
    />
  );
}