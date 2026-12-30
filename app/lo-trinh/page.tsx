import type { Metadata } from "next";
import { Layout } from "../components/page-layout";
import { SIDEBAR_GROUPS } from "../components/sidebar-data";
import { SourceBar } from "../components/source-bar";
import { StageIndex } from "../components/stage-index";
import { buildMetadata } from "../lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Lộ Trình EB-3 — 7 Giai Đoạn Từ Chọn Agency Đến Sang Mỹ | EB3VIET",
  description:
    "Hành trình EB-3 Other Workers chia thành 7 giai đoạn, mỗi giai đoạn có danh sách việc cần làm, lỗi hay gặp và công cụ liên quan. Tiến độ lưu trên máy bạn.",
  path: "/lo-trinh",
});

export default function LoTrinhPage() {
  return (
    <Layout sidebarGroups={SIDEBAR_GROUPS}>
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-text">Lộ trình EB-3 của bạn</h1>
        <p className="mt-2 text-text-muted">
          Bảy giai đoạn từ chọn employer đến những tuần đầu ở Mỹ. Chọn một giai đoạn để xem danh sách việc cần làm; tiến độ
          được lưu trên máy bạn, không gửi đi đâu.
        </p>
        <SourceBar sources={["USCIS", "DOL", "travel.state.gov", "kinh nghiệm cộng đồng"]} reviewed="2026-12-30" confidence="community" />
        <div className="mt-6">
          <StageIndex />
        </div>
      </div>
    </Layout>
  );
}
