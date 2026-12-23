import { useEffect, useRef } from 'react';

/**
 * Interactive 2D-canvas "fireflies" background for the hero.
 * Glowing particles in the brand palette drift on parallax layers and
 * are gently attracted toward / swirled around the pointer. Pauses when
 * the hero is off-screen or the tab is hidden, and does not animate at
 * all for prefers-reduced-motion (a single static frame is drawn).
 */
const COLORS = ['#8b7bff', '#ff8fb0', '#ffd166', '#7ee2a8', '#b7a8ff'];

export default function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parent = canvas.parentElement;
    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;
    let running = false;
    let inView = true;
    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.max(36, Math.round((width * height) / 16000)));
      particles = Array.from({ length: count }, () => {
        const depth = 0.35 + Math.random() * 0.65; // parallax layer
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25 * depth,
          vy: (Math.random() - 0.5) * 0.25 * depth,
          r: (0.8 + Math.random() * 2.1) * depth,
          depth,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          phase: Math.random() * Math.PI * 2,
          wing: 0.6 + Math.random() * 1.4,
        };
      });
      if (reduced) draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      for (const p of particles) {
        // Gentle wander + butterfly-like flutter.
        p.x += p.vx + Math.sin(t * p.wing + p.phase) * 0.18 * p.depth;
        p.y += p.vy + Math.cos(t * p.wing * 0.9 + p.phase) * 0.14 * p.depth;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          const radius = 190;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 0.035 * p.depth;
            // Attract slightly, with a tangential swirl so they orbit
            // the cursor instead of clumping on it.
            p.vx += (dx / dist) * force + (-dy / dist) * force * 1.6;
            p.vy += (dy / dist) * force + (dx / dist) * force * 1.6;
          }
        }

        // Damping keeps speeds sane; wrap around the edges.
        p.vx *= 0.985;
        p.vy *= 0.985;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 2 + p.phase * 3);
        ctx.save();
        ctx.globalAlpha = 0.35 + 0.55 * twinkle * p.depth;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 14 * p.depth;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function loop(time) {
      if (!running) return;
      draw(time);
      raf = requestAnimationFrame(loop);
    }

    function updateRunning() {
      const shouldRun = !reduced && inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }

    function onPointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }
    function onPointerLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }
    function onVisibility() {
      updateRunning();
    }

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        updateRunning();
      },
      { threshold: 0.02 },
    );
    io.observe(parent);

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    resize();
    updateRunning();

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="rs-hero-canvas" aria-hidden="true" />;
}
