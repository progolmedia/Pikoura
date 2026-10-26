import { ArrowRight, X } from "lucide-react";
import OfferMedia from "./offerMedia";
import type { OfferDoc } from "../../lib/types";

type Content = Pick<
  OfferDoc,
  "badge" | "score" | "scoreOutOf" | "title" | "body" | "cta" | "href" | "dismiss" | "media"
>;

interface Props {
  offer: Content;
  titleId?: string;
  onClose?: () => void;
  onCta?: () => void;
  /** Admin preview: nothing opens or navigates. */
  preview?: boolean;
}

export default function OfferCard({ offer, titleId = "offer-title", onClose, onCta, preview }: Props) {
  const media = offer.media?.src ? offer.media : undefined;
  const score = offer.score?.trim();
  const external = /^https?:/i.test(offer.href);

  return (
    <article className="@container relative w-full overflow-hidden rounded-2xl bg-surface shadow-2xl ring-1 ring-ink/10">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-surface/90 text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur transition hover:bg-surface"
      >
        <X className="size-4" />
      </button>

      <div className={media ? "grid @2xl:grid-cols-[1.05fr_1fr]" : undefined}>
        {media && (
          <div className="relative aspect-video bg-panel @2xl:aspect-auto @2xl:min-h-[26rem]">
            <OfferMedia media={media} title={offer.title} />
          </div>
        )}

        <div className="flex flex-col justify-center px-6 py-7 @md:px-8 @md:py-9">
          {(offer.badge?.trim() || score) && (
            <div className="flex flex-wrap items-center gap-2 pr-10">
              {offer.badge?.trim() && (
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold tracking-widest text-primary uppercase">
                  {offer.badge}
                </span>
              )}
              {score && (
                <span className="rounded-md bg-primary px-2.5 py-1 text-sm font-semibold text-cream">
                  {score}
                  {offer.scoreOutOf?.trim() && (
                    <span className="font-normal text-cream/80">/{offer.scoreOutOf}</span>
                  )}
                </span>
              )}
            </div>
          )}

          <h2 id={titleId} className="mt-4 font-serif text-3xl leading-tight @md:text-[2rem]">
            {offer.title}
          </h2>
          {offer.body && <p className="mt-3 text-sm leading-relaxed text-body">{offer.body}</p>}

          <a
            href={preview ? "#" : offer.href}
            {...(external && !preview
              ? { target: "_blank", rel: "sponsored noopener noreferrer" }
              : {})}
            onClick={(e) => {
              if (preview) e.preventDefault();
              else onCta?.();
            }}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3.5 text-sm font-semibold text-cream transition hover:bg-ink/90"
          >
            {offer.cta} <ArrowRight className="size-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 self-start text-sm text-body underline underline-offset-4 hover:text-ink"
          >
            {offer.dismiss}
          </button>
        </div>
      </div>
    </article>
  );
}