import type { VisaBulletinMonth } from "../visa-bulletin/types";

export interface HomeAlert {
  id: string;
  tone: "warn" | "info";
  text: string;
  href: string;
  cta: string;
}

const isDate = (v: string | null): v is string => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Derive honest alerts from the published bulletin data (never invents news). */
export function buildAlerts(months: VisaBulletinMonth[], updatedIso: string, now: Date): HomeAlert[] {
  const out: HomeAlert[] = [];
  const pub = months.filter((m) => m.table_a !== null);
  const last = pub[pub.length - 1];
  const prev = pub[pub.length - 2];
  if (last && prev && isDate(last.table_a) && isDate(prev.table_a) && last.table_a < prev.table_a) {
    out.push({
      id: "retrogression",
      tone: "warn",
      text: `Bảng A lùi (retrogression) trong ${last.label}: ${prev.table_a} → ${last.table_a}.`,
      href: "/visa-bulletin",
      cta: "Xem chi tiết",
    });
  }
  const ageDays = Math.floor((now.getTime() - new Date(updatedIso).getTime()) / 86_400_000);
  if (Number.isFinite(ageDays) && ageDays > 45) {
    out.push({
      id: "stale",
      tone: "info",
      text: `Dữ liệu Visa Bulletin cập nhật ${ageDays} ngày trước. Hãy đối chiếu với travel.state.gov.`,
      href: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html",
      cta: "Mở nguồn chính thức",
    });
  }
  return out;
}
