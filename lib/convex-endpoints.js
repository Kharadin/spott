/**
 * ============================================================================
 *  CONVEX ENDPOINTS - single source of truth
 * ============================================================================
 *
 *  Normal (default) path:
 *
 *    browser ──► https://proxy.bereg-go.ru ──► brave-dinosaur-650.convex.cloud
 *                      (nginx on the VPS, see nginx.config2.md)
 *                      - location /            -> websocket / mutations tunnel
 *                      - location /event-images/ -> 30 day disk cache of files
 *
 *  "proxy.bereg-go.ru" is NOT a different domain, it is a subdomain of
 *  bereg-go.ru: the apex bereg-go.ru is served by Vercel, the "proxy"
 *  A-record points at the VPS that runs nginx.
 *
 *  TO RUN WITHOUT THE PROXY (e.g. local testing) put this in .env.local:
 *
 *      NEXT_PUBLIC_USE_CONVEX_PROXY=false
 *
 *  and restart `npm run dev` (NEXT_PUBLIC_* values are inlined at build time).
 *  Unset / anything else = proxy ON, so production is unaffected.
 * ============================================================================
 */

// Real Convex deployment (kept in .env.local as NEXT_PUBLIC_CONVEX_URL)
export const CONVEX_DEPLOYMENT_URL =
  process.env.NEXT_PUBLIC_CONVEX_URL || "https://brave-dinosaur-650.convex.cloud";

// nginx reverse proxy host (nginx.config2.md -> `server_name proxy.bereg-go.ru;`)
export const CONVEX_PROXY_URL = "https://proxy.bereg-go.ru";

// Cloudflare Worker proxy (no VPS)
export const CONVEX_WORKER_URL =
  process.env.NEXT_PUBLIC_CONVEX_WORKER_URL ||
  "https://convex-proxy.kharadin1234.workers.dev";

// Master switch:
//   "false"           -> direct Convex Cloud (no proxy)
//   "worker"          -> Cloudflare Worker proxy
//   anything else     -> old nginx proxy (default)
export const USE_CONVEX_WORKER =
  String(process.env.NEXT_PUBLIC_USE_CONVEX_WORKER ?? "").toLowerCase() === "worker";

export const USE_CONVEX_PROXY =
  !USE_CONVEX_WORKER &&
  String(process.env.NEXT_PUBLIC_USE_CONVEX_PROXY ?? "true").toLowerCase() !== "false";

// What the browser-side Convex client should connect to
export const CONVEX_CLIENT_URL = USE_CONVEX_WORKER
  ? CONVEX_WORKER_URL
  : USE_CONVEX_PROXY
    ? CONVEX_PROXY_URL
    : CONVEX_DEPLOYMENT_URL;
