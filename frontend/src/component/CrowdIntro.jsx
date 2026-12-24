import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/* Crowd intro: shown on EVERY fresh homepage load ("open karte hi ye
   hona chahiye"). Light lavender/pink gradient, serif headline with
   gradient "right place." + hand-drawn underline, navy chips, gradient
   Enter pill, animated black-and-white illustrated crowd along the
   bottom (procedural canvas art, drawn by us). Esc / Enter dismiss.
   Under prefers-reduced-motion the intro still shows, fully static.
   A pre-paint cover (html.intro-pending, set in index.html) prevents
   a flash of the page behind it. */

const CHIPS = ['Websites from ₹9,000', 'Quote in 6 hours', 'Available 24/7'];

/* Deterministic pseudo-random so the crowd is stable between renders. */
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function CrowdCanvas({ still }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let w = 0;
    let h = 0;
    let people = [];

    const build = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = seeded(20261224);
      const unit = w < 560 ? Math.max(40, w / 9) : Math.max(54, Math.min(96, w / 15));
      const rows = [
        { y: 0.30, size: 0.72, gap: unit * 0.82 },
        { y: 0.56, size: 0.92, gap: unit * 0.95 },
        { y: 0.86, size: 1.18, gap: unit * 1.12 },
      ];
      people = [];
      rows.forEach((row, ri) => {
        const count = Math.ceil(w / row.gap) + 2;
        for (let i = 0; i < count; i += 1) {
          people.push({
            x: i * row.gap - row.gap * 0.4 + (ri % 2) * row.gap * 0.45 + (rand() - 0.5) * unit * 0.22,
            baseY: h * row.y + (rand() - 0.5) * unit * 0.14,
            size: row.size * (0.9 + rand() * 0.22) * unit,
            phase: rand() * 6.28,
            speed: 0.9 + rand() * 0.9,
            skin: ['#ffffff', '#fdf6ec', '#f7ead9', '#efe3d3'][Math.floor(rand() * 4)],
            hair: Math.floor(rand() * 7), // 0 cap,1 bun,2 spiky,3 long,4 bald+beard,5 curly,6 side-part
            glasses: rand() < 0.3,
            beard: rand() < 0.3,
            earring: rand() < 0.25,
            shirt: Math.floor(rand() * 5), // 0 black,1 white,2 stripes,3 dots,4 collar
            smile: rand(),
          });
        }
      });
    };

    const drawPerson = (p, t) => {
      const bob = still ? 0 : Math.abs(Math.sin(t * p.speed + p.phase)) * p.size * 0.045;
      const s = p.size;
      const x = p.x;
      const y = p.baseY - bob; // head centre
      const ink = '#14101f';
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      /* torso / shirt */
      const shoulderY = y + s * 0.34;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.46, h + 6);
      ctx.quadraticCurveTo(x - s * 0.46, shoulderY, x - s * 0.18, shoulderY - s * 0.04);
      ctx.lineTo(x + s * 0.18, shoulderY - s * 0.04);
      ctx.quadraticCurveTo(x + s * 0.46, shoulderY, x + s * 0.46, h + 6);
      ctx.closePath();
      ctx.fillStyle = p.shirt === 0 ? ink : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.6, s * 0.035);
      ctx.stroke();
      ctx.save();
      ctx.clip();
      if (p.shirt === 2) { // stripes
        ctx.fillStyle = ink;
        for (let i = 0; i < 4; i += 1) {
          ctx.fillRect(x - s * 0.5, shoulderY + s * (0.12 + i * 0.17), s, s * 0.07);
        }
      } else if (p.shirt === 3) { // dots
        ctx.fillStyle = ink;
        for (let r = 0; r < 3; r += 1) {
          for (let c = -2; c <= 2; c += 1) {
            ctx.beginPath();
            ctx.arc(x + c * s * 0.19 + (r % 2) * s * 0.09, shoulderY + s * (0.16 + r * 0.19), s * 0.035, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (p.shirt === 4) { // collar V
        ctx.beginPath();
        ctx.moveTo(x - s * 0.16, shoulderY - s * 0.03);
        ctx.lineTo(x, shoulderY + s * 0.2);
        ctx.lineTo(x + s * 0.16, shoulderY - s * 0.03);
        ctx.strokeStyle = p.shirt === 0 ? '#fff' : ink;
        ctx.lineWidth = Math.max(1.6, s * 0.04);
        ctx.stroke();
      }
      ctx.restore();

      /* neck */
      ctx.fillStyle = p.skin;
      ctx.fillRect(x - s * 0.09, y + s * 0.16, s * 0.18, s * 0.2);

      /* long hair behind face */
      if (p.hair === 3) {
        ctx.beginPath();
        ctx.ellipse(x, y + s * 0.1, s * 0.34, s * 0.46, 0, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();
      }

      /* face */
      ctx.beginPath();
      ctx.ellipse(x, y, s * 0.255, s * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.skin;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.6, s * 0.035);
      ctx.stroke();

      /* ears + earring */
      ctx.beginPath();
      ctx.arc(x - s * 0.26, y + s * 0.02, s * 0.055, 0, Math.PI * 2);
      ctx.arc(x + s * 0.26, y + s * 0.02, s * 0.055, 0, Math.PI * 2);
      ctx.fillStyle = p.skin;
      ctx.fill();
      ctx.stroke();
      if (p.earring) {
        ctx.beginPath();
        ctx.arc(x + s * 0.27, y + s * 0.13, s * 0.04, 0, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.max(1.4, s * 0.03);
        ctx.stroke();
      }

      /* hair styles */
      ctx.fillStyle = ink;
      if (p.hair === 0) { // cap
        ctx.beginPath();
        ctx.ellipse(x, y - s * 0.17, s * 0.3, s * 0.17, 0, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + s * 0.3, y - s * 0.17, s * 0.17, s * 0.05, 0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.hair === 1) { // bun
        ctx.beginPath();
        ctx.arc(x, y - s * 0.4, s * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x, y - s * 0.14, s * 0.27, s * 0.19, 0, Math.PI * 1.02, Math.PI * 1.98);
        ctx.fill();
      } else if (p.hair === 2) { // spiky
        ctx.beginPath();
        const spikes = 7;
        for (let i = 0; i <= spikes; i += 1) {
          const a = Math.PI + (i / spikes) * Math.PI;
          const r = s * (i % 2 ? 0.3 : 0.42);
          const px = x + Math.cos(a) * r;
          const py = y - s * 0.08 + Math.sin(a) * r * 0.92;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.hair === 3) { // long, fringe
        ctx.beginPath();
        ctx.ellipse(x, y - s * 0.16, s * 0.27, s * 0.18, 0, Math.PI, 0);
        ctx.fill();
      } else if (p.hair === 5) { // curly afro
        for (let i = 0; i < 9; i += 1) {
          const a = Math.PI + (i / 8) * Math.PI;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * s * 0.26, y - s * 0.1 + Math.sin(a) * s * 0.24, s * 0.13, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (p.hair === 6) { // side part sweep
        ctx.beginPath();
        ctx.ellipse(x - s * 0.03, y - s * 0.18, s * 0.28, s * 0.17, -0.18, Math.PI * 0.95, Math.PI * 2.05);
        ctx.fill();
      }
      /* hair 4 = bald */

      /* beard */
      if (p.beard || p.hair === 4) {
        ctx.beginPath();
        ctx.ellipse(x, y + s * 0.17, s * 0.24, s * 0.2, 0, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.quadraticCurveTo(x, y + s * 0.34, x - s * 0.24, y + s * 0.1);
        ctx.closePath();
        ctx.fillStyle = ink;
        ctx.fill();
      }

      /* eyes */
      ctx.fillStyle = ink;
      const eyeY = y - s * 0.02;
      ctx.beginPath();
      ctx.arc(x - s * 0.1, eyeY, Math.max(1.6, s * 0.028), 0, Math.PI * 2);
      ctx.arc(x + s * 0.1, eyeY, Math.max(1.6, s * 0.028), 0, Math.PI * 2);
      ctx.fill();
      /* brows */
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.5, s * 0.032);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.16, eyeY - s * 0.09);
      ctx.quadraticCurveTo(x - s * 0.1, eyeY - s * 0.12, x - s * 0.04, eyeY - s * 0.09);
      ctx.moveTo(x + s * 0.04, eyeY - s * 0.09);
      ctx.quadraticCurveTo(x + s * 0.1, eyeY - s * 0.12, x + s * 0.16, eyeY - s * 0.09);
      ctx.stroke();
      /* nose */
      ctx.beginPath();
      ctx.moveTo(x + s * 0.01, y + s * 0.03);
      ctx.quadraticCurveTo(x - s * 0.03, y + s * 0.1, x + s * 0.02, y + s * 0.12);
      ctx.stroke();
      /* mouth */
      if (!(p.beard || p.hair === 4)) {
        ctx.beginPath();
        if (p.smile > 0.55) {
          ctx.arc(x, y + s * 0.13, s * 0.09, 0.15 * Math.PI, 0.85 * Math.PI);
        } else {
          ctx.moveTo(x - s * 0.07, y + s * 0.19);
          ctx.quadraticCurveTo(x, y + s * 0.23, x + s * 0.07, y + s * 0.19);
        }
        ctx.stroke();
      }
      /* glasses */
      if (p.glasses) {
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.max(1.8, s * 0.038);
        ctx.beginPath();
        ctx.arc(x - s * 0.11, eyeY, s * 0.095, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + s * 0.11, eyeY, s * 0.095, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - s * 0.015, eyeY - s * 0.02);
        ctx.lineTo(x + s * 0.015, eyeY - s * 0.02);
        ctx.moveTo(x - s * 0.205, eyeY - s * 0.02);
        ctx.lineTo(x - s * 0.26, eyeY - s * 0.05);
        ctx.moveTo(x + s * 0.205, eyeY - s * 0.02);
        ctx.lineTo(x + s * 0.26, eyeY - s * 0.05);
        ctx.stroke();
      }
    };

    const draw = (tms) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of people) drawPerson(p, tms / 1000);
    };
    build();
    if (still) {
      draw(0);
    } else {
      const loop = (tms) => { draw(tms); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const onResize = () => { build(); if (still) draw(0); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [still]);
  return <canvas ref={ref} className="rs-crowd-canvas" aria-hidden="true" />;
}

export default function CrowdIntro() {
  const [state, setState] = useState('open');
  const [still] = useState(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const enterRef = useRef(null);

  const dismiss = useCallback(() => {
    document.documentElement.classList.remove('intro-pending');
    setState('closing');
    setTimeout(() => setState('gone'), still ? 60 : 650);
  }, [still]);

  useEffect(() => {
    if (state === 'gone') {
      document.documentElement.classList.remove('intro-pending');
      return undefined;
    }
    if (state !== 'open') return undefined;
    document.documentElement.classList.remove('intro-pending');
    document.body.style.overflow = 'hidden';
    enterRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [state, dismiss]);

  if (state === 'gone') return null;

  return (
    <div
      className={`rs-crowd-intro ${state === 'closing' ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to RapidStack"
    >
      <div className="rs-crowd-content">
        <p className="rs-crowd-pill">Want a professional website?</p>
        <h2 className="rs-crowd-headline">
          <span className="rs-crowd-line1">You&rsquo;re at the</span>
          <span className="rs-crowd-line2">
            right place.
            <svg className="rs-crowd-underline" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 18 C 150 6, 330 4, 594 12" fill="none" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
        <ul className="rs-crowd-points">
          {CHIPS.map((chip, i) => (
            <li key={chip} style={{ animationDelay: `${650 + i * 130}ms` }}>{chip}</li>
          ))}
        </ul>
        <button
          type="button"
          ref={enterRef}
          className="rs-crowd-enter magnetic"
          onClick={dismiss}
          style={{ animationDelay: '1080ms' }}
        >
          Enter site <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="rs-crowd-stage" aria-hidden="true">
        <CrowdCanvas still={still} />
      </div>
    </div>
  );
}
