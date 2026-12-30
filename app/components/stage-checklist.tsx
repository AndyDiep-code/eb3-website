"use client";

import { Annotated } from "./annotated";
import { useEffect, useState } from "react";
import { TASK_STORAGE_KEY, parseDone, stageProgress, type Stage } from "../lib/stages";

/** Task list for one stage. Ticks are saved on this device only (localStorage). */
export function StageChecklist({ stage }: { stage: Stage }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setDone(parseDone(window.localStorage.getItem(TASK_STORAGE_KEY)));
    } catch {
      /* localStorage unavailable (private mode): ticks last for this visit only */
    }
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) delete next[id];
      try {
        window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const { done: doneCount, total } = stageProgress(stage, done);
  const pct = Math.round((doneCount / total) * 100);

  return (
    <section aria-labelledby="tasks-heading" className="rounded-card border border-border bg-bg">
      <div className="flex flex-wrap items-center gap-3 px-5 py-4">
        <h2 id="tasks-heading" className="text-lg font-semibold text-text">
          Việc cần làm
        </h2>
        <span className="text-xs text-text-muted">Tích để lưu tiến độ (lưu trên máy bạn)</span>
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto min-h-[44px] rounded-btn border border-border px-3 text-sm font-semibold text-text hover:bg-bg-alt print:hidden"
        >
          In danh sách
        </button>
      </div>
      <div className="px-5 pb-3">
        <div className="flex items-center gap-3 text-sm text-text-muted">
          <span data-testid="stage-progress">
            {doneCount} / {total} việc
          </span>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={doneCount}
            aria-label="Tiến độ giai đoạn"
            className="h-2 flex-1 rounded-full bg-border"
          >
            <div className="h-2 rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
      <ul>
        {stage.tasks.map((task) => (
          <li key={task.id} className="border-t border-border">
            <label className="flex min-h-[44px] cursor-pointer gap-3 px-5 py-4">
              <input
                type="checkbox"
                checked={!!done[task.id]}
                onChange={() => toggle(task.id)}
                className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
              />
              <span className="flex-1">
                <span className={`block font-semibold ${done[task.id] ? "text-text-muted line-through" : "text-text"}`}>
                  {task.title}
                </span>
                <span className="block text-sm text-text-muted"><Annotated text={task.detail} /></span>
              </span>
            </label>
            {task.href ? (
              <div className="px-5 pb-3 pl-[3.25rem] text-sm">
                <a href={task.href} className="font-semibold text-primary underline-offset-2 hover:underline">
                  {task.linkLabel ?? "Xem thêm"} →
                </a>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
