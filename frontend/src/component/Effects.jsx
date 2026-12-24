import { useEffect, useRef, useState } from 'react';

/** Split-title: each character rises in with a stagger when scrolled into view. */
export function SplitTitle({ text, className = '', as: Tag = 'h2' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        el.classList.add('is-visible');
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = text.split(' ');
  let charIndex = 0;
  return (
    <Tag ref={ref} className={`rs-split ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <span className="rs-split-word" key={wi} aria-hidden="true">
          {word.split('').map((ch, ci) => {
            const delay = charIndex * 34;
            charIndex += 1;
            return (
              <span className="rs-split-char" key={ci} style={{ transitionDelay: `${delay}ms` }}>{ch}</span>
            );
          })}
          {wi < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Animated counter that counts up when it enters the viewport. */
export function Counter({ value, prefix = '', suffix = '', label, format = false }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return undefined;
    }
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const duration = 1500;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  const display = format ? shown.toLocaleString('en-IN') : shown;
  return (
    <div className="rs-counter" ref={ref}>
      <strong>{prefix}{display}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

/** Twinkling sparkle field used behind the giant NEED section. */
export function SparkleCanvas({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let stars = [];
    const build = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(150, Math.floor(w / 9)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.7 + Math.random() * 2, phase: Math.random() * 6.28,
        speed: 0.5 + Math.random() * 1.6,
        hue: ['#ffd9ec', '#d9c8ff', '#fff3c4', '#b8f4ff'][Math.floor(Math.random() * 4)],
      }));
    };
    const draw = (tms) => {
      const t = tms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.15 + 0.85 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 2.1) {
          ctx.strokeStyle = s.hue;
          ctx.lineWidth = 1;
          const L = s.r * 4.2 * a;
          ctx.beginPath();
          ctx.moveTo(s.x - L, s.y); ctx.lineTo(s.x + L, s.y);
          ctx.moveTo(s.x, s.y - L); ctx.lineTo(s.x, s.y + L);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };
    build();
    if (reduced) draw(900);
    else {
      const loop = (tms) => { draw(tms); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const onResize = () => { build(); if (reduced) draw(900); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} className={`rs-sparkle-canvas ${className}`} aria-hidden="true" />;
}

/* Decorative animated scenes for inner pages.
   variant: 'float' (services — floating shapes/orbs),
            'plane' (contact — paper plane on a dotted route),
            'work'  (work — floating browser windows / nodes) */
export function SceneCanvas({ variant = 'float', className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let items = [];
    const mouse = { x: 0.5, y: 0.5, px: 0.5, py: 0.5 };
    const COLORS = ['#8b7bff', '#ff8fb0', '#ffd166', '#7ee2a8', '#6bd5ff'];
    const build = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(300, rect.width); h = Math.max(220, rect.height);
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      items = Array.from({ length: variant === 'work' ? 9 : 16 }, (_, i) => ({
        x: Math.random(), y: Math.random(),
        size: variant === 'work' ? 54 + Math.random() * 90 : 10 + Math.random() * 34,
        depth: 0.3 + Math.random() * 0.7,
        phase: Math.random() * 6.28,
        speed: 0.25 + Math.random() * 0.5,
        color: COLORS[i % COLORS.length],
        shape: i % 4,
      }));
    };
    const roundRect = (x, y, rw, rh, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + rw, y, x + rw, y + rh, r);
      ctx.arcTo(x + rw, y + rh, x, y + rh, r);
      ctx.arcTo(x, y + rh, x, y, r);
      ctx.arcTo(x, y, x + rw, y, r);
      ctx.closePath();
    };
    const draw = (tms) => {
      const t = tms / 1000;
      mouse.px += (mouse.x - mouse.px) * 0.05;
      mouse.py += (mouse.y - mouse.py) * 0.05;
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.dataset.theme === 'light';
      // dotted connecting lines (work/float)
      if (variant !== 'plane') {
        ctx.strokeStyle = light ? 'rgba(109,88,230,0.25)' : 'rgba(139,123,255,0.28)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 7]);
        for (let i = 0; i < items.length - 1; i += 2) {
          const a = items[i];
          const b = items[i + 1];
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h + Math.sin(t * a.speed + a.phase) * 12);
          ctx.lineTo(b.x * w, b.y * h + Math.sin(t * b.speed + b.phase) * 12);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      for (const it of items) {
        const bob = Math.sin(t * it.speed + it.phase) * 14 * it.depth;
        const x = it.x * w + (mouse.px - 0.5) * -36 * it.depth;
        const y = it.y * h + bob + (mouse.py - 0.5) * -24 * it.depth;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(t * 0.3 + it.phase) * 0.16);
        ctx.globalAlpha = 0.5 + it.depth * 0.5;
        if (variant === 'work') {
          const bw = it.size * 1.5;
          const bh = it.size;
          ctx.fillStyle = light ? 'rgba(255,255,255,0.85)' : 'rgba(34,27,71,0.85)';
          ctx.strokeStyle = it.color;
          ctx.lineWidth = 1.4;
          roundRect(-bw / 2, -bh / 2, bw, bh, 10);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = it.color;
          ctx.globalAlpha *= 0.85;
          roundRect(-bw / 2, -bh / 2, bw, bh * 0.2, 10);
          ctx.fill();
          ctx.fillStyle = light ? 'rgba(76,63,125,0.55)' : 'rgba(201,191,232,0.6)';
          for (let r = 0; r < 3; r += 1) {
            roundRect(-bw / 2 + 10, -bh / 2 + bh * 0.34 + r * bh * 0.19, bw * (0.72 - r * 0.16), 5, 3);
            ctx.fill();
          }
          ['#ff6b6b', '#ffd166', '#7ee2a8'].forEach((c, i) => {
            ctx.fillStyle = c;
            ctx.beginPath();
            ctx.arc(-bw / 2 + 13 + i * 14, -bh / 2 + bh * 0.1, 3.4, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (it.shape === 0) {
          ctx.fillStyle = it.color;
          ctx.beginPath();
          ctx.arc(0, 0, it.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (it.shape === 1) {
          ctx.strokeStyle = it.color;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, 0, it.size * 0.46, 0, Math.PI * 2);
          ctx.stroke();
        } else if (it.shape === 2) {
          ctx.fillStyle = it.color;
          roundRect(-it.size / 2, -it.size / 2, it.size, it.size, it.size * 0.28);
          ctx.fill();
        } else {
          ctx.fillStyle = it.color;
          ctx.beginPath();
          for (let p = 0; p < 8; p += 1) {
            const a = (p / 8) * Math.PI * 2;
            const r = p % 2 === 0 ? it.size * 0.55 : it.size * 0.2;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (variant === 'plane') {
        // dotted flight route + paper plane looping along it
        const p = reduced ? 0.35 : (t * 0.07) % 1;
        const route = (u) => {
          const x = -40 + u * (w + 80);
          const y = h * 0.72 - Math.sin(u * Math.PI) * h * 0.46 + Math.sin(u * Math.PI * 3) * 14;
          return [x, y];
        };
        ctx.strokeStyle = light ? 'rgba(109,88,230,0.5)' : 'rgba(201,191,232,0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([2, 9]);
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let u = 0; u <= 1.001; u += 0.02) {
          const [x, y] = route(u);
          if (u === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        const [px, py] = route(p);
        const [nx, ny] = route(Math.min(1, p + 0.012));
        const angle = Math.atan2(ny - py, nx - px);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = 'rgba(109,88,230,0.65)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(30, 0); ctx.lineTo(-22, -15); ctx.lineTo(-12, 0); ctx.lineTo(-22, 15);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d9c8ff';
        ctx.beginPath();
        ctx.moveTo(30, 0); ctx.lineTo(-12, 0); ctx.lineTo(-4, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        // destination pin
        const [ex, ey] = route(0.97);
        ctx.fillStyle = '#ff8fb0';
        ctx.beginPath();
        ctx.arc(ex, ey - 16 + Math.sin(t * 2.4) * 3, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(ex, ey - 16 + Math.sin(t * 2.4) * 3, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    build();
    if (reduced) draw(1200);
    else {
      const loop = (tms) => { draw(tms); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const onResize = () => { build(); if (reduced) draw(1200); };
    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.y = (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [variant]);
  return <canvas ref={ref} className={`rs-scene-canvas ${className}`} aria-hidden="true" />;
}
