import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Eye, ShieldCheck } from './Icons';

// Base symmetric fan poses: [x, y, rotate, zIndex]
const DESKTOP_POSES = [
  [-235, 22, -10, 1],
  [-118, 6, -5, 2],
  [0, -8, 0, 5],
  [118, 6, 5, 2],
  [235, 22, 10, 1],
];

const MOBILE_POSES = [
  [-104, 14, -9, 1],
  [-52, 4, -4, 2],
  [0, -6, 0, 5],
  [52, 4, 4, 2],
  [104, 14, 9, 1],
];

/**
 * Landscape fanned certificate deck with center-first z-index, smooth parting
 * physics on hover, scroll-triggered fan-out entrance, and a live caption bar.
 */
export default function CertFanDeck({ certs = [], onSelect }) {
  const containerRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [activeIdx, setActiveIdx] = useState(Math.floor(certs.length / 2));
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (inView) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  const poses = isMobile ? MOBILE_POSES : DESKTOP_POSES;
  const cardW = isMobile ? 176 : 268;
  const cardH = isMobile ? 126 : 190;
  const stageH = isMobile ? 195 : 275;

  const focusedIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activeCert = certs[focusedIdx] || certs[0];

  const getCardStyle = (idx) => {
    const [bx, by, brot, bz] = poses[idx] || [0, 0, 0, 1];
    const isFocused = hoveredIdx === idx || (hoveredIdx === null && activeIdx === idx && idx !== 2);

    // Before scroll-in, cards rest gathered in the center then fan outward
    if (!inView) {
      return {
        width: `${cardW}px`,
        height: `${cardH}px`,
        transform: 'translate3d(0px, 28px, 0px) rotate(0deg) scale(0.86)',
        opacity: 0,
        zIndex: bz,
      };
    }

    let x = bx;
    let y = by;
    let rot = brot;
    let scale = 1;
    let zIndex = bz;

    if (hoveredIdx !== null) {
      if (idx === hoveredIdx) {
        y = by - (isMobile ? 14 : 22);
        rot = 0;
        scale = isMobile ? 1.08 : 1.12;
        zIndex = 20;
      } else {
        const diff = idx - hoveredIdx;
        const dir = Math.sign(diff);
        const shift = isMobile
          ? (Math.abs(diff) === 1 ? 26 : 18)
          : (Math.abs(diff) === 1 ? 54 : 36);
        x = bx + dir * shift;
        y = by + 4;
        rot = brot + dir * 2.5;
        scale = 0.96;
        zIndex = 5 - Math.abs(diff);
      }
    } else if (isFocused) {
      y = by - (isMobile ? 10 : 16);
      rot = 0;
      scale = 1.07;
      zIndex = 15;
    }

    return {
      width: `${cardW}px`,
      height: `${cardH}px`,
      transform: `translate3d(${x}px, ${y}px, 0px) rotate(${rot}deg) scale(${scale})`,
      opacity: 1,
      zIndex,
      transitionDelay: hoveredIdx !== null ? '0ms' : `${Math.abs(idx - 2) * 55}ms`,
    };
  };

  if (!activeCert) return null;

  return (
    <div ref={containerRef} className="space-y-4">
      {/* Fanned Landscape Card Deck */}
      <div
        className="relative flex items-center justify-center mx-auto w-full select-none"
        style={{ height: `${stageH}px` }}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {certs.map((cert, idx) => {
          const isHighlighted = idx === focusedIdx;
          return (
            <button
              key={cert.id}
              type="button"
              onMouseEnter={() => {
                setHoveredIdx(idx);
                setActiveIdx(idx);
              }}
              onFocus={() => {
                setHoveredIdx(idx);
                setActiveIdx(idx);
              }}
              onBlur={() => setHoveredIdx(null)}
              onClick={() => {
                setActiveIdx(idx);
                onSelect?.(cert);
              }}
              style={getCardStyle(idx)}
              aria-label={`Inspect ${cert.title}`}
              className={`cert-fan-card absolute rounded-xl overflow-hidden bg-white p-1.5 cursor-pointer border-2 border-dotted transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isHighlighted
                  ? 'border-accent shadow-[0_22px_45px_-14px_rgba(0,0,0,0.38)]'
                  : 'border-base-300 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.25)]'
              }`}
            >
              <img
                src={cert.image}
                alt={cert.title}
                draggable="false"
                className="w-full h-full object-contain rounded-lg"
              />
            </button>
          );
        })}
      </div>

      {/* Live Caption Bar + Quick Dot Selector */}
      <div className="max-w-2xl mx-auto rounded-xl border border-dotted border-base-300/90 bg-base-200/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-base-content/60">
              {activeCert.issuer}
            </span>
            <span className="text-base-content/30" aria-hidden="true">·</span>
            <span className="font-mono text-[10px] text-base-content/60">
              {activeCert.date}
            </span>
            {activeCert.verifyUrl && (
              <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-accent font-medium">
                <ShieldCheck size={11} />
                Verified
              </span>
            )}
          </div>
          <p className="font-sans text-sm font-semibold text-base-content truncate">
            {activeCert.title}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          {/* Interactive 5-card selector dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Select featured certificate">
            {certs.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={idx === focusedIdx}
                aria-label={cert.title}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setActiveIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === focusedIdx
                    ? 'w-5 bg-accent'
                    : 'w-1.5 bg-base-content/25 hover:bg-base-content/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {activeCert.verifyUrl && (
              <a
                href={activeCert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-xs font-mono text-[11px] gap-1 rounded-lg border-dotted border-base-300/90 hover:border-accent hover:bg-transparent hover:text-accent"
              >
                Verify
                <ExternalLink size={10} />
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect?.(activeCert)}
              className="btn btn-ghost btn-xs font-mono text-[11px] gap-1 rounded-lg bg-base-100/80 border border-dotted border-base-300/80 hover:border-accent hover:bg-base-100"
            >
              <Eye size={11} />
              Inspect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
