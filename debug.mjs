/**
 * Playwright debug script for Hermon Ind Limited single-page site.
 * - Tests 375 / 768 / 1280 viewports in light + dark color schemes
 * - Collects console errors, page errors, failed requests
 * - Checks horizontal overflow, broken images, dead anchor links
 * - Exercises interactive UI: FAQ accordion, portfolio filter, theme toggle,
 *   mobile menu, contact form, newsletter signup
 * - Saves full-page screenshots to ./debug-shots/
 *
 * Run:  node debug.mjs   (dev server must be running on :5173)
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:5173';
const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
];

mkdirSync('debug-shots', { recursive: true });

const browser = await chromium.launch();
const report = [];

/* ---------- Responsive + color-scheme sweep ---------- */

for (const vp of VIEWPORTS) {
  for (const scheme of ['light', 'dark']) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      colorScheme: scheme,
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    page.on('requestfailed', (r) => failedRequests.push(`${r.url()} → ${r.failure()?.errorText}`));

    await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(1500);

    // scroll through the page to trigger lazy-loaded images
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.75;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    // give images a grace period to finish decoding
    await page
      .waitForFunction(() => [...document.images].every((i) => i.complete), { timeout: 6000 })
      .catch(() => {});
    await page.waitForTimeout(600);

    const audit = await page.evaluate(() => {
      const el = document.documentElement;
      return {
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        brokenImages: [...document.images]
          .filter((i) => i.complete && i.naturalWidth === 0)
          .map((i) => i.src),
        deadAnchors: [...document.querySelectorAll('a[href^="#"]')]
          .map((a) => a.getAttribute('href'))
          .filter((h) => h && h.length > 1 && !document.getElementById(h.slice(1))),
        h1Count: document.querySelectorAll('h1').length,
        imgCount: document.images.length,
        fontOswald: document.fonts.check('16px Oswald'),
        fontNoto: document.fonts.check('16px "Noto Sans TC"'),
        fontManrope: document.fonts.check('16px Manrope'),
      };
    });

    const entry = {
      viewport: vp.name,
      scheme,
      hOverflow: audit.scrollWidth > audit.clientWidth + 1,
      ...audit,
      consoleErrors,
      pageErrors,
      failedRequests,
    };
    report.push(entry);

    if (scheme === 'dark') {
      await page.screenshot({ path: `debug-shots/${vp.name}-dark.png`, fullPage: true });
    } else if (vp.name === 'desktop-1280') {
      await page.screenshot({ path: 'debug-shots/desktop-1280-light.png', fullPage: true });
    }
    await context.close();
  }
}

/* ---------- Desktop interaction tests ---------- */

async function interactionTests(width, height, label) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(800);
  const t = {};

  try {
    // 1. FAQ accordion
    const q1 = page.locator('#faq-btn-0');
    await q1.scrollIntoViewIfNeeded();
    const before = await q1.getAttribute('aria-expanded');
    await q1.click();
    await page.waitForTimeout(350);
    const after = await q1.getAttribute('aria-expanded');
    t.faqAccordion = { before, after, ok: before === 'true' && after === 'false' };
    await q1.click(); // re-open

    // 2. Portfolio filter
    const allCount = await page.locator('#work figure').count();
    await page.getByRole('button', { name: '智慧家居', exact: true }).click();
    await page.waitForTimeout(500);
    const filteredCount = await page.locator('#work figure').count();
    t.portfolioFilter = { allCount, filteredCount, ok: allCount === 6 && filteredCount === 2 };
    await page.getByRole('button', { name: '全部', exact: true }).click();

    // 3. Theme toggle
    const wasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await page.getByRole('button', { name: /切換至/ }).first().click();
    const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    t.themeToggle = { wasDark, isDark, ok: wasDark !== isDark };
    await page.getByRole('button', { name: /切換至/ }).first().click(); // restore

    // 4. Contact form submit → success state
    await page.fill('#cf-name', 'Playwright 測試');
    await page.fill('#cf-email', 'debug@test.dev');
    await page.selectOption('#cf-type', { index: 1 });
    await page.fill('#cf-message', 'Playwright 自動除錯測試訊息。');
    await page.locator('#contact button[type="submit"]').click();
    await page.getByText('訊息已送出').waitFor({ timeout: 3000 });
    t.contactForm = { ok: true };

    // 5. Newsletter signup
    await page.fill('#newsletter-email', 'debug@test.dev');
    await page.locator('form[aria-label="電子報訂閱"] button').click();
    await page.getByText('subscribed').waitFor({ timeout: 3000 });
    t.newsletter = { ok: true };
  } catch (e) {
    t.error = String(e).slice(0, 300);
  }
  report.push({ viewport: label, interactions: t });
  await context.close();
}

/* ---------- Mobile menu test ---------- */

async function mobileMenuTest() {
  const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(800);
  const t = {};
  try {
    await page.getByRole('button', { name: '開啟選單' }).click();
    await page.waitForTimeout(400);
    const opened = await page.locator('#mobile-menu').isVisible();
    const expanded = await page.getByRole('button', { name: /選單/ }).getAttribute('aria-expanded');
    // click first nav link → menu should close and navigate
    await page.locator('#mobile-menu a', { hasText: '服務' }).click();
    await page.waitForTimeout(900);
    const closed = !(await page.locator('#mobile-menu').isVisible());
    const atServices = await page.evaluate(() => {
      const r = document.getElementById('services').getBoundingClientRect();
      return r.top >= -80 && r.top < 400;
    });
    t.mobileMenu = { opened, expanded, closed, atServices, ok: opened && expanded === 'true' && closed };
  } catch (e) {
    t.error = String(e).slice(0, 300);
  }
  report.push({ viewport: 'mobile-375-menu', interactions: t });
  await context.close();
}

await interactionTests(1280, 800, 'desktop-1280-interactions');
await mobileMenuTest();

await browser.close();

/* ---------- Print report ---------- */

let failures = 0;
for (const r of report) {
  console.log('\n=== ' + (r.viewport || '?') + (r.scheme ? ` [${r.scheme}]` : '') + ' ===');
  if (r.interactions) {
    for (const [k, v] of Object.entries(r.interactions)) {
      const ok = v?.ok === true || v === true;
      if (!ok) failures++;
      console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${k}: ${JSON.stringify(v)}`);
    }
    continue;
  }
  const checks = [
    ['h-overflow', !r.hOverflow],
    ['console-errors', r.consoleErrors.length === 0],
    ['page-errors', r.pageErrors.length === 0],
    ['failed-requests', r.failedRequests.length === 0],
    ['broken-images', r.brokenImages.length === 0],
    ['dead-anchors', r.deadAnchors.length === 0],
    ['single-h1', r.h1Count === 1],
    ['font-oswald', r.fontOswald],
    ['font-noto-tc', r.fontNoto],
    ['font-manrope', r.fontManrope],
  ];
  for (const [name, ok] of checks) {
    if (!ok) failures++;
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}`);
  }
  if (!checks.every(([, ok]) => ok)) {
    console.log('  detail:', JSON.stringify({ ...r }, null, 2).slice(0, 1200));
  }
}
console.log(`\n==== ${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'} ====`);
process.exit(failures === 0 ? 0 : 1);
