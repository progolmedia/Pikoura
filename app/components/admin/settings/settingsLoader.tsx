"use client";

import { useEffect, useState } from "react";
import { getSiteSettingsDoc } from "../../../lib/admin/siteSettings";
import type { SiteSettings } from "../../../lib/types";
import SettingsForm from "./settingsForm";

export default function SettingsLoader() {
  const [data, setData] = useState<SiteSettings | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getSiteSettingsDoc()
      .then(setData)
      .catch(() => setError("Could not load the site settings."));
  }, []);

  if (error) return <p role="alert" className="text-sm">{error}</p>;
  if (!data) return <p className="text-sm text-subtle">Loading…</p>;
  return <SettingsForm initial={data} />;
}