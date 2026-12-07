"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIG } from "@/lib/data";
import { getDealers, onContent } from "@/lib/live";

/* The outlets the admin has switched on (Admin → Franchise → Our Dealers), updated live. */
const since = (d) => (d ? new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "");
const telOf = (p) => "tel:" + String(p).replace(/[^\d+]/g, "");
const mapOf = (d) => d.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([d.name, d.address, d.city, d.state, d.pincode].filter(Boolean).join(", "))}`;

const PhoneIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>;
const PinIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
const ArrowIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 12h16M14 6l6 6-6 6" /></svg>;

function Photo({ d }) {
  const im = d.photoImage;
  if (!d.photo) return <span className="ph0">ARIUSS</span>;
  const set = im?.srcset ? Object.entries(im.srcset).map(([w, u]) => `${u} ${w}w`).join(", ") : undefined;
  const small = im?.srcset ? Object.values(im.srcset)[0] : d.photo;
  return (
    <img className="ld" src={small} srcSet={set} sizes={set ? "(max-width:620px) 100vw, (max-width:1000px) 50vw, 33vw" : undefined}
      width={im?.width} height={im?.height} alt={`${d.name} outlet`} loading="lazy" decoding="async"
      onLoad={(e) => e.currentTarget.classList.remove("ld")} />
  );
}

function Msg({ title, text, href, label }) {
  return (
    <div className="dlr__msg fx">
      <h3 className="h3">{title}</h3><p>{text}</p>
      {href && <a className="btn" href={href}>{label} <ArrowIc /></a>}
    </div>
  );
}

export default function DealersList() {
  const [data, setData] = useState(null); // { enabled, dealers }
  const [failed, setFailed] = useState(false);
  const [state, setState] = useState("");
  const [q, setQ] = useState("");
  const grid = useRef(null);

  useEffect(() => {
    const load = (fresh) => getDealers(fresh).then((d) => { setData(d); setFailed(false); }, () => setFailed(true));
    load(false);
    return onContent(() => load(true)); // admin switched the page or an outlet on/off, or edited one
  }, []);

  const all = data?.enabled ? data.dealers || [] : [];
  const states = useMemo(() => [...new Set(all.map((x) => x.state).filter(Boolean))].sort(), [data]);
  const st = states.includes(state) ? state : "";
  const ql = q.trim().toLowerCase();
  const list = all.filter((d) => (!st || d.state === st) && (!ql || `${d.name} ${d.city} ${d.state} ${d.address || ""} ${d.pincode || ""}`.toLowerCase().includes(ql)));

  // lead line in the page header + hide the page from search engines while it's off
  useEffect(() => {
    const lead = document.getElementById("dlrLead");
    if (lead && data) {
      const n = all.length;
      lead.textContent = !data.enabled || !n ? "" : `${n} outlet${n === 1 ? "" : "s"}${states.length ? ` across ${states.length} state${states.length === 1 ? "" : "s"}` : ""}. Visit one to see and touch the range before you buy.`;
    }
    let m = document.querySelector('meta[name="robots"]');
    if (data && !data.enabled && !m) document.head.appendChild(Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" }));
    if (data?.enabled && m) m.remove();
  }, [data]);

  // reveal animation for newly drawn cards
  useEffect(() => { if (grid.current) window.ARIUSS_RT?.watch?.(grid.current); });

  let body;
  if (!data && !failed) body = [0, 1, 2].map((k) => <div key={k} className="dlr dlr__sk"><div className="dlr__im" /><i /><i /></div>);
  else if (!data) body = <Msg title="Couldn't load our outlets" text={`Please try again in a moment, or call us on ${CONFIG.phone}.`} href={telOf(CONFIG.phone)} label="Call us" />;
  else if (!data.enabled) body = <Msg title="This page isn't available right now" text="Please check back soon, or get in touch and we'll point you to the nearest outlet." href="/contact" label="Contact us" />;
  else if (!all.length) body = <Msg title="Our first outlets are opening soon" text="Want to be one of them? Apply for an Ariuss franchise and we'll help you set it up." href="/franchise#apply" label="Apply now" />;
  else if (!list.length) body = <Msg title="No outlets match" text="Try another city, or clear the search." />;
  else body = list.map((d, i) => (
    <article key={d.id} className={`dlr fx d${i % 3}`}>
      <div className="dlr__im" style={d.photoImage?.blur ? { backgroundImage: `url('${d.photoImage.blur}')` } : undefined}>
        <Photo d={d} />
        {d.opened_on && <span className="dlr__since">Since {since(d.opened_on)}</span>}
      </div>
      <div className="dlr__b">
        <span className="tag">{[d.city, d.state].filter(Boolean).join(", ")}</span>
        <h3 className="h3">{d.name}</h3>
        {(d.address || d.pincode) && <p className="dlr__addr" style={{ margin: 0 }}>{[d.address, d.pincode].filter(Boolean).join(" – ")}</p>}
        <div className="dlr__acts">
          {d.phone && <a href={telOf(d.phone)}><PhoneIc />{d.phone}</a>}
          <a href={mapOf(d)} target="_blank" rel="noopener"><PinIc />Directions</a>
        </div>
      </div>
    </article>
  ));
  const blockMsg = data && (!data.enabled || !all.length || !list.length) || (!data && failed);

  return (
    <>
      <div className="dlr__bar">
        <div className="tabs" role="tablist" aria-label="Filter by state">
          {states.length > 1 && ["", ...states].map((s) => (
            <button key={s || "all"} className={`tab${s === st ? " on" : ""}`} role="tab" onClick={() => setState(s)}>{s || "All states"}</button>
          ))}
        </div>
        <label className="dlr__q" hidden={all.length <= 6}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input type="search" placeholder="Search city or outlet" aria-label="Search dealers" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <div className="dlr__grid" ref={grid} aria-live="polite" style={blockMsg ? { display: "block" } : undefined}>{body}</div>
    </>
  );
}
