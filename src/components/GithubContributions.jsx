import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from './Icons';
import { DotTrail } from './SectionChrome';

const THIS_YEAR = new Date().getFullYear();
const YEARS = [THIS_YEAR, THIS_YEAR - 1];

const DOTS = [
  'bg-base-content/20 w-1 h-1',
  'bg-base-content/45 w-1.5 h-1.5',
  'bg-base-content/70 w-2 h-2',
  'bg-base-content w-2.5 h-2.5',
  'bg-accent w-3.5 h-3.5',
];

const formatDate = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Columns run Sunday to Saturday, like the calendar on GitHub.
function toWeeks(days) {
  const cells = [...Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null), ...days];
  return Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

export default function GithubContributions({ username = 'Izuuii' }) {
  const [year, setYear] = useState(THIS_YEAR);
  const [results, setResults] = useState({});
  const [inView, setInView] = useState(false);

  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const dotRefs = useRef({});
  const litKeysRef = useRef([]);

  const result = results[year];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (result) return undefined;
    const request = new AbortController();
    fetch(`/api/contributions?year=${year}`, { signal: request.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then((data) => setResults((all) => ({ ...all, [year]: data })))
      .catch((error) => { if (error.name !== 'AbortError') setResults((all) => ({ ...all, [year]: { failed: true } })); });
    return () => request.abort();
  }, [year, result]);

  // Once the diagonal entrance wave finishes, release CSS animations so pegboard hover scaling responds instantly
  useEffect(() => {
    if (!inView || !result?.days) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = still ? 0 : 1300;
    const timer = setTimeout(() => {
      gridRef.current?.classList.add('is-settled');
    }, delay);
    return () => {
      clearTimeout(timer);
      litKeysRef.current = [];
      dotRefs.current = {};
    };
  }, [year, inView, result?.days]);

  const clearHoverRipple = () => {
    litKeysRef.current.forEach((key) => {
      const dot = dotRefs.current[key];
      if (dot) dot.style.transform = '';
    });
    litKeysRef.current = [];
  };

  const handleGridMouseOver = (e) => {
    if (!gridRef.current?.classList.contains('is-settled')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cell = e.target.closest('[data-w]');
    if (!cell) return;

    const hw = Number(cell.dataset.w);
    const hd = Number(cell.dataset.d);

    clearHoverRipple();
    const nextLit = [];

    for (let dw = -2; dw <= 2; dw += 1) {
      for (let dd = -2; dd <= 2; dd += 1) {
        const dist = Math.hypot(dw, dd);
        if (dist > 2.15) continue;
        const key = `${hw + dw}-${hd + dd}`;
        const dot = dotRefs.current[key];
        if (!dot) continue;
        const scale = dist === 0 ? 1.55 : dist <= 1.1 ? 1.28 : 1.12;
        dot.style.transform = `scale(${scale})`;
        nextLit.push(key);
      }
    }

    litKeysRef.current = nextLit;
  };

  const profile = `https://github.com/${username}`;
  let label = 'Loading activity from GitHub';
  if (result?.failed) label = 'GitHub activity is unavailable right now';
  else if (result) label = `${result.total.toLocaleString('en-US')} contributions in ${year}`;

  return (
    <section ref={sectionRef} id="github" className="py-10">
      {/* Top Section Header with Username Link */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2.5">
            <span><span className="text-accent">04</span> — github</span>
            <DotTrail />
          </div>
          <h2 className="font-dot text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content mt-1 leading-tight">
            GitHub Activity
          </h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Year Switcher Pills */}
          <div className="flex items-center gap-1 font-mono text-xs">
            {YEARS.map((y) => (
              <button
                key={y}
                onClick={() => setYear(y)}
                aria-pressed={year === y}
                className={`px-2 py-0.5 rounded-md font-mono text-[11px] transition-all cursor-pointer ${
                  year === y ? 'bg-base-content text-base-100 font-bold' : 'text-base-content/70 hover:text-base-content'
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          <a
            href={profile}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-base-content/70 hover:text-accent flex items-center gap-1 uppercase tracking-wider group transition-colors"
          >
            <span>@{username}</span>
            <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Dot matrix: diagonal wave entrance + tactile pegboard hover ripple */}
      <div className={`overflow-x-auto ${result?.failed ? '' : 'py-4 min-h-[166px]'}`}>
        {result?.days && (
          <div
            key={year}
            ref={gridRef}
            onMouseOver={handleGridMouseOver}
            onMouseLeave={clearHoverRipple}
            className={`gh-grid inline-flex gap-1 items-start min-w-max p-1 ${inView ? 'is-inview' : ''}`}
            role="img"
            aria-label={label}
          >
            {toWeeks(result.days).map((week, w) => (
              <div key={w} className="flex flex-col gap-1">
                {week.map((day, d) => (day ? (
                  <div
                    key={day.date}
                    data-w={w}
                    data-d={d}
                    className={`w-3.5 h-3.5 flex items-center justify-center tooltip ${d < 2 ? 'tooltip-bottom' : 'tooltip-top'} font-mono text-[10px]`}
                    data-tip={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                  >
                    <span
                      ref={(el) => {
                        if (el) dotRefs.current[`${w}-${d}`] = el;
                      }}
                      style={{ '--dot-delay': `${Math.round((w + d * 1.4) * 11)}ms` }}
                      className={`gh-dot rounded-full ${DOTS[day.level]} ${day.level === 4 ? 'is-peak' : ''}`}
                    />
                  </div>
                ) : <div key={d} className="w-3.5 h-3.5" />))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={`${result?.failed ? '' : 'mt-6'} font-mono text-xs text-base-content/70 tracking-widest uppercase`} aria-live="polite">
        {label}
      </div>
    </section>
  );
}
