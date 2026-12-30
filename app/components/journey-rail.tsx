"use client";

import { useEffect, useState } from "react";
import { STAGES, TASK_STORAGE_KEY, currentStage, parseDone, stageProgress } from "../lib/stages";

/** Home-page rail: 7 stages as a compact progress strip and a "next step" card. */
export function JourneyRail() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setDone(parseDone(window.localStorage.getItem(TASK_STORAGE_KEY)));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);
  const started = Object.keys(done).length > 0;
  const current = currentStage(done);
  const p = stageProgress(current, done);

  return (
    <section aria-labelledby="journey-rail-title" data-testid="journey-rail" className="rounded-card border border-border bg-bg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="journey-rail-title" className="text-base font-bold text-text">
          Lộ trình của bạn
        </h2>
        <a href="/lo-trinh" className="text-sm font-semibold text-primary">
          Xem cả 7 giai đoạn →
        </a>
      </div>
      <ol className="mt-3 flex gap-1.5" aria-label="7 giai đoạn">
        {STAGES.map((s) => {
          const sp = stageProgress(s, done);
          const full = ready && sp.done === sp.total;
          const isCur = ready && started && s.slug === current.slug;
          return (
            <li key={s.slug} className="flex-1">
              <a
                href={`/lo-trinh/${s.slug}`}
                aria-label={`Giai đoạn ${s.number}: ${s.title}${isCur ? " (đang ở đây)" : ""}`}
                className={`block h-2 rounded-full ${full ? "bg-accent" : isCur ? "bg-primary" : "bg-border"}`}
              />
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-sm text-text-muted">
        {started ? (
          <>
            Việc tiếp theo: <b className="text-text">{current.title}</b> ({p.done}/{p.total} việc xong).{" "}
            <a href={`/lo-trinh/${current.slug}`} className="font-semibold text-primary">
              Tiếp tục
            </a>
          </>
        ) : (
          <>
            Chưa bắt đầu? Giai đoạn đầu tiên là <b className="text-text">{STAGES[0].title}</b>.{" "}
            <a href={`/lo-trinh/${STAGES[0].slug}`} className="font-semibold text-primary">
              Bắt đầu
            </a>
          </>
        )}
      </p>
    </section>
  );
}
