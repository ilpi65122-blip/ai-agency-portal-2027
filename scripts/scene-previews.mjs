// Records the portfolio card clips as little performances of the real product.
//
// The rules, taken from watching good template previews:
//   1. The camera stands still. Nothing is zoomed or cropped; the page itself moves.
//   2. Each scene has one thing happening: cards assemble, one card is picked up, a button is used.
//   3. A whole-screen material carries you to the next scene (gold bars, water, paper, curtain ...).
//   4. Scenes hold for a second or two, the changes between them are quick, and the clip loops.
//
// Everything on screen is the real site or app. The recorder only adds motion: a ring cursor, the
// entrance of elements that are already there, and the transition layer.
//
// Usage: npm run scenes [-- id1 id2 ...]     Scenes live in scripts/scenes.config.json.
//   Project: url, vp, wipe {kind, colors, ink}, hide [selectors], signIn | login (demo copies only), scenes
//   Scene:   word  text on the transition into this scene; `cut: false` continues without a transition
//            open | go | press | y   address, selector or text to click, or scroll position, changed behind the transition
//            enter  how visible elements arrive: rise, deal, flip, rows
//            acts   [[second, name, ...]]: move [x,y] s · tap [x,y] s · click text · scroll dy s
//                   type selector text · lift [x,y] · drop   (x and y are 0..1 of the frame)
//            d      seconds
import { chromium } from 'playwright';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'site', 'previews');
const config = JSON.parse(await readFile(path.join(root, 'scripts', 'scenes.config.json'), 'utf8'));
const only = process.argv.slice(2);
const items = config.projects.filter((t) => !only.length || only.includes(t.id));

