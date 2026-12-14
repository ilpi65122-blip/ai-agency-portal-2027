// Hero 3D: the two logo slabs as glass prisms over a white base bar. They refract a moving
// light field, turn toward the cursor, and on scroll break apart into shards while the
// project wall assembles behind the headline. Static image fallback on phones / reduced motion.
import * as THREE from 'three';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let state = null;

function lightTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d');
  const paint = (t) => {
    const bg = g.createLinearGradient(0, 0, 1024, 512); bg.addColorStop(0, '#1b0b30'); bg.addColorStop(1, '#0a1024');
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
    const blobs = [[200 + Math.sin(t * .4) * 80, 380, 300, '255,90,31'], [520 + Math.cos(t * .3) * 120, 220, 260, '255,46,147'], [860, 110 + Math.sin(t * .5) * 60, 320, '124,92,255'], [700, 420, 200, '255,180,120']];
    for (const [x, y, r, col] of blobs) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},.95)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); }
    // bright strips act as studio lights in the reflections
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(120, 40, 260, 14); g.fillRect(640, 470, 300, 10); g.fillRect(900, 60, 12, 200);
  };
  paint(0);
  const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, paint };
}

function mount(el) {
  const w = el.clientWidth, h = el.clientHeight;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, w / h, .1, 100); cam.position.set(0, 0, 14);
  const light = lightTexture();
  const pmrem = new THREE.PMREMGenerator(renderer);
  let env = pmrem.fromEquirectangular(light.tex); scene.environment = env.texture;

  const glass = (tint) => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(tint).lerp(new THREE.Color('#ffffff'), .55), metalness: 0, roughness: .06,
    transmission: 1, thickness: 1.4, ior: 1.52, dispersion: 4, clearcoat: 1, clearcoatRoughness: .04,
    iridescence: .7, iridescenceIOR: 1.35, attenuationColor: new THREE.Color(tint), attenuationDistance: 3.2,
    envMapIntensity: 1.6, transparent: true,
  });
  const group = new THREE.Group(); scene.add(group);
  const slabGeo = new THREE.BoxGeometry(1.25, 5.4, 1.05, 1, 1, 1);
  const a = new THREE.Mesh(slabGeo, glass('#FF5A1F')); a.position.set(-.95, .35, 0); a.rotation.z = -.42;
  const b = new THREE.Mesh(slabGeo, glass('#7C5CFF')); b.position.set(1.05, .35, 0); b.rotation.z = -.42;
  const base = new THREE.Mesh(new THREE.BoxGeometry(5.2, .42, .9), glass('#ffffff')); base.position.set(.05, -2.75, 0);
  group.add(a, b, base);

  // shards that the slabs break into on scroll
  const shardGeo = new THREE.TetrahedronGeometry(.32, 0);
  const shardMat = glass('#FF2E93');
  const N = 70, shards = new THREE.InstancedMesh(shardGeo, shardMat, N); group.add(shards);
  const seeds = Array.from({ length: N }, (_, i) => {
    const src = i % 2 ? b : a; const t = Math.random() - .5;
    return { from: new THREE.Vector3(src.position.x + Math.sin(.42) * t * 5, src.position.y + Math.cos(.42) * t * 5, (Math.random() - .5)),
      dir: new THREE.Vector3((Math.random() - .5) * 2 + (i % 2 ? 1 : -1), (Math.random() - .5) * 2, Math.random() * 2.5 + .5).normalize(),
      dist: 4 + Math.random() * 7, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(6), s: .5 + Math.random() * .9 };
  });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();

  // floating dust
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 600 }, () => (Math.random() - .5) * 18), 3)),
    new THREE.PointsMaterial({ size: .03, color: '#ffd0ea', transparent: true, opacity: .7 }));
  scene.add(dust);

  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.PointLight('#FF2E93', 40, 30); rim.position.set(-4, -2, 4); scene.add(rim);

  let mx = 0, my = 0, tx = 0, ty = 0, raf, last = 0, visible = true, envT = 0;
  const onMove = (ev) => { mx = (ev.clientX / innerWidth) * 2 - 1; my = (ev.clientY / innerHeight) * 2 - 1; };
  addEventListener('pointermove', onMove, { passive: true });
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 }); io.observe(el);
  const onResize = () => { const W = el.clientWidth, H = el.clientHeight; renderer.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); place(); };
  const place = () => { const wide = el.clientWidth > 1100; group.position.x = wide ? 4.1 : 2.2; group.scale.setScalar(wide ? .88 : .7); };
  place(); addEventListener('resize', onResize);

  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    const time = t / 1000, dt = Math.min(.05, time - last); last = time;
    const p = Math.min(1, Math.max(0, window.__heroP || 0));
    tx += (mx - tx) * .05; ty += (my - ty) * .05;
    group.rotation.y = tx * .55 + Math.sin(time * .3) * .12;
    group.rotation.x = ty * .3 + Math.cos(time * .25) * .05;
    const fly = p * p;
    a.position.set(-.95 - fly * 4, .35 + fly * 3, fly * 3); a.rotation.set(fly * 2, fly * 1.5, -.42 + time * 0 - fly);
    b.position.set(1.05 + fly * 4, .35 - fly * 2.5, fly * 2); b.rotation.set(-fly * 2, -fly * 1.2, -.42 + fly);
    base.position.y = -2.75 - fly * 4; base.rotation.x = fly * 1.4;
    const solid = 1 - Math.min(1, p * 2.2);
    a.material.opacity = b.material.opacity = base.material.opacity = Math.max(0, solid);
    a.visible = b.visible = base.visible = solid > .01;
    shards.visible = p > .02;
    if (shards.visible) {
      seeds.forEach((s, i) => {
        v.copy(s.dir).multiplyScalar(s.dist * p).add(s.from);
        e.set(s.spin.x * p + time * .3, s.spin.y * p, s.spin.z * p); q.setFromEuler(e);
        const k = s.s * Math.min(1, p * 4) * (1 - Math.max(0, p - .75) * 4);
        sc.setScalar(Math.max(0, k)); m4.compose(v, q, sc); shards.setMatrixAt(i, m4);
      });
      shards.instanceMatrix.needsUpdate = true;
    }
    dust.rotation.y = time * .02; dust.position.y = -p * 2;
    // the light field moves slowly; refresh the environment a few times a second
    envT += dt; if (envT > .25) { envT = 0; light.paint(time); light.tex.needsUpdate = true; env.dispose(); env = pmrem.fromEquirectangular(light.tex); scene.environment = env.texture; }
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('resize', onResize);
    renderer.dispose(); pmrem.dispose(); el.innerHTML = '';
  };
}

function sync() {
  const el = document.getElementById('hero-gl');
  if (state && (!el || state.el !== el)) { state.stop(); state = null; }
  if (!el || state) return;
  const fb = document.getElementById('hero-fallback');
  if (reduce || innerWidth < 760) return; // keep the static render
  const stop = mount(el);
  if (stop) { state = { el, stop }; if (fb) fb.style.display = 'none'; }
}
addEventListener('ilpi:view', () => requestAnimationFrame(sync));
sync();
