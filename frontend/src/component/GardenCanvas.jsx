import { useEffect, useRef } from 'react';

/* Procedural full-screen garden hero (Canvas 2D, no assets).
   Night: huge cratered moon, purple sky, twinkling stars, mouse-reactive
   fireflies, dense layered sunflower field, small pink/red flowers,
   grass, butterflies. Light theme = day garden with sun.
   Field layers are pre-rendered offscreen and drifted for sway/parallax,
   so the frame stays cheap. DPR capped, pauses offscreen, static frame
   under prefers-reduced-motion. */

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.round(w));
  c.height = Math.max(2, Math.round(h));
  return c;
}

/* ---------- sprites ---------- */
function sunflowerSprite(size, rand, warm) {
  const c = makeCanvas(size, size);
  const x = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2;
  const petals = 19 + Math.floor(rand() * 5);
  const tilt = rand() * Math.PI * 2;
  // two petal layers
  for (let layer = 0; layer < 2; layer += 1) {
    const len = R * (layer === 0 ? 0.98 : 0.8);
    const wid = R * (layer === 0 ? 0.3 : 0.26);
    for (let i = 0; i < petals; i += 1) {
      const a = tilt + (i / petals) * Math.PI * 2 + layer * 0.14;
      const wob = 0.9 + rand() * 0.18;
      x.save();
      x.translate(cx, cy);
      x.rotate(a);
      const g = x.createLinearGradient(0, 0, len * wob, 0);
      if (layer === 0) {
        g.addColorStop(0, warm ? '#d98a12' : '#c97e0e');
        g.addColorStop(0.55, '#f5b81e');
        g.addColorStop(1, '#ffd94d');
      } else {
        g.addColorStop(0, '#e89a10');
        g.addColorStop(1, '#ffc82e');
      }
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(R * 0.16, 0);
      x.quadraticCurveTo(len * 0.55, -wid, len * wob, 0);
      x.quadraticCurveTo(len * 0.55, wid, R * 0.16, 0);
      x.fill();
      x.restore();
    }
  }
  // dark seed head
  const headR = R * 0.42;
  const hg = x.createRadialGradient(cx - headR * 0.3, cy - headR * 0.3, headR * 0.1, cx, cy, headR);
  hg.addColorStop(0, '#4a2c10');
  hg.addColorStop(0.6, '#2a1708');
  hg.addColorStop(1, '#140a03');
  x.fillStyle = hg;
  x.beginPath();
  x.arc(cx, cy, headR, 0, Math.PI * 2);
  x.fill();
  // seed speckle (phyllotaxis dots)
  x.fillStyle = 'rgba(214,164,72,0.55)';
  const dots = Math.floor(size * 1.1);
  for (let i = 0; i < dots; i += 1) {
    const a = i * 2.39996;
    const r = headR * 0.92 * Math.sqrt(i / dots);
    const dx = cx + Math.cos(a) * r;
    const dy = cy + Math.sin(a) * r;
    x.beginPath();
    x.arc(dx, dy, Math.max(0.6, size * 0.008), 0, Math.PI * 2);
    x.fill();
  }
  // rim light
  x.strokeStyle = 'rgba(255,205,80,0.5)';
  x.lineWidth = Math.max(1, size * 0.012);
  x.beginPath();
  x.arc(cx, cy, headR, Math.PI * 0.9, Math.PI * 1.75);
  x.stroke();
  return c;
}

function smallFlowerSprite(size, color, rand) {
  const c = makeCanvas(size, size);
  const x = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const petals = 5 + Math.floor(rand() * 3);
  const tilt = rand() * Math.PI;
  for (let i = 0; i < petals; i += 1) {
    const a = tilt + (i / petals) * Math.PI * 2;
    x.save();
    x.translate(cx, cy);
    x.rotate(a);
    x.fillStyle = color;
    x.beginPath();
    x.ellipse(size * 0.27, 0, size * 0.27, size * 0.15, 0, 0, Math.PI * 2);
    x.fill();
    x.restore();
  }
  x.fillStyle = '#ffe9a3';
  x.beginPath();
  x.arc(cx, cy, size * 0.11, 0, Math.PI * 2);
  x.fill();
  return c;
}

