import { CONFIDENCE_META, STALE_AFTER_DAYS, daysSince, formatReviewedDate, type Confidence } from "../lib/trust";

const TONE_CLASS = {
  green: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  amber: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  gray: "bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
} as const;

interface SourceBarProps {
  /** Where the information comes from, e.g. ["travel.state.gov", "NVC"]. */
  sources: string[];
  /** ISO date (YYYY-MM-DD) the content was last checked. */
  reviewed: string;
  confidence?: Confidence;
}

/** Server component: one consistent "where does this come from / how fresh" line. */
export function SourceBar({ sources, reviewed, confidence = "official" }: SourceBarProps) {
  const meta = CONFIDENCE_META[confidence];
  const stale = daysSince(reviewed) > STALE_AFTER_DAYS;
  return (
    <div
      data-testid="source-bar"
      className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-card border border-border bg-bg px-3 py-2 text-xs text-text-muted"
    >
      <span>
        <b className="font-semibold text-text">Nguồn:</b> {sources.join(" · ")}
      </span>
      <span aria-hidden="true">·</span>
      <span>Rà soát: {formatReviewedDate(reviewed)}</span>
      <span title={meta.hint} className={`rounded-full px-2 py-0.5 font-semibold ${TONE_CLASS[meta.tone]}`}>
        {meta.label}
      </span>
      {stale ? (
        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Có thể đã cũ — kiểm tra lại nguồn
        </span>
      ) : null}
    </div>
  );
}
