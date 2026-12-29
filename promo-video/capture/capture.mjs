// Captures crisp stills of the running portfolio for the promo video.
// Usage: start the site (npm run build && npx next start -p 3211), then `npm run capture`.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const BASE = process.env.SITE_URL ?? "http://localhost:3211";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "raw");
mkdirSync(OUT, { recursive: true });
const out = (n) => path.join(OUT, n);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function revealAll(page) {
  // scroll through the page so every whileInView reveal has fired
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await wait(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(800);
}

async function shootSection(page, id, name) {
  const el = page.locator(`#${id}`).first();
  await el.scrollIntoViewIfNeeded();
  await wait(900);
  await el.screenshot({ path: out(name), animations: "disabled" });
  console.log("✓", name);
}

const browser = await chromium.launch({ channel: "chrome" });

// ── Desktop, dark ──
{
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2, colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await wait(2500);
  await page.screenshot({ path: out("hero.png") });
  console.log("✓ hero.png");

  await revealAll(page);
  // hide the floating nav + progress bar so they don't land inside section crops
  const hideNav = await page.addStyleTag({ content: "header, header ~ div.fixed, div.fixed.top-0 { visibility: hidden !important; }" });
  for (const [id, name] of [
    ["about", "about.png"],
    ["work", "work.png"],
    ["projects", "projects.png"],
    ["skills", "skills.png"],
    ["experience", "journey.png"],
    ["achievements", "achievements.png"],
    ["certifications", "certs.png"],
    ["activity", "activity.png"],
    ["writing", "writing.png"],
    ["contact", "contact.png"],
  ]) {
    try {
      await shootSection(page, id, name);
    } catch (e) {
      console.log("✗", name, e.message.split("\n")[0]);
    }
  }

  // Ask my portfolio — real query, real results
  await page.locator("#ask").scrollIntoViewIfNeeded();
  await wait(600);
  await shootSection(page, "ask", "ask-empty.png");
  await page.locator('#ask input').fill("Has she shipped anything with evaluation metrics?");
  await page.locator('#ask button[type="submit"]').click();
  await wait(1200);
  await shootSection(page, "ask", "ask-results.png");

  // Command palette (Ctrl+K)
  await hideNav.evaluate((n) => n.remove());
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(800);
  await page.keyboard.press("Control+k");
  await wait(600);
  await page.screenshot({ path: out("palette-open.png") });
  await page.keyboard.type("rag", { delay: 80 });
  await wait(600);
  await page.screenshot({ path: out("palette-rag.png") });
  console.log("✓ palette");
  await page.keyboard.press("Escape");
  await wait(400);

  // Full-page overview at 1x for the long scroll scene
  const ctx1 = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "dark" });
  const p1 = await ctx1.newPage();
  await p1.goto(BASE, { waitUntil: "networkidle" });
  await wait(2000);
  await revealAll(p1);
  await p1.screenshot({ path: out("fullpage.png"), fullPage: true });
  console.log("✓ fullpage.png");
  await ctx1.close();

  // Light theme
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
  await wait(800);
  await page.screenshot({ path: out("hero-light.png") });
  await shootSection(page, "work", "work-light.png");
  console.log("✓ light");

  // Project page + share image
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  for (const slug of ["hybrid-rag-eval", "flake-doctor", "visashield"]) {
    await page.goto(`${BASE}/projects/${slug}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    await wait(1800);
    await page.screenshot({ path: out(`project-${slug}.png`) });
    console.log("✓ project", slug);
  }
  for (const slug of ["hybrid-rag-eval", "flake-doctor", "kharcha"]) {
    await page.goto(`${BASE}/projects/${slug}/opengraph-image`, { waitUntil: "networkidle" });
    await page.locator("img").screenshot({ path: out(`og-${slug}.png`) });
  }
  console.log("✓ og images");
  await ctx.close();
}

// ── Mobile ──
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    colorScheme: "dark",
  });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await wait(2500);
  await page.screenshot({ path: out("m-hero.png") });
  await revealAll(page);
  for (const id of ["work", "ask", "activity"]) {
    await page.locator(`#${id}`).first().scrollIntoViewIfNeeded();
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "start" }), id);
    await wait(900);
    await page.screenshot({ path: out(`m-${id}.png`) });
  }
  console.log("✓ mobile");
  await ctx.close();
}

await browser.close();