function tulipSprite(size, color) {
  const c = makeCanvas(size, size * 1.15);
  const x = c.getContext('2d');
  x.fillStyle = color;
  x.beginPath();
  x.moveTo(size * 0.18, size * 0.12);
  x.quadraticCurveTo(size * 0.32, size * 0.34, size * 0.5, size * 0.16);
  x.quadraticCurveTo(size * 0.68, size * 0.34, size * 0.82, size * 0.12);
  x.quadraticCurveTo(size * 0.86, size * 0.72, size * 0.5, size * 1.02);
  x.quadraticCurveTo(size * 0.14, size * 0.72, size * 0.18, size * 0.12);
  x.fill();
  x.fillStyle = 'rgba(255,255,255,0.22)';
  x.beginPath();
  x.ellipse(size * 0.38, size * 0.48, size * 0.09, size * 0.3, 0.15, 0, Math.PI * 2);
  x.fill();
  return c;
}

function moonSprite(size, rand) {
  const c = makeCanvas(size, size);
  const x = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 2;
  const g = x.createRadialGradient(cx - R * 0.45, cy - R * 0.45, R * 0.1, cx, cy, R * 1.05);
  g.addColorStop(0, '#f4f2ec');
  g.addColorStop(0.55, '#cfccc2');
  g.addColorStop(0.85, '#9d9a90');
  g.addColorStop(1, '#76736a');
  x.fillStyle = g;
  x.beginPath();
  x.arc(cx, cy, R, 0, Math.PI * 2);
  x.fill();
  x.save();
  x.beginPath();
  x.arc(cx, cy, R, 0, Math.PI * 2);
  x.clip();
  // maria (dark seas)
  for (let i = 0; i < 20; i += 1) {
    const a = rand() * Math.PI * 2;
    const d = rand() * R * 0.78;
    const bx = cx + Math.cos(a) * d - R * 0.08;
    const by = cy + Math.sin(a) * d - R * 0.1;
    const br = R * (0.1 + rand() * 0.26);
    const mg = x.createRadialGradient(bx, by, 0, bx, by, br);
    mg.addColorStop(0, `rgba(96,94,90,${0.2 + rand() * 0.2})`);
    mg.addColorStop(1, 'rgba(88,86,82,0)');
    x.fillStyle = mg;
    x.beginPath();
    x.arc(bx, by, br, 0, Math.PI * 2);
    x.fill();
  }
  // craters
  for (let i = 0; i < 80; i += 1) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * R * 0.94;
    const px = cx + Math.cos(a) * d;
    const py = cy + Math.sin(a) * d;
    const pr = R * (0.01 + rand() * rand() * 0.055);
    x.fillStyle = `rgba(82,80,76,${0.13 + rand() * 0.2})`;
    x.beginPath();
    x.arc(px, py, pr, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = 'rgba(255,255,250,0.4)';
    x.lineWidth = Math.max(0.6, pr * 0.22);
    x.beginPath();
    x.arc(px, py, pr, Math.PI * 1.05, Math.PI * 1.8);
    x.stroke();
  }
  // terminator shading bottom-right
  const tg = x.createRadialGradient(cx - R * 0.7, cy - R * 0.7, R * 0.4, cx, cy, R * 1.35);
  tg.addColorStop(0.62, 'rgba(20,18,30,0)');
  tg.addColorStop(1, 'rgba(20,18,34,0.42)');
  x.fillStyle = tg;
  x.fillRect(0, 0, size, size);
  x.restore();
  return c;
}

