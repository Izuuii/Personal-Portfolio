// Reads the public contribution calendar of one GitHub profile. No token needed.
const USERNAME = 'Izuuii';

export async function getContributions(yearParam) {
  const thisYear = new Date().getUTCFullYear();
  const year = Number(yearParam) || thisYear;
  if (!Number.isInteger(year) || year < 2008 || year > thisYear) throw Object.assign(new Error('Unknown year'), { status: 400 });

  const res = await fetch(`https://github.com/users/${USERNAME}/contributions?from=${year}-01-01&to=${year}-12-31`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Object.assign(new Error(`GitHub answered ${res.status}`), { status: 502 });
  const html = await res.text();

  // Counts live in tooltips ("6 contributions on January 11th."), tied to each day by its id.
  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)</g)) {
    counts.set(id, parseInt(text.replace(/,/g, ''), 10) || 0);   // "No contributions" becomes 0
  }
  const days = [...html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)].map(([cell]) => ({
    date: cell.match(/data-date="([\d-]+)"/)[1],
    level: Number(cell.match(/data-level="(\d)"/)?.[1] ?? 0),
    count: counts.get(cell.match(/\bid="([^"]+)"/)?.[1]) ?? 0,
  })).filter((d) => d.date.startsWith(String(year))).sort((a, b) => a.date.localeCompare(b.date));

  // If GitHub changes its page, fail instead of showing an empty or wrong chart.
  if (days.length < 365 || counts.size < 365) throw Object.assign(new Error('Could not read the calendar'), { status: 502 });
  return { username: USERNAME, year, total: days.reduce((sum, d) => sum + d.count, 0), days };
}
