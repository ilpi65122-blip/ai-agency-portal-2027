// Cuts a short, fast trailer of each project for the portfolio cards. Every shot jumps to a spot on
// the real site, scrolls through it with a quick start and a soft landing, and pushes in or out on
// the interesting part. Frames are captured one by one, so the picture stays sharp. Shots are joined
// with short whip transitions and the last one leads back to the first frame, so the clip loops.
// Usage: npm run trailers [-- id1 id2 ...]     Shots live in scripts/trailers.config.json:
//   y  scroll position      dy scroll distance during the shot    d  seconds
//   z  [zoom from, to]      at [x, y] zoom centre, 0..1           open  another address before the shot
//   go  selector clicked before the shot      click  text clicked during it
//   type  [selector, text] typed during the shot, then Enter
// Per project: cuts (ffmpeg xfade names; slideup reads as one long scroll), cut (their length), hide (selectors left out of the picture), signIn or login (demo copies only).
import { chromium } from 'playwright';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'site', 'previews');
const config = JSON.parse(await readFile(path.join(root, 'scripts', 'trailers.config.json'), 'utf8'));
const only = process.argv.slice(2);
const items = config.trailers.filter((t) => !only.length || only.includes(t.id));
const FPS = 30;
let CUT = 0.2; // seconds of overlap between two shots; per project: cut
const WHIPS = ['smoothleft', 'smoothup', 'smoothright', 'smoothdown'];

