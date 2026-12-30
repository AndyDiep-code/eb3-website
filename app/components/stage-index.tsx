"use client";

import { useEffect, useState } from "react";
import { STAGES, TASK_STORAGE_KEY, currentStage, parseDone, stageProgress } from "../lib/stages";

/** List of all 7 stages with saved progress; highlights where the user is now. */
export function StageIndex() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      setDone(parseDone(window.localStorage.getItem(TASK_STORAGE_KEY)));
    } catch {
      /* ignore */
    }
  }, []);
  const current = currentStage(done);
  const started = Object.keys(done).length > 0;

  return (
    <ol className="flex flex-col gap-3">
      {STAGES.map((stage) => {
        const p = stageProgress(stage, done);
        const isCurrent = started && stage.slug === current.slug;
        const isDone = p.done === p.total;
        return (
          <li key={stage.slug}>
            <a
              href={`/lo-trinh/${stage.slug}`}
              className={`flex min-h-[44px] items-center gap-4 rounded-card border p-4 text-text no-underline transition-colors hover:bg-bg-alt ${
                isCurrent ? "border-primary bg-primary/5" : "border-border bg-bg"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isDone ? "bg-accent text-white" : isCurrent ? "bg-primary text-white" : "bg-border text-text"
                }`}
              >
                {stage.number}
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{stage.title}</span>
                <span className="block text-sm text-text-muted">{stage.summary}</span>
              </span>
              <span className="shrink-0 text-xs font-semibold text-text-muted">
                {isCurrent ? "Đang ở đây · " : ""}
                {p.done}/{p.total}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
