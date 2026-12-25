"use client";

import { useEffect } from "react";

// Last-resort boundary: replaces the root layout, so it must render <html>/<body>
// and cannot rely on Tailwind classes or fonts from the layout.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[global error]", error);
  }, [error]);

  return (
    <html lang="vi">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "4rem 1rem" }}>
        <p style={{ fontSize: "1.125rem", fontWeight: 600 }}>Đã xảy ra lỗi. Vui lòng thử lại.</p>
        <button
          type="button"
          onClick={reset}
          style={{ marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: 6, border: 0, background: "#1e40af", color: "#fff", fontWeight: 600 }}
        >
          Thử lại
        </button>
      </body>
    </html>
  );
}
