// Distance and price for a quote. This was the Quote Agent's two tools; it runs as plain code now,
// so a new quote never waits on (or fails because of) an AI model.

// Driving distance in km between two Canadian addresses (Geoapify). Throws if either address can't be found.
export async function drivingKm(from: string, to: string): Promise<number> {
  const apiKey = process.env.GEOAPIFY_API_KEY;
  if (!apiKey) throw new Error('GEOAPIFY_API_KEY is not set');

  const call = async (path: string, params: Record<string, string>) => {
    const query = new URLSearchParams({ ...params, format: 'json', apiKey });
    const res = await fetch(`https://api.geoapify.com/v1/${path}?${query}`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`Geoapify error: ${res.status}`);
    return (await res.json()) as any;
  };

  const locate = async (address: string) => {
    const data = await call('geocode/search', { text: address, limit: '1', filter: 'countrycode:ca' });
    const place = data.results?.[0];
    if (!place || (place.rank?.confidence ?? 0) < 0.5) throw new Error(`Could not find a reliable match for: ${address}`);
    return `${place.lat},${place.lon}`;
  };

  const [start, end] = await Promise.all([locate(from), locate(to)]);
  const route = await call('routing', { waypoints: `${start}|${end}`, mode: 'drive' });
  const meters = route.results?.[0]?.distance;
  if (typeof meters !== 'number') throw new Error('No driving route found');
  return meters / 1000;
}

// The website sends the picked loads plus extra lines like "Details: ...", "Notes: ..." and "Rush, under 4 hours".
// Only the loads count as packages.
export const packagesIn = (content: string[]) =>
  content.filter((c) => !/^(details|notes):|^rush\b|^not said yet$/i.test(c.trim())).length;

// Same formula as the Quote Agent's quote-price tool: base + per package + per km.
export function priceFor(km: number, content: string[]): string {
  const base = 5;
  const onePkg = 20;
  const oneKm = 3.5;
  const price = base + onePkg * Math.max(1, packagesIn(content)) + km * oneKm;
  return price.toFixed(2);
}
