// Smoke test against the REAL Worker runtime (wrangler dev on the OpenNext
// bundle), not `next start`. Next 16.5.x built fine and passed tsc/CI but
// crashed at runtime inside the Worker (Cloudflare 1101), taking the site down;
// only a test like this catches that class of failure.
//
// Usage: npm run build:cf && npm run smoke   (or: node scripts/smoke.mjs --url http://host)
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const PORT = 8799;
const urlArg = process.argv.indexOf("--url");
const BASE = urlArg > -1 ? process.argv[urlArg + 1] : `http://localhost:${PORT}`;

/** [path, expected status, [substrings that must appear in the body]] */
const CHECKS = [
  ["/", 200, ['lang="vi"', "EB3VIET", "skip-link", 'aria-label="Điều hướng chính"', "Điều hướng nhanh"]],
  ["/visa-bulletin", 200, ["Visa Bulletin", "source-bar", "Nguồn:"]],
  ["/news", 200, []],
  ["/tracker", 200, []],
  ["/glossary", 200, ["203(g)"]],
  ["/timeline-estimator", 200, ["Timeline Ước Tính"]],
  ["/fact-check", 200, ["Tin đồn đã kiểm tra", "source-bar"]],
  ["/faq", 200, []],
  ["/guides", 200, []],
  ["/lo-trinh", 200, ["Lộ trình EB-3", "/lo-trinh/ds260"]],
  ["/lo-trinh/ds260", 200, ["data-testid=\"share\"", "DS-260", "Việc cần làm", "source-bar"]],
  ["/lo-trinh/perm", 200, ["PERM"]],
  ["/lo-trinh/khong-co", 404, []],
  ["/api/visa-bulletin", 200, ['"fy":', '"months"']],
  ["/sitemap.xml", 200, ["<urlset", "https://eb3viet.com/visa-bulletin"]],
  ["/og-image.png", 200, []],
  ["/robots.txt", 200, ["Sitemap:"]],
  ["/this-route-does-not-exist", 404, []],
];

async function waitReady(timeoutMs) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try { const r = await fetch(BASE + "/"); if (r.status === 200) { await r.text(); return; } } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("worker did not become ready");
}

let child;
if (urlArg === -1) {
  if (!existsSync(".open-next/worker.js")) {
    console.error("Missing .open-next/worker.js — run `npm run build:cf` first.");
    process.exit(2);
  }
  child = spawn("npx", ["wrangler", "dev", "-c", "wrangler.jsonc", "--port", String(PORT)], { stdio: "ignore" });
}

let failed = 0;
try {
  await waitReady(90_000);
  for (const [path, status, needles] of CHECKS) {
    const res = await fetch(BASE + path, { redirect: "manual" });
    const body = await res.text();
    const problems = [];
    if (res.status !== status) problems.push(`status ${res.status} != ${status}`);
    for (const n of needles) if (!body.includes(n)) problems.push(`missing "${n}"`);
    if (/error code: 1101|Internal Server Error/.test(body) && status === 200) problems.push("worker error page");
    console.log(`${problems.length ? "FAIL" : "ok  "} ${path}${problems.length ? "  → " + problems.join("; ") : ""}`);
    if (problems.length) failed++;
  }
  // Security headers must survive the Worker.
  const home = await fetch(BASE + "/");
  for (const h of ["x-content-type-options", "x-frame-options"]) {
    const ok = home.headers.has(h);
    console.log(`${ok ? "ok  " : "FAIL"} header ${h}`);
    if (!ok) failed++;
  }
} catch (e) {
  console.error("FAIL", e.message);
  failed++;
} finally {
  child?.kill("SIGTERM");
}
console.log(failed ? `\n${failed} check(s) failed` : "\nall smoke checks passed");
process.exit(failed ? 1 : 0);
