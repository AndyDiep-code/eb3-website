// Browser tests against the real Worker runtime (wrangler dev on the OpenNext bundle).
//   npm run build:cf && npm run e2e         (spawns wrangler dev itself)
//   node tests/e2e/browser.mjs --url http://localhost:8799 [--shots dir]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };
const PORT = 8798;
const BASE = arg("--url") ?? `http://localhost:${PORT}`;
const SHOTS = arg("--shots");
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

let child;
if (!arg("--url")) child = spawn("npx", ["wrangler", "dev", "-c", "wrangler.jsonc", "--port", String(PORT)], { stdio: "ignore" });

const results = [];
async function check(name, fn) {
  try { await fn(); results.push([true, name]); console.log("ok   " + name); }
  catch (e) { results.push([false, name]); console.log("FAIL " + name + "\n     " + String(e.message).split("\n")[0]); }
}
const assert = (c, m) => { if (!c) throw new Error(m); };

async function waitReady() {
  const end = Date.now() + 90_000;
  while (Date.now() < end) {
    try { const r = await fetch(BASE + "/"); if (r.status === 200) { await r.text(); return; } } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("server not ready");
}

const PAGES = ["/", "/visa-bulletin", "/news", "/lo-trinh", "/lo-trinh/ds260", "/tracker", "/glossary", "/faq", "/guides", "/timeline-estimator", "/fact-check"];

try {
  await waitReady();
  const browser = await chromium.launch();

  // Desktop and mobile contexts.
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "vi-VN" });
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "vi-VN" });

  // Third-party ad/analytics scripts are out of scope (AdSense throws its own TagError).
  const BLOCK = /googlesyndication|doubleclick|googletagmanager|google-analytics|adservice/;
  for (const c of [desktop, mobile]) await c.route((u) => BLOCK.test(u.href), (r) => r.abort());

  for (const [label, ctx] of [["desktop", desktop], ["mobile", mobile]]) {
    for (const path of PAGES) {
      await check(`${label} ${path}: no console/page errors, single h1, no horizontal overflow`, async () => {
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        page.on("console", (m) => { if (m.type() === "error" && !/adsbygoogle|googlesyndication|favicon|Failed to load resource/i.test(m.text())) errors.push(m.text()); });
        await page.goto(BASE + path, { waitUntil: "networkidle" });
        const info = await page.evaluate(() => ({
          h1: document.querySelectorAll("h1").length,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          unnamedButtons: [...document.querySelectorAll("button")].filter((b) => !(b.textContent || "").trim() && !b.getAttribute("aria-label")).length,
          imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
        }));
        if (SHOTS) await page.screenshot({ path: `${SHOTS}/${label}${path.replace(/\//g, "_") || "_home"}.png`, fullPage: true });
        await page.close();
        assert(errors.length === 0, "errors: " + errors.slice(0, 2).join(" | "));
        assert(info.h1 === 1, `h1 count = ${info.h1}`);
        assert(info.overflow <= 1, `horizontal overflow ${info.overflow}px`);
        assert(info.unnamedButtons === 0, `${info.unnamedButtons} button(s) without accessible name`);
        assert(info.imgsNoAlt === 0, `${info.imgsNoAlt} img without alt`);
      });
    }
  }

  await check("desktop: section menu opens, lists links, closes on Escape", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const btn = page.getByRole("button", { name: /Lộ trình/ }).first();
    await btn.click();
    assert(await page.locator("#site-nav-panel").isVisible(), "panel not visible");
    assert((await page.locator('#site-nav-panel a[href="/lo-trinh/ds260"], #site-nav-panel a[href="/ds260-guide"]').count()) > 0, "expected links missing");
    await page.keyboard.press("Escape");
    assert(!(await page.locator("#site-nav-panel").isVisible().catch(() => false)), "panel did not close");
    await page.close();
  });

  await check("desktop: skip link is the first Tab stop and targets main", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/glossary", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    const href = await page.evaluate(() => document.activeElement?.getAttribute("href"));
    assert(href === "#main-content", "first tab stop = " + href);
    await page.close();
  });

  await check("mobile: bottom nav visible, menu drawer opens", async () => {
    const page = await mobile.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    assert(await page.getByRole("navigation", { name: "Điều hướng nhanh" }).isVisible(), "bottom nav hidden");
    await page.getByRole("button", { name: "Mở menu" }).click();
    assert(await page.getByRole("navigation", { name: "Menu" }).isVisible(), "drawer did not open");
    await page.close();
  });

  await check("stage checklist: ticks persist across reload (localStorage)", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/lo-trinh/ds260", { waitUntil: "networkidle" });
    const boxes = page.locator('main input[type="checkbox"]');
    const n = await boxes.count();
    assert(n >= 3, "expected checkboxes, got " + n);
    await boxes.nth(0).check();
    await boxes.nth(1).check();
    assert(/2 \/ \d+ việc/.test(await page.getByTestId("stage-progress").innerText()), "progress text did not update");
    await page.reload({ waitUntil: "networkidle" });
    assert(await page.locator('main input[type="checkbox"]').nth(0).isChecked(), "tick lost after reload");
    assert(/2 \/ \d+ việc/.test(await page.getByTestId("stage-progress").innerText()), "progress lost after reload");
    // Corrupt storage must not crash the page.
    await page.evaluate(() => localStorage.setItem("eb3viet:stage-tasks:v1", "{broken"));
    await page.reload({ waitUntil: "networkidle" });
    assert(await page.locator("h1").count() === 1, "page broke on corrupt storage");
    await page.close();
  });

  await check("journey index highlights progress after ticking tasks", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/lo-trinh/chon-agency", { waitUntil: "networkidle" });
    await page.locator('main input[type="checkbox"]').nth(0).check();
    await page.goto(BASE + "/lo-trinh", { waitUntil: "networkidle" });
    assert((await page.getByText("Đang ở đây").count()) > 0, "current stage not highlighted");
    await page.close();
  });

  await check("home journey rail shows the next step after ticking tasks", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/lo-trinh/chon-agency", { waitUntil: "networkidle" });
    await page.locator('main input[type="checkbox"]').nth(0).check();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const text = await page.getByTestId("journey-rail").innerText();
    assert(/Việc tiếp theo/.test(text), "rail did not show next step: " + text.slice(0, 120));
    await page.close();
  });

  await check("timeline estimator shows 3 scenarios and the retrogression caveat", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/timeline-estimator", { waitUntil: "networkidle" });
    await page.fill("#te-pd-input", "2025-06-01");
    const box = page.getByTestId("scenarios");
    await box.waitFor({ timeout: 5000 });
    const t = await box.innerText();
    assert(/Chậm/.test(t) && /Trung bình/.test(t) && /Nhanh/.test(t) && /retrogression/.test(t), "scenario text missing: " + t.slice(0, 150));
    await page.close();
  });

  await check("glossary tooltips, share button and I-140 bars render", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/lo-trinh/ds260", { waitUntil: "networkidle" });
    assert((await page.locator("main abbr[title]").count()) > 0, "no glossary abbr on stage page");
    assert((await page.getByTestId("share").count()) === 1, "share control missing");
    await page.goto(BASE + "/visa-bulletin", { waitUntil: "networkidle" });
    assert((await page.getByTestId("i140-bars").locator("li").count()) >= 4, "I-140 bars missing");
    await page.close();
  });

  await check("home shows next-bulletin card with the 'not official' caveat", async () => {
    const page = await desktop.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const t = await page.getByTestId("next-bulletin").innerText();
    assert(/Visa Bulletin tháng \d{2}\/\d{4}/.test(t) && /không phải lịch chính thức/.test(t), "card text wrong: " + t.slice(0, 120));
    await page.close();
  });

  await browser.close();
} catch (e) {
  console.log("FAIL harness: " + e.message);
  results.push([false, "harness"]);
} finally {
  child?.kill("SIGTERM");
}
const failed = results.filter(([ok]) => !ok).length;
console.log(failed ? `\n${failed} browser check(s) failed` : `\nall ${results.length} browser checks passed`);
process.exit(failed ? 1 : 0);
