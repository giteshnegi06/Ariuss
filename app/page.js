import Site from "@/components/Site";
import Split from "@/components/Split";
import ProductCard from "@/components/ProductCard";
import { Arrow, NE } from "@/components/Icons";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { getCatalog } from "@/lib/catalog";
import { LIVE, pic } from "@/lib/catalog-core";

export const metadata = {
  title: "Ariuss — Vanities, Mirror Cabinets & CP Fittings",
  description: "Ariuss bathroom vanities, LED mirror cabinets and CP fittings. Own an Ariuss franchise outlet.",
};

const RAIL = ["arc-101", "avn-124", "amh-2430", "arc-205", "avl-348", "aml-24r", "arc-320", "avt-236", "amh-s30", "arc-140"];

/* Bestsellers: these picks first, topped up with other products so the rail never breaks
   when one is deleted in the admin. */
function railProducts() {
  const pick = RAIL.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  for (const p of PRODUCTS) { if (pick.length >= 10) break; if (!pick.includes(p)) pick.push(p); }
  return pick;
}

export default async function Home() {
  await getCatalog(); // the admin's latest hero, categories and products
  const slides = LIVE.HERO;
  const [first, ...rest] = String(LIVE.heroTitle || "").trim().split(/\s+/);
  return (
    <Site page="home">
      {/* Hero: video slider */}
      <section className="hero">
        {slides.map((s, k) => (
          <div key={s.video || s.poster} className={`hero__s${k === 0 ? " on" : ""}`}>
            {s.video
              ? <video src={s.video} poster={s.poster || undefined} muted loop playsInline preload={k === 0 ? "auto" : "none"} aria-label={s.alt || ""}></video>
              : <img src={s.poster} alt={s.alt || ""} />}
          </div>
        ))}
        <div className="hero__c px">
          <Split as="h1" className="h1" lines={rest.length ? [first, rest.join(" ")] : [first]} />
          <div className="hero__nav">
            <span className="hero__num">01</span><span className="hero__bar"><i></i></span><span>{String(slides.length).padStart(2, "0")}</span>
            <button className="round" data-next="" aria-label="Next image" style={{ marginLeft: 8 }}><Arrow /></button>
          </div>
        </div>
        <div className="scrolldown" aria-hidden="true"></div>
      </section>

      {/* Categories: expanding panels */}
      <section className="panels" aria-label="Collections">
        {Object.values(CATEGORIES).map((c, k) => (
          <a key={c.key} href={`/products?cat=${c.key}`} className={`panel clip${k % 3 ? ` d${k % 3}` : ""}`} data-cursor="Explore">
            <img src={pic(c.tile, c.tileImage, 1400)} alt="" loading="lazy" />
            <div className="panel__l"><span className="h3">{c.short}</span><span className="round"><NE /></span></div>
          </a>
        ))}
      </section>

      {/* Products: pinned horizontal scroll */}
      <section className="hs">
        <div className="hs__pin">
          <div className="hs__head px">
            <Split className="h2" lines="Bestsellers" />
            <a href="/products" className="btn btn--line">All products <Arrow /></a>
          </div>
          <div className="hs__track" id="rail">
            {railProducts().map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
          <div className="hs__prog" style={{ marginLeft: "var(--pad)", marginRight: "var(--pad)" }}><i></i></div>
        </div>
      </section>

      {/* Parallax band */}
      <section className="band">
        <img data-par="1.2" src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=2200&q=72" alt="" loading="lazy" />
        <div className="px"><Split className="h1" lines="Made for water." /></div>
      </section>

      {/* Visual facts */}
      <section className="sec--s px">
        <div className="icons">
          <div className="icon fx"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="M24 6s12 13 12 22a12 12 0 01-24 0c0-9 12-22 12-22z" /><path d="M18 29a6 6 0 006 6" /></svg><b>100% waterproof</b></div>
          <div className="icon fx d1"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><rect x="8" y="10" width="32" height="28" rx="1" /><path d="M8 24h32M22 17h4M22 31h4" /></svg><b>Soft-close</b></div>
          <div className="icon fx d2"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="M14 40V20a10 10 0 0120 0" /><path d="M34 20v4h6" /><circle cx="14" cy="40" r="2" /></svg><b>Solid brass</b></div>
          <div className="icon fx d3"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><rect x="12" y="6" width="24" height="36" rx="12" /><path d="M24 2v2M24 44v2M6 24h2M40 24h2M10 10l2 2M36 36l2 2M38 10l-2 2M12 36l-2 2" /></svg><b>Anti-fog LED</b></div>
        </div>
      </section>

      {/* Lookbook */}
      <section className="sec--s px" style={{ paddingTop: 0 }}>
        <div className="head"><Split className="h2" lines="Inspiration" /></div>
        <div className="look">
          <figure className="a clip"><img data-par=".25" src="https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=1400&q=72" alt="" loading="lazy" style={{ height: "115%" }} /></figure>
          <figure className="b clip d1"><img src="https://images.unsplash.com/photo-1600488999585-e4364713b90a?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /></figure>
          <figure className="c clip"><img src="https://images.unsplash.com/photo-1576698483491-8c43f0862543?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /></figure>
          <figure className="d clip d1"><img src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /></figure>
          <figure className="e clip d2"><img src="https://images.unsplash.com/photo-1625578324458-a106197ff141?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /></figure>
        </div>
      </section>

      {/* Franchise */}
      <section className="fr dark on-dark" style={{ marginTop: "clamp(56px,7vw,100px)" }}>
        <div className="fr__im"><img data-par=".6" src="https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=1600&q=72" alt="" loading="lazy" style={{ height: "120%", top: "-10%" }} /></div>
        <div className="fr__tx">
          <div>
            <span className="tag fx">Franchise</span>
            <Split className="h2" lines={["Own an Ariuss outlet.", "We build it."]} style={{ marginTop: 20 }} />
          </div>
          <div className="chips3">
            <div className="fx"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l2-5h14l2 5M3 9v11h18V9M3 9h18M9 20v-6h6v6" /></svg>Ready outlet</div>
            <div className="fx d1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7h13v10H3zM16 10h3l2 3v4h-5" /><circle cx="7" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></svg>Stock supply</div>
            <div className="fx d2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></svg>Staff training</div>
            <div className="fx d3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 11l18-7-7 18-2-8-9-3z" /></svg>Launch &amp; leads</div>
          </div>
          <div className="fx"><a href="/franchise" className="btn btn--white">Become a partner <Arrow /></a></div>
        </div>
      </section>
    </Site>
  );
}
