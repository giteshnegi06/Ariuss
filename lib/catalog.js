/* Server side: load the live catalogue from the API for this request.
   Falls back to the built-in data in lib/data.js if the API is down or not configured,
   so the site always renders. */
import { cache } from "react";
import { applyCatalog, snapshot, LIVE } from "./catalog-core";

const API = (process.env.NEXT_PUBLIC_API_URL
  || (process.env.VERCEL ? "" : "http://localhost:4000")).replace(/\/$/, ""); // not set: the local API on your computer

export const getCatalog = cache(async () => {
  if (API) {
    try {
      const r = await fetch(`${API}/api/public/catalog`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
      if (r.ok) {
        const d = await r.json();
        if (applyCatalog(d)) return d;
      } else console.error(`[catalog] API answered ${r.status}; using the built-in catalogue.`);
    } catch (e) {
      console.error(`[catalog] API unreachable (${e.message}); using the built-in catalogue.`);
    }
  }
  // API down: keep serving the last catalogue this server loaded (or the built-in one, as null)
  return LIVE.version ? snapshot() : null;
});
