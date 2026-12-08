// One list of websites allowed to call this API, used by HTTP and by Socket.IO.
// Add more (the .ca domain, a Vercel preview) with CORS_ORIGINS="https://a.com,https://b.com" — no trailing slash needed.
const DEFAULT_ORIGINS = [
  'https://swift-van-ventures.lovable.app',
  'https://carrier-site-alpha.vercel.app',
  'http://localhost:3000',
  'http://localhost:4400',
  'http://localhost:5173',
];

const clean = (o: string) => o.trim().replace(/\/+$/, '');

export function allowedOrigins(): Set<string> {
  const extra = (process.env.CORS_ORIGINS ?? '').split(',').map(clean).filter(Boolean);
  return new Set([...DEFAULT_ORIGINS, ...extra]);
}

// Works for both the `cors` package (Express) and Socket.IO.
export function corsOrigin(origin: string | undefined, cb: (err: Error | null, allow?: boolean) => void) {
  // No Origin header: server-to-server calls, curl, health checks. Browsers always send one.
  if (!origin) return cb(null, true);
  cb(null, allowedOrigins().has(clean(origin)));
}

// Every gateway shares one Socket.IO server, so they must all pass the same options.
export const WS_OPTIONS = { cors: { origin: corsOrigin } };
