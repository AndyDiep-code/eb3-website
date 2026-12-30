import { notFound } from "next/navigation";
import { Layout } from "../components/page-layout";
import { SIDEBAR_GROUPS } from "../components/sidebar-data";
import { SourceBar } from "../components/source-bar";
import { ShareButton } from "../components/share-button";
import { StageChecklist } from "../components/stage-checklist";
import { STAGES, getStage, neighbours } from "../lib/stages";

/** Shared body of every /lo-trinh/<stage> page (one static route per stage). */
export function StageView({ slug }: { slug: string }) {
  const stage = getStage(slug);
  if (!stage) notFound();
  const { prev, next } = neighbours(stage.slug);

  return (
    <Layout sidebarGroups={SIDEBAR_GROUPS}>
      <div className="mx-auto w-full max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
          <a href="/lo-trinh" className="text-primary hover:underline">
            Lộ trình
          </a>{" "}
          › Giai đoạn {stage.number}
        </nav>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-primary">Giai đoạn {stage.number} / {STAGES.length}</p>
        <h1 className="mt-1 text-2xl font-bold text-text sm:text-3xl">{stage.title}</h1>
        <p className="mt-2 max-w-2xl text-text-muted">{stage.summary}</p>
        <SourceBar sources={stage.sources} reviewed={stage.reviewed} confidence={stage.confidence} />
        <div className="mt-3"><ShareButton title={stage.title} path={`/lo-trinh/${stage.slug}`} /></div>

        {stage.warning ? (
          <div role="note" className="mt-4 rounded-card border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
            <b>Lưu ý:</b> {stage.warning}
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <StageChecklist stage={stage} />
            <section className="rounded-card border border-border bg-bg p-5">
              <h2 className="text-lg font-semibold text-text">Lỗi hay gặp</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-text-muted">
                {stage.mistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          </div>
          <aside className="flex w-full flex-col gap-4 lg:w-72 lg:shrink-0">
            <nav aria-label="Các giai đoạn" className="rounded-card border border-border bg-bg p-4">
              <h2 className="text-sm font-semibold text-text">Các giai đoạn</h2>
              <ol className="mt-2 flex flex-col gap-0.5 text-sm">
                {STAGES.map((s) => (
                  <li key={s.slug}>
                    <a
                      href={`/lo-trinh/${s.slug}`}
                      aria-current={s.slug === stage.slug ? "page" : undefined}
                      className={`block rounded-md px-2 py-1.5 ${s.slug === stage.slug ? "bg-primary/10 font-bold text-text" : "text-text-muted hover:bg-bg-alt"}`}
                    >
                      {s.number} · {s.short}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {stage.related.length > 0 ? (
              <div className="rounded-card border border-border bg-bg p-4">
                <h2 className="text-sm font-semibold text-text">Liên quan</h2>
                <ul className="mt-2 space-y-1 text-sm">
                  {stage.related.map((r) => (
                    <li key={r.href}>
                      <a href={r.href} className="text-primary hover:underline">
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          {prev ? (
            <a href={`/lo-trinh/${prev.slug}`} className="min-h-[44px] rounded-btn border border-border px-4 py-2.5 text-sm font-semibold text-text hover:bg-bg-alt">
              ← {prev.short}
            </a>
          ) : <span />}
          {next ? (
            <a href={`/lo-trinh/${next.slug}`} className="min-h-[44px] rounded-btn bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90">
              {next.short} →
            </a>
          ) : null}
        </div>
      </div>
    </Layout>
  );
}
