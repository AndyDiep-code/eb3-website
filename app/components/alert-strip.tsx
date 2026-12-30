"use client";

import { useEffect, useState } from "react";
import type { VisaBulletinMonth } from "../visa-bulletin/types";
import { buildAlerts, type HomeAlert } from "../lib/alerts";

/** Computed on the client so "data is stale" reflects today, not build time. */
export function AlertStrip({ months, updated }: { months: VisaBulletinMonth[]; updated: string }) {
  const [alerts, setAlerts] = useState<HomeAlert[]>([]);
  useEffect(() => setAlerts(buildAlerts(months, updated, new Date())), [months, updated]);
  if (alerts.length === 0) return null;
  return (
    <div data-testid="alert-strip" role="region" aria-label="Cảnh báo" className="flex flex-col gap-2">
      {alerts.map((a) => (
        <div
          key={a.id}
          className={`flex flex-wrap items-center justify-between gap-2 rounded-card border px-4 py-2.5 text-sm ${
            a.tone === "warn"
              ? "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
              : "border-border bg-bg-alt text-text"
          }`}
        >
          <span>{a.tone === "warn" ? "⚠️ " : ""}{a.text}</span>
          <a href={a.href} className="font-semibold underline">{a.cta}</a>
        </div>
      ))}
    </div>
  );
}
