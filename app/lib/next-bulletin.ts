export interface NextBulletin {
  /** Bulletin month label, e.g. "02/2027". */
  forMonth: string;
  /** Typical release window (ISO dates). An observed habit, not an official schedule. */
  windowStart: string;
  windowEnd: string;
  state: "before" | "in-window" | "overdue";
  /** Days until windowStart (before), until windowEnd (in-window), or since windowEnd (overdue). */
  days: number;
}

const WINDOW_START_DAY = 10;
const WINDOW_END_DAY = 20;
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/**
 * The bulletin for month M is usually released around the middle of month M-1.
 * @param latestMonth newest published bulletin month, "YYYY-MM"
 */
export function nextBulletin(latestMonth: string, now: Date): NextBulletin | null {
  const m = /^(\d{4})-(\d{2})$/.exec(latestMonth);
  if (!m) return null;
  let y = Number(m[1]);
  let mo = Number(m[2]) + 1; // next bulletin month
  if (mo > 12) { mo = 1; y += 1; }
  // Release month = month before the bulletin month = the latest published month.
  const relY = Number(m[1]);
  const relM = Number(m[2]);
  const start = Date.UTC(relY, relM - 1, WINDOW_START_DAY);
  const end = Date.UTC(relY, relM - 1, WINDOW_END_DAY);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const day = 86_400_000;
  let state: NextBulletin["state"];
  let days: number;
  if (today < start) { state = "before"; days = Math.round((start - today) / day); }
  else if (today <= end) { state = "in-window"; days = Math.round((end - today) / day); }
  else { state = "overdue"; days = Math.round((today - end) / day); }
  return {
    forMonth: `${String(mo).padStart(2, "0")}/${y}`,
    windowStart: iso(relY, relM, WINDOW_START_DAY),
    windowEnd: iso(relY, relM, WINDOW_END_DAY),
    state,
    days,
  };
}
