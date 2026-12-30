// Trust metadata shown under data/guidance blocks ("Nguồn · Rà soát · Mức kiểm chứng").
// Pure module (no imports) so it can be unit-tested with `node --test`.

export type Confidence = "official" | "community" | "unverified";

export const CONFIDENCE_META: Record<Confidence, { label: string; hint: string; tone: "green" | "amber" | "gray" }> = {
  official: { label: "Chính thức", hint: "Lấy trực tiếp từ cơ quan chính phủ Mỹ.", tone: "green" },
  community: { label: "Cộng đồng", hint: "Từ bài chia sẻ hoặc hãng luật, chưa đối chiếu trực tiếp với nguồn gốc.", tone: "amber" },
  unverified: { label: "Chưa xác thực", hint: "Tin lan truyền, chưa có nguồn chính thức.", tone: "gray" },
};

/** "2026-12-30" -> "30/12/2026". Returns the input unchanged if it is not an ISO date. */
export function formatReviewedDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

/** Whole days between an ISO date and `now` (never negative). Used to flag stale pages. */
export function daysSince(iso: string, now: Date = new Date()): number {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return 0;
  return Math.max(0, Math.floor((now.getTime() - t) / 86_400_000));
}

export const STALE_AFTER_DAYS = 45;