let ffmpeg = 'ffmpeg';
if (spawnSync(ffmpeg, ['-version'], { stdio: 'ignore' }).status !== 0) {
  try { ffmpeg = createRequire(import.meta.url)('ffmpeg-static'); } catch { ffmpeg = null; }
}
if (!ffmpeg) { console.error('ffmpeg not found. Run: npm i -D ffmpeg-static'); process.exit(1); }
const run = (args) => {
  const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr.split('\n')[0]}`);
};

// ---------- the page's clock ----------
// While filming, time only moves when the recorder says so: one thirtieth of a second per picture. The
// page's timers, animation frames, CSS animations and videos all follow, so every clip is a smooth 30
// frames a second, however long a heavy 3D page needs to draw one picture.
function clock() {
  const real = performance.now.bind(performance), RealDate = Date, frame = requestAnimationFrame.bind(window);
  const born = RealDate.now() - real(); let v = real(), r0 = v, frozen = false, id = 1;
  const now = () => (frozen ? v : v + real() - r0);
  const timers = new Map(); const frames = new Map(); const held = new Set(), videos = new Set();
  performance.now = now;
  window.Date = class extends RealDate { constructor(...a) { a.length ? super(...a) : super(born + now()); } static now() { return Math.round(born + now()); } };
  const add = (fn, ms, every, args) => { timers.set(id, { fn, due: now() + Math.max(0, +ms || 0), every, args }); return id++; };
  window.setTimeout = (fn, ms, ...a) => add(fn, ms, 0, a);
  window.setInterval = (fn, ms, ...a) => add(fn, ms, Math.max(4, +ms || 0), a);
  window.clearTimeout = window.clearInterval = (n) => { timers.delete(n); };
  window.requestAnimationFrame = (fn) => { frames.set(id, fn); return id++; };
  window.cancelAnimationFrame = (n) => { frames.delete(n); };
  const call = (fn, a) => { try { if (typeof fn === 'function') fn(...a); } catch (e) { console.error(e); } };
  const due = () => { const t = now(); for (const [n, x] of [...timers].sort((a, b) => a[1].due - b[1].due)) { if (x.due > t || !timers.has(n)) continue; if (x.every) x.due = Math.max(t, x.due + x.every); else timers.delete(n); call(x.fn, x.args); } };
  const paint = () => { const q = [...frames]; for (const [n, fn] of q) if (frames.delete(n)) call(fn, [now()]); };
  const pump = new MessageChannel(); let last = 0;
  pump.port1.onmessage = () => { if (frozen) return; if (real() - last > 2) { last = real(); due(); } pump.port2.postMessage(0); };
  const loop = () => { if (frozen) return; paint(); frame(loop); };
  pump.port2.postMessage(0); frame(loop);
  const hold = (fresh) => { for (const a of document.getAnimations()) if (!held.has(a) && a.playState === 'running' && (!a.timeline || a.timeline === document.timeline)) { a.pause(); if (fresh) a.currentTime = a.playbackRate < 0 ? a.effect.getComputedTiming().endTime : 0; held.add(a); } };
  window.__clock = {
    freeze() { if (frozen) return; v = now(); frozen = true; hold(false); for (const m of document.querySelectorAll('video')) if (!m.paused) { m.pause(); videos.add(m); } },
    thaw() { if (!frozen) return; frozen = false; r0 = real(); for (const a of held) if (a.playState === 'paused') a.play(); held.clear(); for (const m of videos) m.play().catch(() => {}); videos.clear(); pump.port2.postMessage(0); frame(loop); },
    async tick(ms, dy) {
      if (dy) { scrollBy({ top: dy, behavior: 'instant' }); await new Promise((ok) => frame(() => frame(ok))); }
      v += ms; due(); paint(); hold(true);
      for (const a of [...held]) {
        if (a.playState !== 'paused') { held.delete(a); continue; }
        const t = (a.currentTime ?? 0) + ms * a.playbackRate, end = a.effect.getComputedTiming().endTime;
        if ((a.playbackRate > 0 && t >= end) || (a.playbackRate < 0 && t <= 0)) { held.delete(a); a.finish(); } else a.currentTime = t;
      }
      for (const m of videos) { const seen = new Promise((ok) => m.addEventListener('seeked', ok, { once: true })); m.currentTime = (m.currentTime + ms / 1000) % (m.duration || 1e9); await Promise.race([seen, new Promise((ok) => frame(() => frame(() => frame(ok))))]); }
    },
  };
}

// ---------- runs inside the page ----------
function stage(opts) {
  if (window.top !== window) return;
  const css = `${[...(opts.hide ?? []), 'nextjs-portal', 'astro-dev-toolbar'].join(', ')} { display: none !important; }
    ::-webkit-scrollbar { display: none; }`;
  const S = (window.__stage = {});
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp = (v) => Math.max(0, Math.min(1, v));
  let canvas, g, ring, word = '', state = { p: 0, out: false };

  const mount = () => {
    if (canvas) return;
    const st = document.createElement('style'); st.textContent = css; document.documentElement.append(st);
    canvas = document.createElement('canvas');
    canvas.width = innerWidth; canvas.height = innerHeight;
    canvas.style.cssText = 'position:fixed;inset:0;z-index:2147483646;pointer-events:none;width:100vw;height:100vh';
    ring = document.createElement('div');
    ring.style.cssText = 'position:fixed;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;z-index:2147483645;pointer-events:none;border:2.5px solid #fff;box-shadow:0 0 0 1.5px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.25);background:radial-gradient(circle,#fff 0 3px,rgba(255,255,255,.12) 4px)';
    document.documentElement.append(canvas, ring);
    g = canvas.getContext('2d');
    const c = JSON.parse(sessionStorage.getItem('__cursor') ?? '[0.7,0.6]'); S.cursor(c[0], c[1]);
  };

  S.cursor = (x, y) => { sessionStorage.setItem('__cursor', JSON.stringify([x, y])); if (ring) ring.style.translate = `${x * innerWidth}px ${y * innerHeight}px`; };
  S.press = () => {
    ring.animate([{ scale: 1 }, { scale: 0.6 }, { scale: 1.25 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
    const r = ring.cloneNode(); r.style.background = 'none'; document.documentElement.append(r);
    r.animate([{ scale: 1, opacity: 0.9 }, { scale: 3.4, opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = () => r.remove();
  };

  // ---------- transitions: each one is a material, drawn covering (p 0..1) and then leaving ----------
  const { kind, colors, ink } = opts.wipe;
  const fill = (c) => { g.fillStyle = c; };
  const shade = (x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => q.addColorStop(i / Math.max(1, stops.length - 1), c)); return q; };
  const K = {
    // liquid falls from the top with running drips, then drains away downwards
    pour(p, out, W, H) {
      colors.slice(0, 3).forEach((c, k) => {
        const q = ease(clamp(p * 1.25 - k * 0.12)); const edge = (x, a) => a * H * 1.35 + Math.sin(x * 0.011 + k * 2 + p * 5) * 26 + Math.max(0, Math.sin(x * 0.031 + k * 4)) ** 5 * 150 * Math.sin(Math.PI * clamp(q)) - 10;
        fill(c); g.beginPath();
        if (!out) { g.moveTo(0, -5); g.lineTo(W, -5); for (let x = W; x >= 0; x -= 8) g.lineTo(x, q <= 0 ? -5 : edge(x, q)); }
        else { const r = ease(clamp(p * 1.25 - (2 - k) * 0.12)); g.moveTo(0, H + 5); g.lineTo(W, H + 5); for (let x = W; x >= 0; x -= 8) g.lineTo(x, r <= 0 ? -5 : Math.max(-5, r * H * 1.2 + Math.sin(x * 0.009 + k) * 30 * (r > 0 ? 1 : 0))); }
        g.closePath(); g.fill();
      });
    },
    // polished bars slide in from alternating sides and stack up
    bars(p, out, W, H) {
      const n = 7, h = H / n;
      for (let i = 0; i < n; i++) {
        const order = out ? n - 1 - i : i; const q = ease(clamp(p * 1.9 - order * 0.13)); const dir = i % 2 ? 1 : -1; const L = W + 160;
        const x = out ? -80 - dir * q * (L + 100) : -80 + dir * (1 - q) * (L + 100);
        if (out ? q >= 1 : q <= 0) continue;
        const y = i * h; g.fillStyle = shade(x, y, x + L, y + h, [colors[0], colors[1], colors[2], colors[1], colors[0]]);
        g.beginPath(); g.moveTo(x + 40, y); g.lineTo(x + L - 40, y); g.lineTo(x + L, y + h + 1); g.lineTo(x, y + h + 1); g.closePath(); g.fill();
        fill('rgba(255,255,255,.35)'); g.fillRect(x + 42, y, L - 84, 2.5); fill('rgba(0,0,0,.28)'); g.fillRect(x, y + h - 3, L, 4);
      }
    },
    // the sea rolls across the screen from left to right
    wave(p, out, W, H) {
      colors.slice(0, 3).forEach((c, k) => {
        const kk = out ? 2 - k : k; const q = ease(clamp(p * 1.25 - kk * 0.11)); const X = q * (W + 320) - 160;
        const f = (y) => X + Math.sin(y * 0.0085 + k * 1.3 + p * 6) * 70 + Math.sin(y * 0.026 + p * 11 + k) * 16;
        fill(c); g.beginPath();
        if (!out) { if (q <= 0) return; g.moveTo(-5, -5); for (let y = -5; y <= H + 5; y += 8) g.lineTo(f(y), y); g.lineTo(-5, H + 5); }
        else { if (q >= 1) return; g.moveTo(W + 5, -5); for (let y = -5; y <= H + 5; y += 8) g.lineTo(q <= 0 ? -5 : f(y), y); g.lineTo(W + 5, H + 5); }
        g.closePath(); g.fill();
      });
    },
    // heavy stage curtain closes from both sides and opens again
    curtain(p, out, W, H) {
      const q = ease(out ? 1 - p : p); if (q <= 0) return;
      for (const side of [0, 1]) {
        const w = (W / 2 + 12) * q, n = 9;
        for (let i = 0; i < n; i++) {
          const fw = w / n, x = side ? W - w + i * fw : i * fw; const sway = Math.sin(p * 7 + i) * 7 * (1 - q);
          g.fillStyle = shade(x, 0, x + fw, 0, [colors[0], colors[1], colors[2], colors[1], colors[0]]); g.fillRect(x + sway, 0, fw + 9, H);
        }
        fill(colors[3] ?? ink); const e = side ? W - w : w - 6; g.fillRect(e, 0, 6, H);
      }
    },
    // coloured tiles flip over one after another until the wall is full
    tiles(p, out, W, H) {
      const nx = 8, ny = 5, w = W / nx, h = H / ny;
      for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
        const delay = (x + (out ? y : ny - 1 - y)) / (nx + ny - 2); let q = ease(clamp(p * 2.1 - delay * 1.1)); if (out) q = 1 - q; if (q <= 0.001) continue;
        fill(colors[(x * 3 + y * 5 + (x * y)) % colors.length]); g.save(); g.translate((x + 0.5) * w, (y + 0.5) * h); g.rotate((1 - q) * 0.5);
        const r = 26 * (1 - q) + 1; g.beginPath(); g.roundRect((-w / 2 - 1) * q, (-h / 2 - 1) * q, (w + 2) * q, (h + 2) * q, r); g.fill(); g.restore();
      }
    },
    // sheets of paper fly in and pile up, then blow away
    paper(p, out, W, H) {
      const n = 9;
      for (let i = 0; i < n; i++) {
        const q = ease(clamp(p * 1.9 - (out ? n - 1 - i : i) * 0.1)); if (out ? q >= 1 : q <= 0) continue;
        const last = i >= n - 1, w = W * (last ? 1.3 : 0.62), h = H * (last ? 1.45 : 0.95);
        const tx = last ? W / 2 : W * (0.12 + ((i * 0.37) % 1) * 0.8), ty = last ? H / 2 : H * (0.2 + ((i * 0.61) % 1) * 0.65);
        const a = last ? 0 : Math.sin(i * 12.9) * 0.22; const m = out ? q : 1 - q; const dir = out ? -1 : 1;
        g.save(); g.translate(tx + m * W * 0.5 * Math.cos(i * 2) * dir, ty + m * H * 1.6 * dir); g.rotate(a + m * 0.9 * (i % 2 ? 1 : -1));
        g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 30; fill(i % 3 === 1 ? colors[1] : colors[0]); g.fillRect(-w / 2, -h / 2, w, h); g.shadowBlur = 0;
        fill(colors[2]); for (let l = 0; l < 9 && !last; l++) g.fillRect(-w / 2 + 40, -h / 2 + 50 + l * 44, (w - 80) * (l % 3 === 2 ? 0.45 : 0.85), 7); g.restore();
      }
    },
    // a ring of light opens from the cursor, swallows the screen, then opens onto the next scene
    iris(p, out, W, H) {
      const c = JSON.parse(sessionStorage.getItem('__cursor') ?? '[.5,.5]'); const cx = out ? W / 2 : c[0] * W, cy = out ? H / 2 : c[1] * H; const R = Math.hypot(W, H) * 1.08 * ease(p);
      const gear = (r, n, d, rot) => { for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 + rot, rr = r + (i % 2 ? d : -d); g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); };
      if (!out && p <= 0) return;
      g.beginPath(); if (out) g.rect(-5, -5, W + 10, H + 10); gear(Math.max(0, R), 48, Math.min(16, R * 0.06), p * 1.6); g.fillStyle = shade(0, 0, W, H, colors); g.fill('evenodd');
      for (const [o, lw, al] of [[14, 4, 0.95], [40, 2, 0.5], [76, 1.2, 0.3]]) { g.beginPath(); g.arc(cx, cy, Math.max(0.1, out ? R - o : R + o), 0, 7); g.strokeStyle = ink; g.globalAlpha = al * (1 - p * 0.4); g.lineWidth = lw; g.stroke(); g.globalAlpha = 1; }
    },
    // two steel lift doors shut and slide open
    doors(p, out, W, H) {
      const q = ease(out ? 1 - p : p); if (q <= 0) return; const w = (W / 2 + 1) * q;
      for (const s of [0, 1]) {
        const x = s ? W - w : w - W / 2; g.fillStyle = shade(x, 0, x + W / 2, 0, [colors[0], colors[1], colors[0]]); g.fillRect(x, 0, W / 2 + 1, H);
        fill(colors[2]); g.fillRect(s ? x : x + W / 2 - 14, 0, 14, H);
        g.save(); g.beginPath(); g.rect(s ? x : x + W / 2 - 14, 0, 14, H); g.clip(); fill('#14161a'); for (let y = -40; y < H + 40; y += 52) { g.beginPath(); const a = s ? x : x + W / 2 - 14; g.moveTo(a, y); g.lineTo(a + 14, y - 14); g.lineTo(a + 14, y + 12); g.lineTo(a, y + 26); g.fill(); } g.restore();
      }
    },
  };
  function draw() {
    const W = innerWidth, H = innerHeight; g.clearRect(0, 0, W, H);
    if (state.p <= 0 && !state.out) return; if (state.out && state.p >= 1) return;
    K[kind](state.p, state.out, W, H);
    const a = state.out ? 1 - clamp(state.p * 4) : clamp((state.p - 0.62) / 0.3);
    if (word && a > 0) {
      let size = 230; g.textAlign = 'center'; g.textBaseline = 'middle'; const font = opts.wipe.font ?? 'system-ui, sans-serif', weight = opts.wipe.weight ?? 800;
      g.font = `${weight} ${size}px ${font}`; const w = g.measureText(word).width; if (w > W * 0.86) size *= (W * 0.86) / w; g.font = `${weight} ${size}px ${font}`;
      g.globalAlpha = a; fill(ink); const lift = (1 - ease(a)) * 90 * (state.out ? -1 : 1); g.fillText(word, W / 2, H / 2 + lift); g.globalAlpha = 1;
    }
  }
  S.cover = (w) => { mount(); word = w; state = { p: 1, out: false }; draw(); };
  S.wipe = (w, out, ms) => new Promise((done) => {
    if (!out) word = w;
    const t0 = performance.now(); const f = (now) => { const p = clamp((now - t0) / ms); state = { p, out }; draw(); p < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f);
  });

  // ---------- the page performs ----------
  const inView = (r) => r.width > 60 && r.height > 26 && r.bottom > 20 && r.top < innerHeight - 20 && r.right > 10 && r.left < innerWidth - 10;
  const cards = () => {
    const found = [];
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect(); if (!inView(r) || r.width > innerWidth * 0.62 || r.height > innerHeight * 0.85 || r.height < 44) continue;
      const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.position === 'fixed' || el.closest('nav, aside, header')) continue;
      if ([...document.querySelectorAll('[class*=sidebar]')].some((b) => b.contains(el) && b.getBoundingClientRect().width < innerWidth * 0.35)) continue;
      const boxed = parseFloat(s.borderTopLeftRadius) >= 5 && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none' || parseFloat(s.borderTopWidth) > 0);
      const pictured = el.matches('a, li, div') && r.width > innerWidth * 0.12 && r.width < innerWidth * 0.45 && r.height > innerHeight * 0.2 && el.querySelector('img') && el.innerText?.trim();
      if ((boxed || pictured || el.matches('article, figure')) && !found.some((f) => f.contains(el))) found.push(el);
    }
    // a box that only wraps other boxes steps aside for them
    return found;
  };
  const headings = () => [...document.querySelectorAll('h1, h2, h3')].filter((e) => inView(e.getBoundingClientRect()) && !e.closest('nav, aside, header'));
  const FROM = {
    rise: (i) => ({ opacity: 0, transform: `perspective(1200px) translateY(150px) rotateX(-38deg) scale(.9)` }),
    deal: (i) => ({ opacity: 0, transform: `perspective(1200px) translate(${innerWidth * 0.55}px, ${120 + (i % 3) * 50}px) rotate(${14 + (i % 4) * 5}deg)` }),
    flip: (i) => ({ opacity: 0, transform: `perspective(1100px) rotateY(${i % 2 ? 95 : -95}deg) translateZ(-120px)` }),
    rows: (i) => ({ opacity: 0, transform: `translateX(${i % 2 ? 260 : -260}px) skewX(${i % 2 ? -8 : 8}deg)` }),
  };
  S.enter = (how, sel) => {
    let els = sel ? [...document.querySelectorAll(sel)].filter((e) => inView(e.getBoundingClientRect())) : how === 'rows' ? [...document.querySelectorAll('tbody tr')].filter((e) => inView(e.getBoundingClientRect())) : cards();
    if (!els.length) els = cards(); els = els.slice(0, 26);
    const step = Math.min(70, 620 / Math.max(1, els.length));
    els.forEach((el, i) => el.animate([FROM[how](i), { opacity: 1, offset: 0.55 }, { opacity: 1, transform: 'none' }], { duration: 760, delay: 140 + i * step, easing: 'cubic-bezier(.2,1.15,.35,1)', fill: 'backwards' }));
    if (!sel) headings().filter((h) => !els.some((e) => e.contains(h))).forEach((h, i) => h.animate([{ opacity: 0, transform: 'translateY(60px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 620, delay: 80 + i * 60, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }));
    return els.length;
  };
  let lifted = [];
  const back = (a) => { const t = a.effect.getTiming(), k = a.effect.getKeyframes().map(({ computedOffset, easing, composite, offset, ...f }) => f).reverse(), el = a.effect.target; el.animate(k, { duration: 320, easing: 'ease-out' }); a.cancel(); };
  S.lift = (x, y) => {
    const X = x * innerWidth, Y = y * innerHeight; const all = cards().concat([...document.querySelectorAll('tbody tr')]);
    const boxed = (e) => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width > 110 && r.height > 48 && r.width < innerWidth * 0.82 && (parseFloat(c.borderTopLeftRadius) >= 5 || e.matches('article, figure')) && (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || parseFloat(c.borderTopWidth) > 0); };
    const under = document.elementsFromPoint(X, Y); const hit = under.map((e) => e.closest('tbody tr')).find(Boolean) ?? all.filter((e) => under.includes(e) && e.getBoundingClientRect().width < innerWidth * 0.5).pop() ?? under.find((e) => boxed(e) && !e.matches('button, input, img'));
    if (hit && !all.includes(hit)) all.push(...[...hit.parentElement.children].filter(boxed));
    if (!hit) return false;
    const big = hit.matches('tr') ? 'translateY(-4px) scale(1.035)' : 'perspective(1000px) translateY(-26px) rotateX(9deg) rotateY(-12deg) scale(1.14)';
    const o = { duration: 520, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'forwards' };
    lifted = [hit.animate([{ zIndex: 60 }, { transform: big, boxShadow: '0 40px 70px rgba(0,0,0,.45)', zIndex: 60 }], o), ...all.filter((e) => e !== hit && !e.contains(hit) && !hit.contains(e)).map((e) => e.animate([{}, { opacity: 0.4 }], o))];
    return true;
  };
  S.drop = () => { lifted.forEach(back); lifted = []; };
  document.documentElement ? mount() : addEventListener('readystatechange', mount, { once: true });
  addEventListener('DOMContentLoaded', mount);
}

// ---------- signing in, only to demo copies on this PC ----------
const local = (u) => ['localhost', '127.0.0.1'].includes(new URL(u).hostname);
async function signIn(page, item) {
  if (!local(item.url)) throw new Error('signIn is only for demo copies on localhost');
  if (!process.env.DEMO_EMAIL || !process.env.DEMO_PASSWORD) throw new Error('set DEMO_EMAIL and DEMO_PASSWORD');
  await page.goto(new URL('/login', item.url).href);
  await page.locator('input[type="email"]').fill(process.env.DEMO_EMAIL);
  await page.locator('input[type="password"]').fill(process.env.DEMO_PASSWORD);
  await page.locator('select').first().selectOption({ label: item.signIn });
  await page.locator('button[type="submit"]').click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 });
}
async function apiLogin(context, item) {
  if (!local(item.login)) throw new Error('login is only for demo copies on localhost');
  const res = await context.request.post(item.login, { data: { username: process.env.DEMO_USER, password: process.env.DEMO_USER_PASSWORD } });
  if (!res.ok()) throw new Error('demo login failed: set DEMO_USER and DEMO_USER_PASSWORD');
}

const FPS = 30;
const glide = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

async function perform(page, item, vp, dir) {
  let count = 0; let scrolled = 0; let cur = [0.7, 0.6];
  // Captures frames for `seconds`; `tick(t)` drives the cursor, the wheel and the keyboard.
  const film = async (seconds, tick) => {
    await page.evaluate(() => window.__clock.freeze());
    const n = Math.round(seconds * FPS);
    for (let i = 0; i < n; i++) {
      if (tick) await tick(i / FPS);
      await page.evaluate(([ms, dy]) => window.__clock.tick(ms, dy), [1000 / FPS, scrolled]); scrolled = 0;
      await page.screenshot({ path: path.join(dir, `${String(count++).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 93 });
    }
  };
  const scrollTo = async (y) => {
    for (let i = 0; i < 80; i++) {
      const left = y - (await page.evaluate(() => scrollY)); if (Math.abs(left) < 3) break;
      await page.mouse.wheel(0, Math.sign(left) * Math.min(Math.abs(left), 1200)); await page.waitForTimeout(Math.abs(left) < 1200 ? 240 : 50);
    }
    // some heavy pages swallow the wheel: then jump
    if (Math.abs(y - (await page.evaluate(() => scrollY))) > 3) await page.evaluate((to) => scrollTo({ top: to, behavior: 'instant' }), y);
  };
  const set = async (s, covered) => {
    await page.evaluate(() => window.__clock.thaw());
    if (s.open) { await page.goto(s.open, { waitUntil: 'load' }); if (covered !== undefined) await page.evaluate((w) => window.__stage.cover(w), covered); await page.waitForTimeout(s.wait === 0 ? 0 : 600); }
    if (s.go) { await page.evaluate((q) => document.querySelector(q)?.click(), s.go); await page.waitForTimeout(500); }
    if (s.press) { await page.getByText(s.press, { exact: true }).first().evaluate((e) => (e.closest('button, a') ?? e).click()); await page.waitForTimeout(500); }
    if (s.y !== undefined) await scrollTo(s.y);
    await page.waitForTimeout(s.wait ?? 500);
    await page.evaluate(() => window.__clock.freeze());
  };
  const play = async (s) => {
    const acts = (s.acts ?? []).map((a) => ({ t: a[0], name: a[1], args: a.slice(2) }));
    const live = [];
    if (s.enter) await page.evaluate(([h, q]) => window.__stage.enter(h, q), [s.enter, s.enterSel]);
    await film(s.d, async (t) => {
      while (acts.length && acts[0].t <= t) {
        const a = acts.shift();
        if (a.name === 'move' || a.name === 'tap') live.push({ ...a, from: [...cur], to: a.args[0], d: a.args[1] ?? 0.5 });
        else if (a.name === 'scroll') live.push({ ...a, d: a.args[1] ?? 0.8, dy: a.args[0], done: 0 });
        else if (a.name === 'type') { await page.locator(a.args[0]).first().focus(); live.push({ ...a, d: 99, keys: [...a.args[1]] }); }
        else if (a.name === 'click') { await page.evaluate(() => window.__stage.press()); await page.getByText(a.args[0], { exact: true }).first().evaluate((e) => (e.closest('button, a') ?? e).click()); }
        else if (a.name === 'lift') { await page.evaluate(() => window.__stage.press()); await page.evaluate(([x, y]) => window.__stage.lift(x, y), a.args[0]); }
        else if (a.name === 'drop') await page.evaluate(() => window.__stage.drop());
      }
      for (const a of [...live]) {
        const p = Math.min(1, (t - a.t) / a.d), q = glide(p);
        if (a.name === 'move' || a.name === 'tap') {
          const bow = Math.sin(Math.PI * q) * 0.03; cur = [a.from[0] + (a.to[0] - a.from[0]) * q, a.from[1] + (a.to[1] - a.from[1]) * q - bow];
          await page.mouse.move(cur[0] * vp.width, cur[1] * vp.height); await page.evaluate(([x, y]) => window.__stage.cursor(x, y), cur);
          if (p >= 1 && a.name === 'tap') { await page.evaluate(() => window.__stage.press()); await page.mouse.click(cur[0] * vp.width, cur[1] * vp.height); }
        } else if (a.name === 'scroll') {
          const target = Math.round(a.dy * q); scrolled += target - a.done; a.done = target;
        } else if (a.name === 'type') {
          if (a.keys.length) { await page.keyboard.type(a.keys.splice(0, 2).join('')); if (!a.keys.length) { await page.keyboard.press('Enter'); live.splice(live.indexOf(a), 1); } }
        }
        if (p >= 1 && live.includes(a)) live.splice(live.indexOf(a), 1);
      }
    });
  };
  const wipe = async (word, s) => {
    void page.evaluate((w) => { window.__stage.wipe(w, false, 480); }, word ?? '');
    await film(0.62);
    await set(s, word ?? '');
    if (s.enter) await page.evaluate(([h, q]) => window.__stage.enter(h, q), [s.enter, s.enterSel]);
    void page.evaluate(() => { window.__stage.wipe('', true, 520); });
  };
  const [first, ...rest] = item.scenes;
  await set(first); await play({ ...first, enter: undefined });
  for (const s of rest) { if (s.cut === false) await play(s); else { await wipe(s.word, s); await play({ ...s, enter: undefined }); } }
  if (item.loop !== false) { await wipe(first.word, { ...first, open: first.open ?? item.url }); await film(0.62); }
  return count / FPS;
}

