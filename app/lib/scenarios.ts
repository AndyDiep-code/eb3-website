/** Three transparent scenarios for when a Priority Date becomes current. */
export interface Scenario {
  key: "slow" | "base" | "fast";
  label: string;
  multiplier: number;
  /** Months until the cutoff reaches the PD; null when the cutoff does not move. */
  months: number | null;
}

export const SCENARIO_DEFS: { key: Scenario["key"]; label: string; multiplier: number; note: string }[] = [
  { key: "slow", label: "Chậm", multiplier: 0.5, note: "Cutoff tiến bằng nửa tốc độ gần đây (có thể do retrogression hoặc hết hạn ngạch)." },
  { key: "base", label: "Trung bình", multiplier: 1, note: "Cutoff tiếp tục tiến với tốc độ trung bình của các kỳ đã công bố." },
  { key: "fast", label: "Nhanh", multiplier: 1.5, note: "Cutoff tiến nhanh hơn 50% (ví dụ spillover cuối năm tài chính)." },
];

/**
 * @param gapDays days between the user's PD and the current Table A cutoff
 * @param avgDaysPerMonth average days the cutoff moved per bulletin month
 */
export function computeScenarios(gapDays: number, avgDaysPerMonth: number): Scenario[] {
  return SCENARIO_DEFS.map(({ key, label, multiplier }) => {
    if (!(gapDays > 0)) return { key, label, multiplier, months: 0 };
    const rate = avgDaysPerMonth * multiplier;
    return { key, label, multiplier, months: rate > 0 ? Math.round(gapDays / rate) : null };
  });
}
