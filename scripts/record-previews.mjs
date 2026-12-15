// Records a short, natural-looking "in action" clip of each project for the portfolio cards:
// a visible cursor drifts, hovers, types into a login field (never submits), and the page is
// scrolled with real wheel bursts so scroll-driven animations play. Ends back at the top so it loops.
// Usage: npm run previews [-- id1 id2 ...]      (HEADLESS=1 to hide the browser window)
import { chromium } from 'playwright';
import { readFile, mkdir, rm, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'site', 'previews');
const rawDir = path.join(outDir, '_raw');
const config = JSON.parse(await readFile(path.join(root, 'scripts', 'previews.config.json'), 'utf8'));
const only = process.argv.slice(2);
const items = config.previews.filter((p) => only.length === 0 || only.includes(p.id));
const defaultViewport = config.viewport ?? { width: 1440, height: 900 };
let viewport = defaultViewport;

let ffmpeg = 'ffmpeg';
if (spawnSync(ffmpeg, ['-version'], { stdio: 'ignore' }).status !== 0) {
  try { ffmpeg = createRequire(import.meta.url)('ffmpeg-static'); } catch { ffmpeg = null; }
}
if (!ffmpeg) { console.error('ffmpeg not found. Run: npm i -D ffmpeg-static'); process.exit(1); }

