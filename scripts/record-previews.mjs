// Records a short looping motion preview of each project for the portfolio cards.
// Usage: npm run previews [-- id1 id2 ...]
import { chromium } from 'playwright';
import { readFile, mkdir, rename, rm, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'site', 'previews');
const rawDir = path.join(outDir, '_raw');
const config = JSON.parse(await readFile(path.join(root, 'scripts', 'previews.config.json'), 'utf8'));
const only = process.argv.slice(2);
const items = config.previews.filter((p) => only.length === 0 || only.includes(p.id));
const viewport = config.viewport ?? { width: 1440, height: 900 };
const hasFfmpeg = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0;

await mkdir(rawDir, { recursive: true });
const browser = await chromium.launch();
const failed = [];

for (const item of items) {
  const seconds = item.seconds ?? 8;
  process.stdout.write(`• ${item.id} … `);
  const context = await browser.newContext({ viewport, recordVideo: { dir: rawDir, size: viewport } });
  const page = await context.newPage();
  try {
    await page.goto(item.url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1500); // let intro animations start
    const half = (seconds * 1000) / 2;
    await page.evaluate(async (half) => {
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const target = Math.min(max, innerHeight * 3);
      const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const run = (from, to) => new Promise((done) => {
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / half);
          scrollTo(0, from + (to - from) * ease(t));
          t < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      });
      await run(0, target);
      await run(target, 0);
    }, half);
    const video = page.video();
    await context.close();
    const webm = path.join(outDir, `${item.id}.webm`);
    await rename(await video.path(), webm);
    if (hasFfmpeg) {
      // trim the blank load-in, write mp4 + poster
      spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '1.5', '-i', webm, '-an', '-vf', 'scale=960:-2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '28', '-movflags', '+faststart', path.join(outDir, `${item.id}.mp4`)]);
      spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '2', '-i', webm, '-frames:v', '1', '-vf', 'scale=960:-2', path.join(outDir, `${item.id}.jpg`)]);
    }
    console.log('saved');
  } catch (err) {
    await context.close().catch(() => {});
    failed.push(item.id);
    console.log(`skipped (${err.message.split('\n')[0]})`);
  }
}

await browser.close();
for (const f of await readdir(rawDir)) await rm(path.join(rawDir, f), { force: true });
if (!hasFfmpeg) console.log('\nffmpeg not found: only .webm files were written.');
if (failed.length) console.log(`\nNot recorded (is the project running?): ${failed.join(', ')}`);
