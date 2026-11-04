"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { CONVEX_CLIENT_URL, USE_CONVEX_PROXY } from "@/lib/convex-endpoints";
 
if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
  throw new Error("Missing NEXT_PUBLIC_CONVEX_URL environment variable");
}

// Resolved in lib/convex-endpoints.js:
//   default              -> https://proxy.bereg-go.ru (nginx tunnel + image cache)
//   NEXT_PUBLIC_USE_CONVEX_PROXY=false -> NEXT_PUBLIC_CONVEX_URL (.convex.cloud, direct)
export const convex = new ConvexReactClient(CONVEX_CLIENT_URL);

console.log(
  `CONVEX RUNNING - ${USE_CONVEX_PROXY ? "VIA PROXY" : "DIRECT"}:`,
  CONVEX_CLIENT_URL
);

export function ConvexClientProvider({ children }) {
  return (
     <ConvexProvider client={convex}>
        {children}
     </ConvexProvider> 
     );
};
