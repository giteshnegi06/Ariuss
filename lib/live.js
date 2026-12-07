/* Live data from the Ariuss API (ariuss-backend), shared by every client component.

   - getDealers(): the "Our Dealers" page data ({ enabled, dealers }). One request per page load.
   - onContent(fn): run fn whenever the admin changes something visitors can see. Uses the API's live
     channel (/api/public/live) and also re-checks when the visitor comes back to the tab, so nothing
     is missed if the live connection drops (e.g. on hosts that cut long connections). */
import { CONFIG } from "./data";

export const API = () => (CONFIG.apiBase || "").replace(/\/$/, "");

let dealersReq = null;
export function getDealers(fresh = false) {
  if (!API()) return Promise.reject(new Error("No API"));
  if (fresh || !dealersReq) {
    dealersReq = fetch(`${API()}/api/public/dealers`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))));
    dealersReq.catch(() => { dealersReq = null; });
  }
  return dealersReq;
}

const subs = new Set();
let es = null, timer, wait = 0, seen = false, wired = false;
const notify = () => { clearTimeout(timer); timer = setTimeout(() => subs.forEach((fn) => { try { fn(); } catch (e) { console.error("[Ariuss live]", e); } }), 150); };

function connect() {
  if (es || document.hidden || typeof EventSource === "undefined") return;
  es = new EventSource(`${API()}/api/public/live`);
  es.addEventListener("hello", () => { wait = 0; if (seen) notify(); seen = true; }); // reconnected: catch up
  es.addEventListener("content", notify);
  es.onerror = () => {
    if (es.readyState !== EventSource.CLOSED) return; // the browser retries by itself
    es = null;
    wait = Math.min((wait || 2000) * 2, 60000);
    setTimeout(connect, wait);
  };
}

export function onContent(fn) {
  subs.add(fn);
  if (API() && !wired) {
    wired = true;
    connect();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { es?.close(); es = null; }
      else { notify(); connect(); } // back on the tab: refresh once, then listen again
    });
  }
  return () => subs.delete(fn);
}
