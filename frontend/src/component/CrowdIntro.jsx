import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock3, Globe, Sparkles } from 'lucide-react';

/* Crowd intro dialog: animated crowd silhouettes along the bottom,
   word-rise headline, selling points, Enter button.
   Shows once per session (sessionStorage 'intro-done'), skipped entirely
   under prefers-reduced-motion, Esc / Enter dismiss. A pre-paint cover
   (html.intro-pending, set in index.html) prevents a flash of the page. */

const HEADLINE = ['Want', 'a', 'professional', 'website?'];
const SUB = ["You're", 'at', 'the', 'right', 'place.'];

function CrowdCanvas() {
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rows = [
        { y: 0.58, size: 0.62, color: 'rgba(64,48,130,0.55)', gap: 46 },
        { y: 0.74, size: 0.85, color: 'rgba(44,32,96,0.8)', gap: 56 },
        { y: 0.94, size: 1.15, color: '#17102e', gap: 68 },
      ];
      people = [];
      rows.forEach((row, ri) => {
        const count = Math.ceil(w / row.gap) + 2;
        for (let i = 0; i < count; i += 1) {
          people.push({
            x: i * row.gap + (ri % 2) * row.gap * 0.5 + (Math.random() - 0.5) * 14,
            baseY: h * row.y + Math.random() * 8,
            size: row.size * (0.88 + Math.random() * 0.28),
            color: row.color,
            phase: Math.random() * 6.28,
            speed: 1.4 + Math.random() * 1.6,
            arm: Math.random() < 0.4 ? (Math.random() < 0.5 ? -1 : 1) : 0,
            hat: Math.random() < 0.22,
          });
        }
      });
    };
    const drawPerson = (p, t) => {
      const bob = Math.abs(Math.sin(t * p.speed + p.phase)) * 7 * p.size;
      const s = 46 * p.size;
      const x = p.x;
      const y = p.baseY - bob;
      ctx.fillStyle = p.color;
      // body (shoulders trapezoid)
      ctx.beginPath();
      ctx.moveTo(x - s * 0.42, h + 4);
      ctx.quadraticCurveTo(x - s * 0.4, y + s * 0.32, x - s * 0.2, y + s * 0.24);
      ctx.lineTo(x + s * 0.2, y + s * 0.24);
      ctx.quadraticCurveTo(x + s * 0.4, y + s * 0.32, x + s * 0.42, h + 4);
      ctx.closePath();
      ctx.fill();
      // raised arm
      if (p.arm) {
        const wave = Math.sin(t * p.speed * 1.7 + p.phase) * 0.35;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = s * 0.13;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + p.arm * s * 0.3, y + s * 0.36);
        ctx.quadraticCurveTo(
          x + p.arm * s * 0.58, y + s * 0.05,
          x + p.arm * s * (0.52 + wave * 0.2), y - s * 0.42,
        );
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + p.arm * s * (0.52 + wave * 0.2), y - s * 0.46, s * 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
      // head
      ctx.beginPath();
      ctx.arc(x, y, s * 0.24, 0, Math.PI * 2);
      ctx.fill();
      if (p.hat) {
        ctx.beginPath();
        ctx.ellipse(x, y - s * 0.16, s * 0.34, s * 0.08, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y - s * 0.18, s * 0.2, Math.PI, 0);
        ctx.fill();
      }
    };
    const draw = (tms) => {
      const t = tms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const p of people) drawPerson(p, t);
    };
    build();
    const loop = (tms) => { draw(tms); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const onResize = () => build();
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} className="rs-crowd-canvas" aria-hidden="true" />;
}

export default function CrowdIntro() {
  const [state, setState] = useState(() => {
    try {
      if (sessionStorage.getItem('intro-done') === '1') return 'gone';
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'gone';
    } catch { /* storage unavailable */ }
    return 'open';
  });
  const enterRef = useRef(null);

  const dismiss = useCallback(() => {
    try { sessionStorage.setItem('intro-done', '1'); } catch { /* ignore */ }
    document.documentElement.classList.remove('intro-pending');
    setState('closing');
    setTimeout(() => setState('gone'), 650);
  }, []);

  useEffect(() => {
    if (state === 'gone') {
      document.documentElement.classList.remove('intro-pending');
      return undefined;
    }
    if (state !== 'open') return undefined;
    // Dialog itself is the cover now; reveal #root underneath it.
    document.documentElement.classList.remove('intro-pending');
    document.body.style.overflow = 'hidden';
    enterRef.current?.focus();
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

  let wordIndex = 0;
  const rise = (word, cls = '') => {
    const delay = 120 + wordIndex * 110;
    wordIndex += 1;
    return (
      <span className={`rs-rise-word ${cls}`} key={`${word}-${wordIndex}`} style={{ animationDelay: `${delay}ms` }}>
        {word}{' '}
      </span>
    );
  };

  return (
    <div
      className={`rs-crowd-intro ${state === 'closing' ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to RapidStack"
    >
      <div className="rs-crowd-glow" aria-hidden="true" />
      <div className="rs-crowd-content">
        <p className="rs-crowd-eyebrow">RapidStack · Web development team</p>
        <h2 className="rs-crowd-headline">
          {HEADLINE.map((word) => rise(word, word === 'website?' ? 'rs-rise-accent' : ''))}
          <span className="rs-crowd-line2">{SUB.map((word) => rise(word))}</span>
        </h2>
        <ul className="rs-crowd-points">
          <li style={{ animationDelay: '780ms' }}>
            <Globe size={17} aria-hidden="true" /> Business websites from ₹9,000
          </li>
          <li style={{ animationDelay: '900ms' }}>
            <Clock3 size={17} aria-hidden="true" /> Quote within 6 hours
          </li>
          <li style={{ animationDelay: '1020ms' }}>
            <Sparkles size={17} aria-hidden="true" /> Available 24/7, on call &amp; WhatsApp
          </li>
        </ul>
        <button
          type="button"
          ref={enterRef}
          className="rs-crowd-enter magnetic"
          onClick={dismiss}
          style={{ animationDelay: '1150ms' }}
        >
          Enter site <ArrowRight size={18} aria-hidden="true" />
        </button>
        <p className="rs-crowd-hint">Press Enter or Esc to skip</p>
      </div>
      <div className="rs-crowd-stage" aria-hidden="true">
        <CrowdCanvas />
      </div>
    </div>
  );
}