const browser = await chromium.launch({ headless: true, args: ['--hide-scrollbars'] });
const tmp = path.join(os.tmpdir(), `scenes-${process.pid}`);
const failed = [];
for (const item of items) {
  process.stdout.write(`• ${item.id} … `);
  const vp = item.vp ?? { width: 1360, height: 850 };
  const context = await browser.newContext({ viewport: vp, reducedMotion: 'no-preference' });
  await context.addInitScript(clock);
  await context.addInitScript(stage, { wipe: item.wipe, hide: item.hide });
  const page = await context.newPage();
  try {
    if (item.signIn) await signIn(page, item);
    if (item.login) await apiLogin(context, item);
    await page.goto(item.url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2500);
    const dir = path.join(tmp, item.id); await mkdir(dir, { recursive: true });
    const length = await perform(page, item, vp, dir);
    const out = path.join(outDir, `${item.id}.mp4`);
    run(['-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-vf', 'scale=1280:800:flags=lanczos,setsar=1,format=yuv420p', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(item.crf ?? 25), '-movflags', '+faststart', out]);
    run(['-i', out, '-frames:v', '1', '-q:v', '3', path.join(outDir, `${item.id}.jpg`)]);
    console.log(`saved (${length.toFixed(1)} s)`);
  } catch (err) {
    failed.push(item.id);
    console.log(`skipped (${err.message.split('\n')[0]})`);
  }
  await context.close().catch(() => {});
}
await browser.close();
await rm(tmp, { recursive: true, force: true });
if (failed.length) { console.log(`\nNot recorded: ${failed.join(', ')}`); process.exitCode = 1; }
