"use client";

import { useEffect, useState } from "react";
import type { VisaBulletinMonth } from "../visa-bulletin/types";
import { nextBulletin, type NextBulletin } from "../lib/next-bulletin";

const fmt = (iso: string) => iso.split("-").reverse().join("/");

/** Client-side so the countdown reflects today, not build time. Window is a habit, not a schedule. */
export function NextBulletinCard({ months }: { months: VisaBulletinMonth[] }) {
  const [nb, setNb] = useState<NextBulletin | null>(null);
  useEffect(() => {
    const published = months.filter((m) => m.table_a !== null);
    const last = published[published.length - 1];
    if (last) setNb(nextBulletin(last.month, new Date()));
  }, [months]);
  if (!nb) return null;
  const msg =
    nb.state === "before"
      ? `còn khoảng ${nb.days} ngày tới khoảng thời gian thường công bố`
      : nb.state === "in-window"
        ? `đang trong khoảng thời gian thường công bố (còn ${nb.days} ngày nữa là hết khoảng này)`
        : `đã quá khoảng thường lệ ${nb.days} ngày, hãy kiểm tra travel.state.gov`;
  return (
    <div data-testid="next-bulletin" className="rounded-card border border-border bg-bg px-4 py-2.5 text-sm text-text">
      <b>Visa Bulletin tháng {nb.forMonth}:</b> {msg}.{" "}
      <span className="text-text-muted">
        Thường ra khoảng {fmt(nb.windowStart)}–{fmt(nb.windowEnd)}; đây là thói quen quan sát được, không phải lịch chính thức.
      </span>
    </div>
  );
}
