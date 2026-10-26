"use client";

import { useEffect, useState } from "react";
import { getOffer, listOffers } from "../../../lib/admin/offers";
import type { OfferDoc } from "../../../lib/types";
import OfferForm from "./offerForm";

/** Pass an id to edit an offer, or nothing to start a new one. */
export default function OfferLoader({ id }: { id?: string }) {
  const [state, setState] = useState<{ offer?: OfferDoc | null; priority?: number } | null>(null);

  useEffect(() => {
    if (id) {
      getOffer(id)
        .then((offer) => setState({ offer }))
        .catch(() => setState({ offer: null }));
    } else {
      listOffers()
        .then((all) => setState({ priority: Math.max(0, ...all.map((o) => o.priority)) + 1 }))
        .catch(() => setState({ priority: 1 }));
    }
  }, [id]);

  if (state === null) return <p className="text-sm text-subtle">Loading…</p>;
  if (id && state.offer === null) return <p className="text-sm">That offer was not found.</p>;
  return <OfferForm initial={state.offer ?? undefined} nextPriority={state.priority} />;
}