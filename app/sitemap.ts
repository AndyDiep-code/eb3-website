import type { MetadataRoute } from "next";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Generated at build time from the app/ directory, so new routes can never be
// forgotten (the old hand-maintained sitemap.xml had drifted by 16 pages).
const SITE = "https://eb3viet.com";

const EXCLUDE = new Set(["api", "components"]);

const PRIORITY: Record<string, number> = {
  "": 1.0,
  start: 0.9,
  "visa-bulletin": 0.9,
  news: 0.9,
  guides: 0.8,
  jobs: 0.8,
  faq: 0.8,
  tracker: 0.8,
  interview: 0.8,
  documents: 0.8,
  "case-studies": 0.8,
};

const WEEKLY = new Set(["", "news", "visa-bulletin", "perm-tracker"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = join(process.cwd(), "app");
  const routes = readdirSync(appDir, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        !EXCLUDE.has(d.name) &&
        !d.name.startsWith("_") &&
        !d.name.startsWith("(") &&
        !d.name.startsWith("[") &&
        existsSync(join(appDir, d.name, "page.tsx")),
    )
    .map((d) => d.name)
    .sort();

  return ["", ...routes].map((route) => ({
    url: route ? `${SITE}/${route}` : `${SITE}/`,
    changeFrequency: WEEKLY.has(route) ? "weekly" : "monthly",
    priority: PRIORITY[route] ?? 0.6,
  }));
}
