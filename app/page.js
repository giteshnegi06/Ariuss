import Site from "@/components/Site";
import Split from "@/components/Split";
import ProductCard from "@/components/ProductCard";
import { Arrow, NE } from "@/components/Icons";
import { PRODUCTS } from "@/lib/data";

export const metadata = {
  title: "Ariuss — Vanities, Mirror Cabinets & CP Fittings",
  description: "Ariuss bathroom vanities, LED mirror cabinets and CP fittings. Own an Ariuss franchise outlet.",
};

const RAIL = ["arc-101", "avn-124", "amh-2430", "arc-205", "avl-348", "aml-24r", "arc-320", "avt-236", "amh-s30", "arc-140"];

const PANELS = [
  { href: "/products?cat=cp", cls: "", img: "https://images.unsplash.com/photo-1603825491103-bd638b1873b0?auto=format&fit=crop&w=1400&q=72", label: "CP Fittings" },
  { href: "/products?cat=vanity", cls: "d1", img: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1400&q=72", label: "Vanities" },
  { href: "/products?cat=mirror", cls: "d2", img: "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?auto=format&fit=crop&w=1400&q=72", label: "Mirror Cabinets" },
];

export default function Home() {
  return (
    <Site page="home">
      {/* Hero: video slider */}
      <section className="hero">
        <div className="hero__s on"><video src="https://assets.mixkit.co/videos/22091/22091-720.mp4" poster="https://images.unsplash.com/photo-1595514535415-dae8580c416c?auto=format&fit=crop&w=2200&q=75" muted loop playsInline preload="auto" aria-label="Modern white basin with waterfall tap on a wooden vanity top"></video></div>
        <div className="hero__s"><video src="https://assets.mixkit.co/videos/15735/15735-720.mp4" poster="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=2200&q=75" muted loop playsInline preload="none" aria-label="Washing hands at a clean white wall-mounted basin"></video></div>
        <div className="hero__s"><video src="https://assets.mixkit.co/videos/51178/51178-720.mp4" poster="https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=2200&q=75" muted loop playsInline preload="none" aria-label="Bathroom mirror with tiled wall"></video></div>
        <div className="hero__c px">
          <Split as="h1" className="h1" lines={["Crafted", "to last."]} />
          <div className="hero__nav">
            <span className="hero__num">01</span><span className="hero__bar"><i></i></span><span>03</span>
            <button className="round" data-next="" aria-label="Next image" style={{ marginLeft: 8 }}><Arrow /></button>
          </div>
        </div>
        <div className="scrolldown" aria-hidden="true"></div>
      </section>

      {/* Categories: expanding panels */}
      <section className="panels" aria-label="Collections">
        {PANELS.map((p) => (
          <a key={p.href} href={p.href} className={`panel clip ${p.cls}`.trim()} data-cursor="Explore">
            <img src={p.img} alt="" loading="lazy" />
            <div className="panel__l"><span className="h3">{p.label}</span><span className="round"><NE /></span></div>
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
            {RAIL.map((id) => <ProductCard key={id} p={PRODUCTS.find((p) => p.id === id)} />)}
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
