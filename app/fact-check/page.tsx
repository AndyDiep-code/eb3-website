import { Layout } from "../components/page-layout";
import { SIDEBAR_GROUPS } from "../components/sidebar-data";
import { SourceBar } from "../components/source-bar";
import { ShareButton } from "../components/share-button";
import { buildMetadata } from "../lib/seo";
import { FACT_CHECKS, FACT_CHECK_REVIEWED, VERDICT_LABEL } from "../lib/fact-check";

export const metadata = buildMetadata({
  title: "Tin Đồn Đã Kiểm Tra — EB-3 | EB3VIET",
  description: "Những tin đồn về EB-3 đang lan truyền trong cộng đồng và kết quả đối chiếu với nguồn chính thức.",
  path: "/fact-check",
});

export default function FactCheckPage() {
  return (
    <Layout sidebarGroups={SIDEBAR_GROUPS}>
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-text">Tin đồn đã kiểm tra</h1>
        <p className="mt-2 text-text-muted">
          Tin lan nhanh trên TikTok và Facebook thường chưa có nguồn. Mỗi mục dưới đây ghi rõ kết quả đối chiếu và việc nên làm.
        </p>
        <SourceBar sources={["NVC", "travel.state.gov", "USCIS", "cộng đồng EB3"]} reviewed={FACT_CHECK_REVIEWED} confidence="unverified" />
        <div className="mt-3"><ShareButton title="Tin đồn EB-3 đã kiểm tra" path="/fact-check" /></div>
        <ul className="mt-6 flex flex-col gap-4">
          {FACT_CHECKS.map((f) => (
            <li key={f.id} id={f.id} className="rounded-card border border-border bg-bg p-4">
              <p className="font-semibold text-text">{f.claim}</p>
              <p className="mt-2 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                {VERDICT_LABEL[f.verdict]}
              </p>
              <p className="mt-2 text-sm text-text">{f.result}</p>
              <p className="mt-2 text-sm text-text-muted">
                <b className="text-text">Nên làm:</b> {f.advice}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
