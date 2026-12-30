// Mirrors root-level *.html files into public/ so Next.js bundles them.
// Skips any HTML file that has a corresponding app/<name>/page.tsx —
// those routes are served by Next.js and the static file would shadow them
// (Cloudflare assets html_handling serves about.html at /about, which
// takes priority over the worker unless listed in run_worker_first).
import { readdirSync, copyFileSync, mkdirSync, rmSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = join(ROOT, "public");

// Root-level images (og-*.png etc.) are referenced by absolute URLs in metadata.
const ROOT_IMAGES = readdirSync(ROOT).filter((n) => /\.(png|jpe?g|webp|ico|svg)$/i.test(n));
const EXTRA_ROOT_FILES = ["ads.txt", "robots.txt", ...ROOT_IMAGES];

rmSync(PUBLIC_DIR, { recursive: true, force: true });
mkdirSync(PUBLIC_DIR);

const htmlFiles = readdirSync(ROOT).filter((name) => name.endsWith(".html"));

let copied = 0;
let skipped = 0;
for (const name of htmlFiles) {
  const basename = name.replace(/\.html$/, "");
  // index.html maps to / which is served by app/page.tsx (not app/index/page.tsx)
  const isIndexPage = basename === "index" && existsSync(join(ROOT, "app", "page.tsx"));
  if (isIndexPage || existsSync(join(ROOT, "app", basename, "page.tsx"))) {
    skipped++;
    continue; // Next.js route owns this URL — don't shadow it
  }
  copyFileSync(join(ROOT, name), join(PUBLIC_DIR, name));
  copied++;
}

let extraCount = 0;
for (const name of EXTRA_ROOT_FILES) {
  try {
    copyFileSync(join(ROOT, name), join(PUBLIC_DIR, name));
    extraCount++;
  } catch {
    console.warn(`sync-public-html: WARN ${name} not found at repo root, skipped`);
  }
}

console.log(`sync-public-html: copied ${copied} html files, skipped ${skipped} (have Next.js route), +${extraCount} extra`);

// ─── sitemap.xml ────────────────────────────────────────────────────────────
// Generated from app/ so new routes can never be forgotten. Written as a
// static asset (served by Cloudflare assets, no Worker execution) instead of an
// app/sitemap.ts route handler, which the OpenNext worker cannot serve.
const SITE = "https://eb3viet.com";
const EXCLUDE = new Set(["api", "components"]);
const PRIORITY = { "": 1.0, start: 0.9, "visa-bulletin": 0.9, news: 0.9, guides: 0.8, jobs: 0.8, faq: 0.8, tracker: 0.8, interview: 0.8, documents: 0.8, "case-studies": 0.8 };
const WEEKLY = new Set(["", "news", "visa-bulletin", "perm-tracker"]);

const routes = readdirSync(join(ROOT, "app"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !EXCLUDE.has(d.name) && !/^[_(\[]/.test(d.name) && existsSync(join(ROOT, "app", d.name, "page.tsx")))
  .map((d) => d.name)
  .sort();

// Nested static routes (app/lo-trinh/<stage>/page.tsx).
const nested = [];
for (const parent of ["lo-trinh"]) {
  const dir = join(ROOT, "app", parent);
  if (!existsSync(dir)) continue;
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (d.isDirectory() && existsSync(join(dir, d.name, "page.tsx"))) nested.push(`${parent}/${d.name}`);
  }
}
const allRoutes = [...routes, ...nested].sort();

const urls = ["", ...allRoutes].map((r) => {
  const loc = r ? `${SITE}/${r}` : `${SITE}/`;
  const freq = WEEKLY.has(r) ? "weekly" : "monthly";
  return `  <url><loc>${loc}</loc><changefreq>${freq}</changefreq><priority>${(PRIORITY[r] ?? 0.6).toFixed(1)}</priority></url>`;
});
writeFileSync(
  join(PUBLIC_DIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`sync-public-html: wrote sitemap.xml with ${urls.length} urls`);
