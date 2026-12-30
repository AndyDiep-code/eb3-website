export interface AnnotTerm { abbr: string; full: string; vi: string }
export interface Segment { text: string; term?: AnnotTerm }

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Split text into segments, marking the FIRST occurrence of each known abbreviation. */
export function annotate(text: string, terms: AnnotTerm[]): Segment[] {
  const sorted = [...terms].sort((a, b) => b.abbr.length - a.abbr.length);
  const byAbbr = new Map(sorted.map((t) => [t.abbr, t]));
  const re = new RegExp(`(?<![\\w-])(${sorted.map((t) => escape(t.abbr)).join("|")})(?![\\w-])`, "g");
  const seen = new Set<string>();
  const out: Segment[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], term: byAbbr.get(m[1]) });
    last = m.index! + m[1].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
