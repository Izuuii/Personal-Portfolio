import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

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
  const result = results[year];

  useEffect(() => {
    if (result) return undefined;
    const request = new AbortController();
    fetch(`/api/contributions?year=${year}`, { signal: request.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then((data) => setResults((all) => ({ ...all, [year]: data })))
      .catch((error) => { if (error.name !== 'AbortError') setResults((all) => ({ ...all, [year]: { failed: true } })); });
    return () => request.abort();
  }, [year, result]);

  const profile = `https://github.com/${username}`;
  let label = 'Loading activity from GitHub';
  if (result?.failed) label = 'GitHub activity is unavailable right now';
  else if (result) label = `${result.total.toLocaleString('en-US')} contributions in ${year}`;

  return (
    <section id="github" className="py-10">
      {/* Top Section Header with Username Link */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-[11px] font-mono text-base-content/70 uppercase tracking-widest flex items-center gap-2">
            <span><span className="text-accent">04</span> — github</span>
            <span className="h-0.5 w-6 bg-accent inline-block" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content font-sans mt-1">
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

      {/* Dot matrix: bigger dots are busier days, orange marks the busiest */}
      <div className={`overflow-x-auto ${result?.failed ? '' : 'py-4 min-h-[166px]'}`}>
        {result?.days && (
          <div className="inline-flex gap-1 items-start min-w-max p-1" role="img" aria-label={label}>
            {toWeeks(result.days).map((week, w) => (
              <div key={w} className="flex flex-col gap-1">
                {week.map((day, d) => (day ? (
                  <div
                    key={day.date}
                    className={`w-3.5 h-3.5 flex items-center justify-center tooltip ${d < 2 ? 'tooltip-bottom' : 'tooltip-top'} font-mono text-[10px]`}
                    data-tip={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                  >
                    <span className={`rounded-full ${DOTS[day.level]}`} />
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
