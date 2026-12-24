import { useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';

/* Holo membership-style card: gold chip, RS monogram, orbit rings with
   glowing satellites, pointer-tracked foil/glare + tilt, tap to flip to
   the stack/services back. Floats gently. */
export default function HoloCard() {
  const [flipped, setFlipped] = useState(false);
  const wrapRef = useRef(null);

  const onMove = (event) => {
    const el = wrapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
    el.style.setProperty('--tilt-x', `${(0.5 - py) * 13}deg`);
    el.style.setProperty('--tilt-y', `${(px - 0.5) * 16}deg`);
    el.style.setProperty('--foil', `${px * 220 - 60}%`);
  };
  const onLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div className="rs-holo-zone">
      <div className="rs-holo-orbits" aria-hidden="true">
        <span className="rs-holo-orbit rs-holo-orbit-1"><i /></span>
        <span className="rs-holo-orbit rs-holo-orbit-2"><i /></span>
        <span className="rs-holo-orbit rs-holo-orbit-3"><i /></span>
      </div>
      <div
        ref={wrapRef}
        className="rs-holo-tilt"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <button
          type="button"
          className={`rs-holo-card ${flipped ? 'is-flipped' : ''}`}
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          aria-label={flipped ? 'RapidStack card, back side. Tap to flip to front.' : 'RapidStack card. Tap to flip and see our stack.'}
        >
          <span className="rs-holo-face rs-holo-front">
            <span className="rs-holo-foil" aria-hidden="true" />
            <span className="rs-holo-glare" aria-hidden="true" />
            <span className="rs-holo-top">
              <span className="rs-holo-chip" aria-hidden="true"><i /><i /></span>
              <span className="rs-holo-country">INDIA</span>
            </span>
            <span className="rs-holo-mono" aria-hidden="true">RS</span>
            <span className="rs-holo-plate">
              <strong>RapidStack</strong>
              <small>Websites · Web Apps · E-commerce · AI</small>
            </span>
          </span>
          <span className="rs-holo-face rs-holo-back">
            <span className="rs-holo-foil" aria-hidden="true" />
            <span className="rs-holo-glare" aria-hidden="true" />
            <span className="rs-holo-back-title">Our stack</span>
            <span className="rs-holo-stack">
              {['React & Next.js', 'Node.js & Express', 'Supabase & MongoDB', 'Razorpay payments', 'Docker & CI/CD', 'AI integration'].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
            <span className="rs-holo-back-foot">
              <strong>From ₹9,000</strong>
              <small>Quote within 6 hours · 24/7</small>
            </span>
          </span>
        </button>
      </div>
      <p className="rs-holo-hint">
        <RotateCw size={13} aria-hidden="true" /> Tap the card
      </p>
    </div>
  );
}
