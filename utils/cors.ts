// Auth on the API is bearer-based, never cookie-based, so a wildcard origin
// cannot leak a session. Responses are added by `withAuth` and preflights are
// answered in `middleware.ts` (Next.js short-circuits OPTIONS before routing).
export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Max-Age": "86400",
};

export function readBearerToken(header: string | null) {
  const match = header?.match(/^Bearer\s+(\S+)$/i);
  return match ? match[1] : null;
}
