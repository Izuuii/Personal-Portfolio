import { getContributions } from './_github.js';

// GET /api/contributions?year=2026, cached for six hours
export default async function handler(req, res) {
  const year = new URL(req.url, 'http://localhost').searchParams.get('year');
  res.setHeader('Content-Type', 'application/json');
  try {
    const data = await getContributions(year);
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.statusCode = 200;
    res.end(JSON.stringify(data));
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    res.statusCode = error.status ?? 502;
    res.end(JSON.stringify({ error: error.message }));
  }
}
