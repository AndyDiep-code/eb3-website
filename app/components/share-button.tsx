"use client";

import { useState } from "react";

/** Native share sheet on phones (includes Zalo); otherwise Facebook + copy link. */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const url = `https://eb3viet.com${path}`;

  async function share() {
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
      setState("failed");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2" data-testid="share">
      <button
        type="button"
        onClick={share}
        className="min-h-[44px] rounded-btn border border-border bg-bg px-3 text-sm font-semibold text-text hover:bg-bg-alt"
      >
        Chia sẻ trang này
      </button>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] content-center rounded-btn border border-border px-3 text-sm text-text no-underline hover:bg-bg-alt"
      >
        Facebook
      </a>
      <span role="status" aria-live="polite" className="text-xs text-text-muted">
        {state === "copied" ? "Đã sao chép liên kết" : state === "failed" ? `Sao chép thủ công: ${url}` : ""}
      </span>
    </span>
  );
}
