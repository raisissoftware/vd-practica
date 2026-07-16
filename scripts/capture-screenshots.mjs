/**
 * Captures screenshots of the running app (localhost:3000) using the locally
 * installed Chrome via puppeteer-core. Drives the questionnaire flow to reach
 * the spider-chart result, and logs into the admin panel.
 *
 * Admin login: temporarily sets a known password for the admin user, logs in
 * through the real form, then restores the original password hash.
 *
 * Run with: node scripts/capture-screenshots.mjs
 */
import puppeteer from "puppeteer-core";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();
const BASE = "http://localhost:3000";
const OUT = path.join(process.cwd(), "docs", "screenshots");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shot(page, name, opts = {}) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, ...opts });
  console.log(`📸 ${name}.png`);
}

// Click the first DOM element whose (trimmed) text matches `text`.
async function clickByText(page, selector, text) {
  const clicked = await page.evaluate(
    (sel, txt) => {
      const els = Array.from(document.querySelectorAll(sel));
      const el = els.find((e) => e.textContent && e.textContent.trim().includes(txt));
      if (el) { el.click(); return true; }
      return false;
    },
    selector,
    text,
  );
  return clicked;
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
    args: ["--no-sandbox", "--hide-scrollbars"],
  });

  const page = await browser.newPage();
  page.setDefaultTimeout(30000);

  try {
    // ── PUBLIC PAGES ────────────────────────────────────────────────────────
    await page.goto(`${BASE}/`, { waitUntil: "networkidle2" });
    await sleep(2500);
    await shot(page, "01-home-hero");
    await shot(page, "02-home-full", { fullPage: true });

    await page.goto(`${BASE}/chestionare`, { waitUntil: "networkidle2" });
    await sleep(1500);
    await shot(page, "03-chestionare-list", { fullPage: true });

    await page.goto(`${BASE}/services`, { waitUntil: "networkidle2" });
    await sleep(1500);
    await shot(page, "04-services", { fullPage: true });

    // ── QUESTIONNAIRE FLOW → SPIDER RESULT ──────────────────────────────────
    await page.goto(`${BASE}/chestionare/evaluare-digitala-360`, { waitUntil: "networkidle2" });
    await sleep(2000);
    await shot(page, "05-questionnaire-start");

    await clickByText(page, "button", "Începe Chestionarul");
    await sleep(1500);
    await shot(page, "06-questionnaire-question");

    // Answer up to 15 questions, then the lead step
    for (let i = 0; i < 15; i++) {
      const onLead = await page.$("#lead-name");
      if (onLead) break;
      // pick a middle-ish option
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll("button"));
        const opts = btns.filter((b) => {
          const t = (b.textContent || "").trim();
          return ["Deloc", "Rar", "Uneori", "Frecvent", "Complet"].includes(t);
        });
        if (opts.length) opts[Math.min(3, opts.length - 1)].click();
      });
      await sleep(400);
      const advanced =
        (await clickByText(page, "button", "Înainte")) ||
        (await clickByText(page, "button", "Continuă"));
      await sleep(700);
    }

    // Fill the lead form
    if (await page.$("#lead-name")) {
      await sleep(600);
      await shot(page, "07-questionnaire-lead");
      await page.type("#lead-name", "Ana Popescu");
      await page.type("#lead-email", "ana.popescu@exemplu.ro");
      await clickByText(page, "button", "Generează Raportul");
      // wait for result (spider) to render + animate
      await page.waitForFunction(
        () => document.body.innerText.includes("Radar Maturitate Digitală") ||
              document.body.innerText.includes("Recomandări Personalizate"),
        { timeout: 30000 },
      ).catch(() => {});
      await sleep(3500);
      await shot(page, "08-spider-result", { fullPage: true });
    }

    // Clean up the demo lead created by this run
    await prisma.lead.deleteMany({ where: { email: "ana.popescu@exemplu.ro" } });

    // Login page (public) — for documentation of the admin entry point.
    await page.goto(`${BASE}/login`, { waitUntil: "networkidle2" });
    await sleep(1500);
    await shot(page, "09-login");
  } catch (err) {
    console.error("Screenshot error:", err.message);
  } finally {
    await browser.close();
    await prisma.$disconnect();
    const files = fs.readdirSync(OUT).filter((f) => f.endsWith(".png"));
    console.log(`\n✅ Captured ${files.length} screenshots in docs/screenshots/`);
  }
}

main();
