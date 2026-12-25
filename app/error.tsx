"use client";

import { useEffect } from "react";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-lg font-semibold text-text">Đã xảy ra lỗi. Vui lòng thử lại.</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-btn bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Thử lại
        </button>
        <a href="/" className="rounded-btn border border-border px-4 py-2 text-sm font-semibold text-text">
          Về trang chủ
        </a>
      </div>
    </div>
  );
}
