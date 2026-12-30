import type { Metadata } from "next";
import { buildMetadata } from "../lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Hướng Dẫn Gia Hạn Thẻ Xanh | EB3VIET",
  description: "Tính thời hạn và thời điểm nên nộp đơn gia hạn thẻ xanh (I-90).",
  path: "/renewal-guide",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