// Visible cursor + click ripple (Playwright videos do not show the real pointer).
const CURSOR = () => {
  const add = () => {
    if (document.getElementById('__cur')) return;
    const c = document.createElement('div');
    c.id = '__cur';
    c.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(-100px,-100px)', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.45))' });
    document.documentElement.appendChild(c);
    addEventListener('mousemove', (e) => { c.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`; }, true);
    addEventListener('mousedown', (e) => {
      const r = document.createElement('div');
      Object.assign(r.style, { position: 'fixed', left: e.clientX - 16 + 'px', top: e.clientY - 16 + 'px', width: '32px', height: '32px', borderRadius: '50%', border: '2px solid rgba(255,255,255,.9)', zIndex: 2147483646, pointerEvents: 'none', transition: 'transform .45s ease-out, opacity .45s ease-out' });
      document.documentElement.appendChild(r);
      requestAnimationFrame(() => { r.style.transform = 'scale(1.8)'; r.style.opacity = '0'; });
      setTimeout(() => r.remove(), 500);
    }, true);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', add) : add();
};

// Dev servers draw their own badges over the page (Next.js, Astro); keep them out of every clip.
const HIDE_BADGES = () => {
  const add = () => {
    const hide = document.createElement('style');
    hide.textContent = 'nextjs-portal, astro-dev-toolbar { display: none !important; }';
    document.documentElement.appendChild(hide);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', add) : add();
};

let mouse = { x: viewport.width * 0.82, y: viewport.height * 0.9 };
const sleep = (page, ms) => page.waitForTimeout(ms);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

async function glide(page, x, y, ms = 700) {
  const from = { ...mouse };
  const steps = Math.max(8, Math.round(ms / 16));
  const bend = (Math.random() - 0.5) * 120; // slight curve, like a hand
  for (let i = 1; i <= steps; i++) {
    const t = ease(i / steps);
    const nx = from.x + (x - from.x) * t + Math.sin(Math.PI * t) * bend;
    const ny = from.y + (y - from.y) * t + Math.sin(Math.PI * t) * bend * 0.4;
    await page.mouse.move(nx, ny);
    await sleep(page, 16);
  }
  mouse = { x, y };
}

async function wheel(page, total, ms = 900) {
  const steps = Math.max(10, Math.round(ms / 16));
  let done = 0;
  for (let i = 1; i <= steps; i++) {
    const target = Math.round(total * ease(i / steps));
    await page.mouse.wheel(0, target - done);
    done = target;
    await sleep(page, 16);
  }
}

// A visible element near the middle of the screen worth hovering.
async function pickTarget(page, selector = 'a, button, [role="button"], img, video, canvas, input') {
  return page.evaluate(({ selector, w, h }) => {
    const els = [...document.querySelectorAll(selector)].filter((el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return r.width > 40 && r.height > 18 && r.top > 80 && r.bottom < h - 40 && r.left > 20 && r.right < w - 20 && s.visibility !== 'hidden' && s.opacity !== '0';
    });
    if (!els.length) return null;
    els.sort((a, b) => {
      const d = (el) => { const r = el.getBoundingClientRect(); return Math.hypot(r.left + r.width / 2 - w / 2, r.top + r.height / 2 - h * 0.55); };
      return d(a) - d(b);
    });
    const el = els[Math.floor(Math.random() * Math.min(4, els.length))];
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * (0.35 + Math.random() * 0.3), y: r.top + r.height * (0.4 + Math.random() * 0.2) };
  }, { selector, w: viewport.width, h: viewport.height });
}

async function hoverSomething(page, selector) {
  const t = await pickTarget(page, selector);
  if (t) { await glide(page, t.x, t.y, 600 + Math.random() * 300); await sleep(page, 500 + Math.random() * 400); }
}

async function scrollTour(page, bursts) {
  let scrolled = 0;
  for (const b of bursts) {
    await wheel(page, b, 800 + Math.random() * 300);
    scrolled += b;
    await sleep(page, 350);
    await hoverSomething(page);
    await sleep(page, 300 + Math.random() * 300);
  }
  return scrolled;
}

// Scrolltide-style tour: a steady, continuous scroll through the whole page, about one
// viewport per second (glide, short hold), no cursor, so the site's own scroll motion carries it.
async function pageTour(page, item) {
  const vh = viewport.height;
  const room = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const end = Math.min(room, item.stopAt ?? Infinity);
  const maxSteps = item.steps ?? 22;
  let steps = Math.max(3, Math.ceil(end / vh));
  const step = item.step ?? (steps > maxSteps ? end / maxSteps : vh); // smaller steps make short pages last longer
  steps = item.step ? Math.ceil(end / item.step) : Math.min(steps, maxSteps);
  let done = 0;
  for (let i = 0; i < steps && done < end; i++) {
    const d = Math.min(step, end - done);
    await wheel(page, d, item.glide ?? 480);
    done += d;
    await sleep(page, item.hold ?? 300);
  }
  await sleep(page, 500);
}

async function loginTour(page) {
  const email = page.locator('input[type="email"], input[name*="mail" i], input[autocomplete="username"], input[type="text"]').first();
  const pass = page.locator('input[type="password"]').first();
  const btn = page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Log in"), button:has-text("Login")').first();
  await sleep(page, 700);
  if (await email.isVisible().catch(() => false)) {
    const b = await email.boundingBox();
    await glide(page, b.x + 40, b.y + b.height / 2, 900);
    await page.mouse.down(); await page.mouse.up();
    await email.pressSequentially('demo@ilpilabs.example', { delay: 70 }); // demo text only, never submitted
    await sleep(page, 400);
  }
  if (await pass.isVisible().catch(() => false)) {
    const b = await pass.boundingBox();
    await glide(page, b.x + 60, b.y + b.height / 2, 600);
    await sleep(page, 500);
  }
  if (await btn.isVisible().catch(() => false)) {
    const b = await btn.boundingBox();
    await glide(page, b.x + b.width / 2, b.y + b.height / 2, 600);
    await sleep(page, 1200); // hover only, no click
  }
  await hoverSomething(page);
  await sleep(page, 800);
  const room = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  if (room > 200) { await wheel(page, Math.min(room, 700), 1000); await sleep(page, 900); await wheel(page, -Math.min(room, 700), 900); }
}

async function clickOn(page, locator, pause = 900) {
  await locator.scrollIntoViewIfNeeded({ timeout: 5000 });
  const b = await locator.boundingBox();
  if (!b) throw new Error('tour target not visible: ' + locator);
  await glide(page, b.x + b.width * 0.5, b.y + b.height * 0.5, 650);
  await sleep(page, 150);
  await page.mouse.down(); await page.mouse.up();
  await sleep(page, pause);
}

async function hoverOn(page, locator, pause = 350) {
  const b = await locator.boundingBox();
  if (!b) return;
  await glide(page, b.x + b.width * 0.55, b.y + b.height * 0.55, 450);
  await sleep(page, pause);
}

// Bellangio CRM: dashboard, the For sale list and the integrations page, then back to the dashboard.
async function crmTour(page) {
  const link = (name) => page.getByRole('link', { name, exact: true }).first();
  const main = (x = 0.6, y = 0.6) => glide(page, viewport.width * x, viewport.height * y, 450);
  for (const label of ['Tasks today', 'Appointments today', 'Leads this week']) await hoverOn(page, page.getByText(label, { exact: true }).first(), 250);
  await main();
  await wheel(page, 420, 900); await sleep(page, 700); await wheel(page, -600, 700); await sleep(page, 200);
  await clickOn(page, page.getByRole('button', { name: 'Residential', exact: true }).or(link('Residential')).first(), 500);
  if (!/properties/.test(page.url())) await clickOn(page, link('For sale'), 1000);
  await clickOn(page, page.getByText('Sold', { exact: true }).first(), 900);
  await main();
  await wheel(page, 380, 900); await sleep(page, 600); await wheel(page, -600, 700);
  await clickOn(page, link('Settings'), 700);
  await clickOn(page, page.getByText('Integrations', { exact: true }).first(), 900);
  for (const label of ['Bellangio API', 'Funda', 'Lead sources']) await hoverOn(page, page.getByText(label, { exact: true }).first());
  await wheel(page, 420, 900); await sleep(page, 700); await wheel(page, -600, 700);
  await clickOn(page, link('Dashboard'), 900);
}

// Signs in before the recording starts. Only for a demo copy on this PC: DEMO_EMAIL and DEMO_PASSWORD.
async function signedInState(browser, item) {
  if (!item.signIn) return undefined;
  if (new URL(item.url).hostname !== 'localhost') throw new Error('signIn is only for demo copies on localhost');
  if (!process.env.DEMO_EMAIL || !process.env.DEMO_PASSWORD) throw new Error('set DEMO_EMAIL and DEMO_PASSWORD');
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(new URL('/login', item.url).href);
  await page.locator('input[type="email"]').fill(process.env.DEMO_EMAIL);
  await page.locator('input[type="password"]').fill(process.env.DEMO_PASSWORD);
  await page.locator('select').first().selectOption({ label: item.signIn });
  await page.locator('button[type="submit"]').click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 });
  const state = await context.storageState();
  await context.close();
  return state;
}

await mkdir(rawDir, { recursive: true });
const browser = await chromium.launch({ headless: process.env.HEADLESS === '1', args: ['--hide-scrollbars'] });
const failed = [];

for (const item of items) {
  process.stdout.write(`• ${item.id} … `);
  viewport = item.viewport ?? defaultViewport;
  mouse = { x: viewport.width * 0.82, y: viewport.height * 0.9 };
  let storageState;
  try { storageState = await signedInState(browser, item); } catch (err) {
    failed.push(item.id);
    console.log(`skipped (${err.message.split('\n')[0]})`);
    continue;
  }
  const context = await browser.newContext({ viewport, storageState, recordVideo: { dir: rawDir, size: viewport }, reducedMotion: 'no-preference' });
  await context.addInitScript(HIDE_BADGES);
  if (item.mode !== 'tour') await context.addInitScript(CURSOR);
  const page = await context.newPage();
  const t0 = Date.now();
  try {
    await page.goto(item.url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.mouse.move(mouse.x, mouse.y);
    if (item.hide) await page.addStyleTag({ content: `${item.hide} { display: none !important; }` }); // e.g. draft tags
    const start = (Date.now() - t0) / 1000 + 0.4;
    await sleep(page, item.intro ?? 1200); // let the intro play
    if (item.mode === 'tour') {
      await page.mouse.move(viewport.width / 2, viewport.height - 4);
      await pageTour(page, item);
    } else if (item.mode === 'login') {
      await loginTour(page);
    } else if (item.mode === 'crm') {
      await crmTour(page);
    } else {
      await hoverSomething(page); // a button in the hero
      const bursts = item.bursts ?? [900, 1000, 1060];
      const total = await scrollTour(page, bursts);
      await wheel(page, -total - 400, 1300); // glide back to the top so the clip loops
      await sleep(page, 900);
    }
    const length = Math.min(item.seconds ?? 28, (Date.now() - t0) / 1000 - start);
    const video = page.video();
    await context.close();
    const webm = await video.path();
    const speed = item.speed ?? (item.mode === 'tour' ? 1.3 : 1);
    const vf = `setpts=PTS/${speed},scale=960:600:force_original_aspect_ratio=increase,crop=960:600,fps=30`;
    spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(start), '-t', String(length), '-i', webm, '-an', '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(item.crf ?? 25), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(outDir, `${item.id}.mp4`)]);
    spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(start + 0.6), '-i', webm, '-frames:v', '1', '-vf', vf, '-q:v', '4', path.join(outDir, `${item.id}.jpg`)]);
    console.log(`saved (${length.toFixed(1)} s)`);
  } catch (err) {
    await context.close().catch(() => {});
    failed.push(item.id);
    console.log(`skipped (${err.message.split('\n')[0]})`);
  }
}

await browser.close();
for (const f of await readdir(rawDir)) await rm(path.join(rawDir, f), { force: true });
await rm(rawDir, { recursive: true, force: true });
if (failed.length) console.log(`\nNot recorded (is the project running?): ${failed.join(', ')}`);
