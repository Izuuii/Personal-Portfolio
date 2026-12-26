import { useEffect, useRef } from 'react';
import { ArrowLeft } from './Icons';

const TRAIL_DOTS = [
  { size: 4, opacity: 1 },
  { size: 4, opacity: 0.78 },
  { size: 3.25, opacity: 0.54 },
  { size: 2.75, opacity: 0.34 },
  { size: 2.25, opacity: 0.18 },
];

/** Five-dot fading burnt-orange LED trail beside numbered section kickers */
export function DotTrail() {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {TRAIL_DOTS.map((d, i) => (
        <span
          key={i}
          className="rounded-full bg-accent inline-block"
          style={{ width: `${d.size}px`, height: `${d.size}px`, opacity: d.opacity }}
        />
      ))}
    </span>
  );
}

/** Unified retro terminal breadcrumb bar for dedicated subpages */
export function PageBreadcrumb({ route, meta, onBack }) {
  return (
    <div className="mb-7 pb-3 border-b border-dotted border-base-300/80 flex items-center justify-between gap-3 font-mono text-xs">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors cursor-pointer group"
      >
        <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform text-accent" />
        <span className="text-base-content/55 group-hover:text-base-content/80">home</span>
        <span className="text-base-content/35" aria-hidden="true">/</span>
        <span className="text-base-content font-semibold">{route}</span>
      </button>

      {meta && (
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-base-content/60">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          {meta}
        </span>
      )}
    </div>
  );
}

/** Razor-thin burnt-orange scroll progress hairline along the top of the main viewport */
export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;

    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
      bar.style.opacity = max > 40 && pct > 0.005 ? '1' : '0';
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-fill" />
    </div>
  );
}
