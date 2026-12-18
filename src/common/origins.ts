// Which websites may call this API from a browser (HTTP and Socket.IO).
// Set CORS_ORIGINS to a comma-separated list to change it without a code change,
// e.g. CORS_ORIGINS=https://carrier-site-alpha.vercel.app,https://swiftroute.ca
const DEFAULT_ORIGINS = [
  'https://swift-van-ventures.lovable.app',
  'https://carrier-site-alpha.vercel.app',
];

export function allowedOrigins(): string[] {
  const env = process.env.CORS_ORIGINS;
  if (!env) return DEFAULT_ORIGINS;
  return env
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);
}

// Requests with no Origin header (curl, server-to-server, Swagger on the same host) are allowed.
export function corsOrigin(
  origin: string | undefined,
  cb: (err: Error | null, allow?: boolean) => void,
): void {
  cb(null, !origin || allowedOrigins().includes(origin));
}