function glowSprite(size, rgb) {
  const c = makeCanvas(size, size);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, `rgba(${rgb},1)`);
  g.addColorStop(0.25, `rgba(${rgb},0.55)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  return c;
}

const SMALL_COLORS = ['#ff7fa5', '#ff5d73', '#e83e5f', '#ff9e6b', '#ffb3c8', '#c77dff', '#ff6b4a', '#f72585'];

/* One pre-rendered depth layer of the field. */
function buildLayer(w, h, opts, sprites, rand) {
  const pad = 64;
  const c = makeCanvas(w + pad * 2, h);
  const x = c.getContext('2d');
  const { yTop, yBottom, count, sizeMin, sizeMax, stem, smallRatio, alpha, dark } = opts;
  const items = [];
  for (let i = 0; i < count; i += 1) {
    const t = Math.pow(rand(), 0.8);
    const y = yTop + t * (yBottom - yTop);
    const size = sizeMin + (sizeMax - sizeMin) * t * (0.75 + rand() * 0.5);
    items.push({ x: rand() * (w + pad * 2), y, size, t, small: rand() < smallRatio, flip: rand() < 0.5 });
  }
  items.sort((a, b) => a.y - b.y);
  for (const it of items) {
    const baseY = h + 30;
    const lean = (rand() - 0.5) * it.size * 0.35;
    // stem
    x.strokeStyle = stem;
    x.lineWidth = Math.max(1.2, it.size * 0.045);
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(it.x + lean * 0.4, baseY);
    x.quadraticCurveTo(it.x + lean, (it.y + baseY) / 2, it.x, it.y + it.size * 0.18);
    x.stroke();
    // leaf
    if (it.size > 34 && rand() < 0.8) {
      const ly = it.y + (baseY - it.y) * (0.3 + rand() * 0.35);
      const dir = it.flip ? 1 : -1;
      x.fillStyle = stem;
      x.save();
      x.translate(it.x + lean * 0.5, ly);
      x.rotate(dir * (0.5 + rand() * 0.4));
      x.beginPath();
      x.ellipse(dir * it.size * 0.24, 0, it.size * 0.26, it.size * 0.09, 0, 0, Math.PI * 2);
      x.fill();
      x.restore();
    }
    x.globalAlpha = alpha;
    if (it.small) {
      const sp = rand() < 0.45
        ? sprites.tulips[Math.floor(rand() * sprites.tulips.length)]
        : sprites.smalls[Math.floor(rand() * sprites.smalls.length)];
      const s = it.size * (0.32 + rand() * 0.22);
      x.drawImage(sp, it.x - s / 2, it.y - s / 2, s, s * (sp.height / sp.width));
    } else {
      const sp = sprites.suns[Math.floor(rand() * sprites.suns.length)];
      x.save();
      x.translate(it.x, it.y);
      x.rotate((rand() - 0.5) * 0.22);
      if (it.flip) x.scale(-1, 1);
      x.drawImage(sp, -it.size / 2, -it.size / 2, it.size, it.size);
      x.restore();
    }
    x.globalAlpha = 1;
  }
  // grass blades along the bottom of this layer
  const blades = Math.floor(w / (opts.grassGap || 7));
  x.lineCap = 'round';
  for (let i = 0; i < blades; i += 1) {
    const gx = rand() * (w + pad * 2);
    const gh = (opts.grassMin || 30) + rand() * (opts.grassMax || 90);
    const bend = (rand() - 0.5) * 26;
    x.strokeStyle = rand() < 0.5 ? stem : dark;
    x.lineWidth = 1.6 + rand() * 2.4;
    x.beginPath();
    x.moveTo(gx, h + 6);
    x.quadraticCurveTo(gx + bend * 0.3, h - gh * 0.6, gx + bend, h - gh);
    x.stroke();
  }
  return c;
}

export default function GardenCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let running = true;
    let visible = true;
    let w = 0;
    let h = 0;
    let scene = null;
    const mouse = { x: -9999, y: -9999, tx: 0, ty: 0, px: 0, py: 0 };

    const isLight = () => document.documentElement.dataset.theme === 'light';

    function build() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(320, rect.width);
      h = Math.max(420, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const light = isLight();
      const rand = rng(light ? 4242 : 20261224);
      const mobile = w < 640;
      const density = mobile ? 0.62 : 1;

      const sprites = {
        suns: [0, 1, 2, 3].map(() => sunflowerSprite(220, rand, light)),
        smalls: SMALL_COLORS.map((col) => smallFlowerSprite(90, col, rand)),
        tulips: ['#ff8fab', '#e83e5f', '#ff9e6b', '#c77dff'].map((col) => tulipSprite(80, col)),
      };
      const horizon = h * (mobile ? 0.46 : 0.5);
      const layers = [
        buildLayer(w, h, {
          yTop: horizon - h * 0.015, yBottom: h * 0.66, count: Math.floor(120 * density),
          sizeMin: 22, sizeMax: mobile ? 58 : 74, smallRatio: 0.34,
          stem: light ? '#3d6b35' : '#1d3320', dark: light ? '#2f5529' : '#12220f',
          alpha: light ? 0.95 : 0.88, grassGap: 16, grassMin: 14, grassMax: 44,
        }, sprites, rand),
        buildLayer(w, h, {
          yTop: h * 0.6, yBottom: h * 0.85, count: Math.floor(86 * density),
          sizeMin: 46, sizeMax: mobile ? 96 : 128, smallRatio: 0.3,
          stem: light ? '#2f5529' : '#16281a', dark: light ? '#23401f' : '#0c1a0e',
          alpha: 1, grassGap: 10, grassMin: 26, grassMax: 80,
        }, sprites, rand),
        buildLayer(w, h, {
          yTop: h * 0.8, yBottom: h * 1.04, count: Math.floor(44 * density),
          sizeMin: 84, sizeMax: mobile ? 150 : 205, smallRatio: 0.24,
          stem: light ? '#23401f' : '#0e2012', dark: light ? '#1a3317' : '#08150a',
          alpha: 1, grassGap: 6, grassMin: 44, grassMax: 140,
        }, sprites, rand),
      ];
      // a few hero foreground sunflowers pinned near the edges, like the ref
      const fg = [];
      const fgSpots = mobile
        ? [[0.06, 0.62, 120], [0.94, 0.58, 132], [0.9, 0.86, 150], [0.1, 0.9, 110]]
        : [[0.045, 0.6, 175], [0.13, 0.52, 120], [0.9, 0.55, 185], [0.97, 0.72, 150], [0.93, 0.92, 165], [0.06, 0.88, 130]];
      for (const [fx, fy, fs] of fgSpots) {
        fg.push({ x: fx * w, y: fy * h, size: fs, phase: rand() * 6.28, sp: sprites.suns[Math.floor(rand() * 4)] });
      }
      const stars = Array.from({ length: light ? 0 : 190 }, () => ({
        x: rand() * w, y: rand() * h * 0.55, r: 0.6 + rand() * 1.7,
        phase: rand() * 6.28, speed: 0.6 + rand() * 1.8,
      }));
      const flies = Array.from({ length: light ? 26 : 74 }, () => ({
        x: rand() * w, y: h * 0.18 + rand() * h * 0.72,
        vx: (rand() - 0.5) * 0.24, vy: (rand() - 0.5) * 0.18,
        r: 1.4 + rand() * 2.6, phase: rand() * 6.28, bokeh: rand() < 0.16,
      }));
      const butterflies = Array.from({ length: mobile ? 3 : 6 }, (_, i) => ({
        cx: w * (0.14 + rand() * 0.72), cy: h * (0.34 + rand() * 0.3),
        rx: 60 + rand() * 150, ry: 26 + rand() * 54,
        speed: 0.14 + rand() * 0.16, phase: rand() * 6.28,
        size: 11 + rand() * 9,
        color: ['#ff9e4f', '#ff7fa5', '#c77dff', '#ffd166', '#7ee2a8', '#ff6b4a'][i % 6],
      }));
      scene = {
        light, horizon, layers, fg, stars, flies, butterflies,
        moon: moonSprite(420, rand),
        glowWarm: glowSprite(96, light ? '255,214,120' : '232,255,170'),
        glowMoon: glowSprite(256, light ? '255,220,150' : '210,200,255'),
      };
    }

    function drawButterfly(b, t) {
      const x = b.cx + Math.cos(t * b.speed + b.phase) * b.rx + mouse.px * -14;
      const y = b.cy + Math.sin(t * b.speed * 1.7 + b.phase) * b.ry + Math.sin(t * 2.2 + b.phase) * 6;
      const flap = 0.25 + 0.75 * Math.abs(Math.sin(t * 10 + b.phase * 3));
      const heading = Math.cos(t * b.speed + b.phase) > 0 ? 1 : -1;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(heading * 0.35 + Math.sin(t * 1.6 + b.phase) * 0.18);
      // wings spread left/right of the body, foreshortened by the flap
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir * flap, 1);
        ctx.fillStyle = b.color;
        ctx.globalAlpha = 0.94;
        ctx.beginPath();
        ctx.ellipse(b.size * 0.78, -b.size * 0.34, b.size * 0.82, b.size * 0.46, -0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.ellipse(b.size * 0.62, b.size * 0.4, b.size * 0.6, b.size * 0.38, 0.55, 0, Math.PI * 2);
        ctx.fill();
        // wing spots
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = '#fff7e0';
        ctx.beginPath();
        ctx.arc(b.size * 0.95, -b.size * 0.5, b.size * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#241a10';
      ctx.beginPath();
      ctx.ellipse(0, 0, b.size * 0.15, b.size * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -b.size * 0.78, b.size * 0.17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#241a10';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, -b.size * 0.85);
        ctx.quadraticCurveTo(dir * b.size * 0.3, -b.size * 1.25, dir * b.size * 0.5, -b.size * 1.3);
        ctx.stroke();
      }
      ctx.restore();
    }

    function draw(tms) {
      if (!scene) return;
      const t = tms / 1000;
      const { light, horizon } = scene;
      mouse.px += (mouse.tx - mouse.px) * 0.045;
      mouse.py += (mouse.ty - mouse.py) * 0.045;

      // sky
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      if (light) {
        sky.addColorStop(0, '#8ec9f2');
        sky.addColorStop(0.42, '#cdeafd');
        sky.addColorStop(0.62, '#fdf3d3');
        sky.addColorStop(1, '#f7e8bd');
      } else {
        sky.addColorStop(0, '#0a0522');
        sky.addColorStop(0.34, '#241060');
        sky.addColorStop(0.52, '#3d1785');
        sky.addColorStop(0.66, '#2a1058');
        sky.addColorStop(1, '#12082e');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // nebula / clouds
      const blobs = light
        ? [[0.22, 0.16, 0.34, '255,255,255', 0.5], [0.78, 0.1, 0.3, '255,255,255', 0.42], [0.55, 0.3, 0.26, '255,244,214', 0.4]]
        : [[0.78, 0.3, 0.4, '124,80,220', 0.34], [0.2, 0.22, 0.32, '90,50,190', 0.3], [0.55, 0.48, 0.3, '190,90,200', 0.16]];
      for (const [bx, by, br, rgb, a] of blobs) {
        const g = ctx.createRadialGradient(bx * w, by * h, 0, bx * w, by * h, br * w);
        g.addColorStop(0, `rgba(${rgb},${a})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h * 0.72);
      }
      if (light) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        for (let i = 0; i < 7; i += 1) {
          const cxp = ((i * 0.17 + 0.06 + t * 0.004 * (i % 3 + 1)) % 1.15) * w;
          const cyp = h * (0.08 + (i % 4) * 0.07);
          const s = 34 + (i % 3) * 22;
          ctx.beginPath();
          ctx.ellipse(cxp, cyp, s * 1.7, s * 0.42, 0, 0, Math.PI * 2);
          ctx.ellipse(cxp - s * 0.7, cyp + s * 0.12, s, s * 0.34, 0, 0, Math.PI * 2);
          ctx.ellipse(cxp + s * 0.75, cyp + s * 0.1, s * 1.1, s * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // stars
      for (const s of scene.stars) {
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = tw;
        ctx.fillStyle = '#f2ecff';
        ctx.beginPath();
        ctx.arc(s.x + mouse.px * -6, s.y + mouse.py * -4, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // moon / sun, top-right like the reference
      const moonR = Math.min(w, h) * (w < 640 ? 0.19 : 0.175);
      const moonX = w * (w < 640 ? 0.72 : 0.68) + mouse.px * -10;
      const moonY = h * 0.235 + mouse.py * -7;
      const glowSize = moonR * 5.2;
      ctx.globalAlpha = light ? 0.95 : 0.55;
      ctx.drawImage(scene.glowMoon, moonX - glowSize / 2, moonY - glowSize / 2, glowSize, glowSize);
      ctx.globalAlpha = 1;
      if (light) {
        const sg = ctx.createRadialGradient(moonX - moonR * 0.3, moonY - moonR * 0.3, moonR * 0.1, moonX, moonY, moonR);
        sg.addColorStop(0, '#fffbe8');
        sg.addColorStop(0.7, '#ffe08a');
        sg.addColorStop(1, '#ffb84d');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR * 0.78, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.drawImage(scene.moon, moonX - moonR, moonY - moonR, moonR * 2, moonR * 2);
      }

      // distant hill / field base
      const hillGrad = ctx.createLinearGradient(0, horizon - h * 0.03, 0, h);
      if (light) { hillGrad.addColorStop(0, '#5d8a46'); hillGrad.addColorStop(0.35, '#40632f'); hillGrad.addColorStop(1, '#27451e'); }
      else { hillGrad.addColorStop(0, '#1d3018'); hillGrad.addColorStop(0.35, '#14240f'); hillGrad.addColorStop(1, '#08150a'); }
      ctx.fillStyle = hillGrad;
      ctx.beginPath();
      ctx.moveTo(0, horizon + h * 0.03);
      ctx.quadraticCurveTo(w * 0.3, horizon - h * 0.025, w * 0.58, horizon + h * 0.012);
      ctx.quadraticCurveTo(w * 0.82, horizon + h * 0.04, w, horizon);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      const ground = ctx.createLinearGradient(0, horizon, 0, h);
      ground.addColorStop(0, light ? 'rgba(70,120,52,0)' : 'rgba(10,24,10,0)');
      ground.addColorStop(1, light ? 'rgba(26,52,20,0.55)' : 'rgba(3,10,5,0.88)');
      ctx.fillStyle = ground;
      ctx.fillRect(0, horizon, w, h - horizon);

      // horizon mist so the field melts into the sky
      const mist = ctx.createLinearGradient(0, horizon - h * 0.055, 0, horizon + h * 0.09);
      mist.addColorStop(0, light ? 'rgba(253,243,211,0)' : 'rgba(90,60,180,0)');
      mist.addColorStop(0.5, light ? 'rgba(253,243,211,0.4)' : 'rgba(110,80,210,0.3)');
      mist.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, horizon - h * 0.055, w, h * 0.145);

      // field layers with sway + parallax
      const drifts = [3, 6, 11];
      scene.layers.forEach((layer, i) => {
        const sway = Math.sin(t * (0.5 + i * 0.16)) * drifts[i] * 0.55;
        const ox = -64 + sway + mouse.px * -drifts[i] * 1.6;
        const oy = mouse.py * -drifts[i] * 0.5;
        ctx.drawImage(layer, ox, oy);
      });

      // pinned foreground sunflowers (individual sway)
      for (const f of scene.fg) {
        const sway = Math.sin(t * 0.8 + f.phase) * 7;
        ctx.strokeStyle = light ? '#1f3d1a' : '#0a1c0d';
        ctx.lineWidth = Math.max(3, f.size * 0.035);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(f.x, h + 20);
        ctx.quadraticCurveTo(f.x + sway * 0.4, (f.y + h) / 2, f.x + sway, f.y + f.size * 0.2);
        ctx.stroke();
        ctx.save();
        ctx.translate(f.x + sway + mouse.px * -16, f.y);
        ctx.rotate(Math.sin(t * 0.8 + f.phase) * 0.05);
        ctx.drawImage(f.sp, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      // butterflies
      for (const b of scene.butterflies) drawButterfly(b, t);

      // fireflies / pollen, drawn to the cursor
      for (const f of scene.flies) {
        const dx = mouse.x - f.x;
        const dy = mouse.y - f.y;
        const dist = Math.hypot(dx, dy);
        if (!reduced && dist < 240 && dist > 46) {
          f.vx += (dx / dist) * 0.006;
          f.vy += (dy / dist) * 0.006;
        }
        f.vx += Math.sin(t * 0.9 + f.phase) * 0.004;
        f.vy += Math.cos(t * 0.7 + f.phase * 1.3) * 0.0035;
        f.vx *= 0.985;
        f.vy *= 0.985;
        f.x += f.vx + Math.sin(t + f.phase) * 0.22;
        f.y += f.vy + Math.cos(t * 0.8 + f.phase) * 0.16;
        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        if (f.y < h * 0.06) f.y = h * 0.06;
        if (f.y > h * 0.97) f.y = h * 0.97;
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + f.phase));
        const near = dist < 200 ? 1.7 : 1;
        const size = (f.bokeh ? f.r * 15 : f.r * 7.5) * near;
        ctx.globalAlpha = (f.bokeh ? 0.32 : 0.85) * pulse * (light ? 0.55 : 1);
        ctx.drawImage(scene.glowWarm, f.x - size / 2, f.y - size / 2, size, size);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = light ? '#fff3c4' : '#f4ffd2';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // vignette + bottom fade into page
      const vg = ctx.createLinearGradient(0, h * 0.55, 0, h);
      vg.addColorStop(0, 'rgba(8,4,24,0)');
      vg.addColorStop(1, light ? 'rgba(30,50,24,0.34)' : 'rgba(6,3,18,0.72)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, h * 0.55, w, h * 0.45);
    }

    function loop(tms) {
      if (!running) return;
      if (visible && !document.hidden) draw(tms);
      raf = requestAnimationFrame(loop);
    }

    build();
    if (reduced) {
      draw(1400);
    } else {
      raf = requestAnimationFrame(loop);
    }

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { build(); if (reduced) draw(1400); }, 180);
    };
    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.tx = (mouse.x / Math.max(1, rect.width) - 0.5) * 2;
      mouse.ty = (mouse.y / Math.max(1, rect.height) - 0.5) * 2;
    };
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(canvas);
    const themeObserver = new MutationObserver(() => { build(); if (reduced) draw(1400); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={`rs-garden-canvas ${className}`} aria-hidden="true" />;
}
