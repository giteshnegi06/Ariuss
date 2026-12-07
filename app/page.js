import Site from "@/components/Site";
import Split from "@/components/Split";
import ProductCard from "@/components/ProductCard";
import Features from "@/components/Features";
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
        <img data-par="1.2" src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=72&w=2200" srcSet="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=72&w=900 900w, https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=72&w=2200 2200w" sizes="100vw" alt="" loading="lazy" />
        <div className="px"><Split className="h1" lines="Made for water." /></div>
      </section>

      {/* Why Ariuss */}
      <Features />

      {/* Lookbook */}
      {LIVE.INSPIRATION.length > 0 && <section className="sec--s px">
        <div className="head"><Split className="h2" lines="Inspiration" /></div>
        <div className="look">
          {LIVE.INSPIRATION.map((im, k) => {
            // repeating 5-photo pattern: one wide + one square, then three tall
            const slot = "abcde"[k % 5];
            return (
              <figure key={im.id ?? im.img} className={`${slot} clip${k % 5 === 1 || k % 5 === 3 ? " d1" : k % 5 === 4 ? " d2" : ""}`}>
                {k === 0
                  ? <img data-par=".25" src={pic(im.img, im.image, 1400)} alt={im.alt || ""} loading="lazy" style={{ height: "115%" }} />
                  : <img src={pic(im.img, im.image, slot === "a" ? 1400 : 900)} alt={im.alt || ""} loading="lazy" />}
              </figure>
            );
          })}
        </div>
      </section>}

      {/* Franchise */}
      <section className="fr fr--home dark on-dark">
        <div className="fr__im"><img data-par=".6" src="https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&q=72&w=1600" srcSet="https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&q=72&w=800 800w, https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&q=72&w=1600 1600w" sizes="(max-width: 1000px) 100vw, 55vw" alt="" loading="lazy" style={{ height: "120%", top: "-10%" }} /></div>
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
