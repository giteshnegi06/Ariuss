"use client";
import { useEffect } from "react";
import { getDealers, onContent } from "@/lib/live";

/* Shows the "Our Dealers" menu links only while the admin has the page switched on
   (Admin → Franchise → Our Dealers). Remembers the last answer so the menu doesn't flicker. */
export default function DealersFlag() {
  useEffect(() => {
    const show = (v) => document.querySelectorAll("[data-dealers]").forEach((el) => { el.hidden = !v; });
    try { const s = sessionStorage.getItem("ariuss-dealers"); if (s) show(s === "1"); } catch (e) {}
    const check = (fresh) => getDealers(fresh).then((d) => {
      show(d.enabled);
      try { sessionStorage.setItem("ariuss-dealers", d.enabled ? "1" : "0"); } catch (e) {}
    }, () => {});
    check(false);
    return onContent(() => check(true));
  }, []);
  return null;
}
