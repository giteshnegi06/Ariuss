"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, IMG, U } from "@/lib/data";
import { searchProducts } from "@/lib/runtime";
import { pic } from "@/lib/catalog-core";

const setParam = (key, val) => {
  const u = new URL(location.href);
  val ? u.searchParams.set(key, val) : u.searchParams.delete(key);
  history.replaceState(history.state, "", u);
};

export default function Catalog({ version }) {
  const [ready, setReady] = useState(false);
  const [cat, setCat] = useState("all");
  const [sub, setSub] = useState("All");
  const [q, setQ] = useState("");
  const [titleIn, setTitleIn] = useState(false);
  const gridRef = useRef(null);

  // Read ?cat= and ?q= once on load
  useEffect(() => {
    const qs = new URLSearchParams(location.search);
    setCat(CATEGORIES[qs.get("cat")] ? qs.get("cat") : "all");
    setQ((qs.get("q") || "").trim());
    setReady(true);
  }, []);

  // the open category was deleted in the admin: fall back to all products
  useEffect(() => { if (ready && cat !== "all" && !CATEGORIES[cat]) { setCat("all"); setSub("All"); setParam("cat", ""); } }, [version, ready]);
  const C = CATEGORIES[cat];
  const title = q ? `“${q}”` : C ? C.short : "All products";

  // Title: replay the word reveal whenever it changes
  useEffect(() => {
    if (!ready) return;
    setTitleIn(false);
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setTitleIn(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [title, ready]);

  let list = q ? searchProducts(q) : PRODUCTS;
  if (cat !== "all") list = list.filter((p) => p.cat === cat);
  let opts = null;
  if (C && !q) {
    opts = ["All", ...new Set(list.map((p) => p[C.filterKey]).filter(Boolean))];
    if (sub !== "All") list = list.filter((p) => p[C.filterKey] === sub);
  }
  const renderKey = `${cat}|${sub}|${q}`;

  // New cards reveal on scroll, like the rest of the site
  useEffect(() => {
    if (ready && gridRef.current) window.ARIUSS_RT?.watch(gridRef.current);
  }, [renderKey, ready, version]);

  const pickCat = (k) => { setCat(k); setSub("All"); setParam("cat", k === "all" ? "" : k); };
  const clearQ = () => { setQ(""); setParam("q", ""); };

  return (
    <>
      {/* Tab title follows the active category / search, like the static site */}
      <title>{ready ? `${title} — Ariuss` : "Products — Ariuss"}</title>
      <section className="ph ph--s">
        <img id="pbg" data-par=".5" src={ready ? (C ? pic(C.hero, C.heroImage, 2000) : U(IMG.heroDark, 2000)) : undefined} alt="" />
        <div className="px">
          <h1 className={`h1${ready ? " split" : ""}${titleIn ? " in" : ""}`} id="ptitle" data-split="" key={title}>
            {ready && title.split(" ").map((w, k) => (
              <Fragment key={k}>{k > 0 && " "}<span className="w"><span style={{ transitionDelay: `${k * 0.07}s` }}>{w}</span></span></Fragment>
            ))}
          </h1>
        </div>
      </section>
      <section className="sec--s px">
        <div className="tabs" id="tabs">
          {ready && [["all", "All"], ...Object.values(CATEGORIES).map((c) => [c.key, c.short])].map(([k, n]) => (
            <button key={k} className={`tab ${k === cat ? "on" : ""}`} data-cat={k} onClick={() => pickCat(k)}>{n}</button>
          ))}
        </div>
        <div className="subtabs" id="subs">
          {ready && (opts
            ? opts.map((o) => <button key={o} className={o === sub ? "on" : ""} data-sub={o} onClick={() => setSub(o)}>{o}</button>)
            : q ? <><span>{list.length} result{list.length === 1 ? "" : "s"}</span><button data-clearq="" onClick={clearQ}>Clear search ×</button></> : null)}
        </div>
        <div className="grid" id="grid" ref={gridRef}>
          {ready && (list.length
            ? list.map((p, k) => <ProductCard key={`${renderKey}-${p.id}`} p={p} className={k % 6 === 0 && list.length > 3 ? "big" : ""} />)
            : <div style={{ gridColumn: "1/-1", padding: "40px 0" }}><p className="h3">Nothing found.</p><button className="btn" style={{ marginTop: 20 }} data-sopen={q}>Search again</button></div>)}
        </div>
      </section>
    </>
  );
}