let ffmpeg = 'ffmpeg';
if (spawnSync(ffmpeg, ['-version'], { stdio: 'ignore' }).status !== 0) {
  try { ffmpeg = createRequire(import.meta.url)('ffmpeg-static'); } catch { ffmpeg = null; }
}
if (!ffmpeg) { console.error('ffmpeg not found. Run: npm i -D ffmpeg-static'); process.exit(1); }
const run = (args) => {
  const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr.split('\n')[0]}`);
};
const land = (t) => 1 - Math.pow(1 - t, 2.4); // quick start, soft landing

const HIDE = (extra) => {
  const add = () => {
    const s = document.createElement('style');
    s.textContent = [...extra, 'nextjs-portal', 'astro-dev-toolbar'].join(', ') + ' { display: none !important; } ::-webkit-scrollbar { display: none; }';
    document.documentElement.appendChild(s);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', add) : add();
};

// Signs in before recording. Only for a demo copy on this PC: DEMO_EMAIL and DEMO_PASSWORD.
async function signIn(page, item) {
  if (new URL(item.url).hostname !== 'localhost') throw new Error('signIn is only for demo copies on localhost');
  if (!process.env.DEMO_EMAIL || !process.env.DEMO_PASSWORD) throw new Error('set DEMO_EMAIL and DEMO_PASSWORD');
  await page.goto(new URL('/login', item.url).href);
  await page.locator('input[type="email"]').fill(process.env.DEMO_EMAIL);
  await page.locator('input[type="password"]').fill(process.env.DEMO_PASSWORD);
  await page.locator('select').first().selectOption({ label: item.signIn });
  await page.locator('button[type="submit"]').click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 });
}

// Signs in to a demo copy that has a plain user name and password form behind /api/login.
async function apiLogin(context, item) {
  if (new URL(item.login).hostname !== 'localhost') throw new Error('login is only for demo copies on localhost');
  const data = { username: process.env.DEMO_USER, password: process.env.DEMO_USER_PASSWORD };
  const res = await context.request.post(item.login, { data });
  if (!res.ok()) throw new Error('demo login failed: set DEMO_USER and DEMO_USER_PASSWORD');
}

async function scrollTo(page, y) {
  // Travel with the wheel: scroll-driven scenes and lazy sections only react to real scrolling.
  for (let i = 0; i < 60; i++) {
    const now = await page.evaluate(() => scrollY);
    const left = y - now;
    if (Math.abs(left) < 3) break;
    await page.mouse.wheel(0, Math.sign(left) * Math.min(Math.abs(left), 900));
    await page.waitForTimeout(Math.abs(left) < 900 ? 260 : 60);
  }
}

async function shoot(page, shot, dir, vp) {
  if (shot.open) { await page.goto(shot.open, { waitUntil: 'load' }); await page.waitForTimeout(900); }
  if (shot.go) {
    await page.locator(shot.go).first().click();
    await page.mouse.move(vp.width * 0.97, vp.height / 2); // back over the page, so the wheel scrolls it
  }
  if (shot.y !== undefined) await scrollTo(page, shot.y);
  await page.waitForTimeout(shot.wait ?? 700);
  const frames = Math.round((shot.d + CUT) * FPS);
  const clickAt = shot.click ? Math.round(frames * 0.3) : -1;
  const keys = shot.type ? [...shot.type[1]] : [];
  if (shot.type) await page.locator(shot.type[0]).first().click();
  let done = 0;
  for (let i = 0; i < frames; i++) {
    const target = Math.round((shot.dy ?? 0) * land(i / (frames - 1)));
    if (target !== done) { await page.mouse.wheel(0, target - done); done = target; }
    if (i === clickAt) await page.getByText(shot.click, { exact: true }).first().click();
    if (keys.length) { await page.keyboard.type(keys.splice(0, 2).join('')); if (!keys.length) await page.keyboard.press('Enter'); }
    await page.screenshot({ path: path.join(dir, `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 95 });
  }
  const [z0, z1] = shot.z ?? [1, 1.06];
  const [ax, ay] = shot.at ?? [0.5, 0.5];
  const p = `(1-pow(1-on/${frames - 1},2.4))`;
  const z = `(${z0}+(${z1 - z0})*${p})`;
  const mp4 = `${dir}.mp4`;
  run(['-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-vf',
    `scale=${vp.width * 2}:-2:flags=bicubic,zoompan=z='${z}':x='(iw-iw/zoom)*${ax}':y='(ih-ih/zoom)*${ay}':d=1:s=960x600:fps=${FPS},setsar=1,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '12', mp4]);
  return { mp4, length: frames / FPS };
}

const browser = await chromium.launch({ headless: process.env.HEADLESS === '1', args: ['--hide-scrollbars'] });
const tmp = path.join(os.tmpdir(), `trailers-${process.pid}`);
const failed = [];
for (const item of items) {
  process.stdout.write(`• ${item.id} … `);
  CUT = item.cut ?? 0.2;
  const whips = item.cuts ?? WHIPS;
  const vp = item.viewport ?? { width: 1440, height: 900 };
  const context = await browser.newContext({ viewport: vp, reducedMotion: 'no-preference' });
  await context.addInitScript(HIDE, item.hide ?? []);
  const page = await context.newPage();
  try {
    if (item.signIn) await signIn(page, item);
    if (item.login) await apiLogin(context, item);
    await page.goto(item.url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2500);
    await page.mouse.move(vp.width - 6, vp.height / 2);
    const parts = [];
    for (const [i, shot] of item.shots.entries()) {
      const dir = path.join(tmp, item.id, String(i));
      await mkdir(dir, { recursive: true });
      parts.push(await shoot(page, shot, dir, vp));
    }
    // The opening frame once more, so the last transition lands where the clip starts.
    const tail = path.join(tmp, item.id, 'tail.mp4');
    run(['-i', parts[0].mp4, '-vf', `select=eq(n\\,0),loop=${Math.round(CUT * FPS)}:1:0,setpts=N/${FPS}/TB,fps=${FPS},format=yuv420p`, '-frames:v', String(Math.round(CUT * FPS) + 1), '-c:v', 'libx264', '-crf', '12', tail]);
    parts.push({ mp4: tail, length: CUT + 1 / FPS });
    let graph = '', last = '0:v', offset = 0;
    for (let i = 1; i < parts.length; i++) {
      offset += parts[i - 1].length - CUT;
      graph += `[${last}][${i}:v]xfade=transition=${whips[(i - 1) % whips.length]}:duration=${CUT}:offset=${offset.toFixed(3)}[v${i}];`;
      last = `v${i}`;
    }
    const out = path.join(outDir, `${item.id}.mp4`);
    run([...parts.flatMap((x) => ['-i', x.mp4]), '-filter_complex', graph.slice(0, -1), '-map', `[${last}]`, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
    run(['-i', out, '-frames:v', '1', '-q:v', '3', path.join(outDir, `${item.id}.jpg`)]);
    console.log(`saved (${(offset + CUT).toFixed(1)} s)`);
  } catch (err) {
    failed.push(item.id);
    console.log(`skipped (${err.message.split('\n')[0]})`);
  }
  await context.close().catch(() => {});
}
await browser.close();
await rm(tmp, { recursive: true, force: true });
if (failed.length) { console.log(`\nNot recorded: ${failed.join(', ')}`); process.exitCode = 1; }
