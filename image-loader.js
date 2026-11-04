import { USE_CONVEX_PROXY, CONVEX_PROXY_URL } from "./lib/convex-endpoints.js";

/**
 * Custom next/image loader (wired up in next.config.mjs).
 *
 * A custom loader REPLACES Next's image optimizer entirely: the string we return
 * here is placed straight into <img src> / srcset, so the browser always fetches
 * it directly. `images.remotePatterns` therefore does not apply on this path.
 *
 *   proxy ON  (default) -> https://proxy.bereg-go.ru/... (nginx tunnel + cache)
 *   proxy OFF           -> Convex storage / Unsplash CDN directly
 */

export default function customImageLoader({ src, width, quality }) {
  console.log(
    `[image-loader] ${USE_CONVEX_PROXY ? "proxy" : "direct"} <-`,
    src
  );

  // 1. CONVEX MATCHING & REWRITE
  if (src && src.includes('/api/storage/')) {
    // No proxy: `src` is already a working Convex storage URL
    if (!USE_CONVEX_PROXY) return src;

    const storageId = src.split('/api/storage/').pop().split('?')[0];
    return `${CONVEX_PROXY_URL}/event-images/${storageId}`;
  }
  
  // 2. UNSPLASH MATCHING & REWRITE
  if (src && src.includes('unsplash.com')) {
    const unsplashPath = src.split('unsplash.com').pop().split('?')[0];
    
    const w = width || 1200;
    const q = quality || 75;
    
    // No proxy: go straight to Unsplash's own CDN
    if (!USE_CONVEX_PROXY) {
      return `https://images.unsplash.com${unsplashPath}?w=${w}&q=${q}`;
    }

    return `${CONVEX_PROXY_URL}/unsplash${unsplashPath}?w=${w}&q=${q}`;
  }
  
  return src;
}
