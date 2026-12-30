// ─── Timeline Estimator page (server component) ──────────────────────────────
// Passes static VB data as initialData so first render is instant.

import staticVbData from "../../data/visa-bulletin.json";
import type { VisaBulletinData } from "../visa-bulletin/types";
import { TimelineEstimator } from "../components/timeline-estimator";
import { Layout } from "../components/page-layout";
import { SIDEBAR_GROUPS } from "../components/sidebar-data";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Timeline Ước Tính — EB3VIET",
  description: "Ước tính thời điểm Priority Date của bạn đến lượt, dựa trên dữ liệu Visa Bulletin EB-3 Other Workers.",
  path: "/timeline-estimator",
});

export default function TimelineEstimatorPage() {
  return (
    <Layout sidebarGroups={SIDEBAR_GROUPS}>
      <div className="mx-auto w-full max-w-2xl">
        <TimelineEstimator initialData={staticVbData as VisaBulletinData} />
      </div>
    </Layout>
  );
}
