const ALLOWED_ORIGIN_PATTERNS: RegExp[] = [
  /^https:\/\/localhost$/i,
  /^capacitor:\/\/localhost$/i,
  /^http:\/\/localhost(:\d+)?$/i,
  /^https:\/\/127\.0\.0\.1(:\d+)?$/i,
  /^https:\/\/rankpulse-[a-z0-9-]+\.vercel\.app$/i,
  /^https:\/\/[a-z0-9-]+\.rankpulse\.in$/i,
  /^https:\/\/rankpulse\.in$/i,
];

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 25;
const MAX_BODY_BYTES = 64 * 1024;

const ipHitLog = new Map<string, { count: number; resetAt: number }>();

function isTrustedOrigin(origin?: string): boolean {
  if (!origin) return true; // Native / server-to-server requests without Origin header
  return ALLOWED_ORIGIN_PATTERNS.some((re) => re.test(origin.trim()));
}

function getClientIp(req: any): string {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return String(req.socket?.remoteAddress || req.ip || 'unknown');
}

/**
 * Applies strict CORS origin allowlisting, security headers, payload size guard,
 * and per-IP sliding-window rate limiting for RankPulse API routes.
 * Returns true if the request is handled/terminated (OPTIONS or rejected), false to proceed.
 */
export function applyApiSecurity(req: any, res: any): boolean {
  const origin = typeof req.headers?.origin === 'string' ? req.headers.origin : undefined;

  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cache-Control', 'no-store');

  if (origin && isTrustedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else if (!origin) {
    res.setHeader('Access-Control-Allow-Origin', 'https://localhost');
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    if (origin && !isTrustedOrigin(origin)) {
      res.status(403).json({ error: 'Origin not allowed' });
      return true;
    }
    res.status(204).end();
    return true;
  }

  if (origin && !isTrustedOrigin(origin)) {
    res.status(403).json({ error: 'Origin not allowed' });
    return true;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return true;
  }

  const contentLen = Number(req.headers?.['content-length'] || 0);
  if (contentLen > MAX_BODY_BYTES) {
    res.status(413).json({ error: 'Request payload too large' });
    return true;
  }

  const rawSize =
    typeof req.body === 'string'
      ? req.body.length
      : req.body
        ? JSON.stringify(req.body).length
        : 0;
  if (rawSize > MAX_BODY_BYTES) {
    res.status(413).json({ error: 'Request payload too large' });
    return true;
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const entry = ipHitLog.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHitLog.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    entry.count += 1;
    if (entry.count > MAX_REQUESTS_PER_WINDOW) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and retry.' });
      return true;
    }
  }

  // Periodically trim stale rate-limit entries
  if (ipHitLog.size > 500) {
    for (const [k, v] of ipHitLog.entries()) {
      if (now > v.resetAt) ipHitLog.delete(k);
    }
  }

  return false;
}
