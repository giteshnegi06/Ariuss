import Site from "@/components/Site";
import Split from "@/components/Split";
import { Arrow } from "@/components/Icons";

export const metadata = {
  title: "About — Ariuss",
  description: "Ariuss — bath furniture made in Punjab.",
};

export default function About() {
  return (
    <Site page="about">
      <section className="ph">
        <img data-par=".5" src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=2200&q=72" alt="" />
        <div className="px"><Split as="h1" className="h1" lines={["Made in Punjab.", "Made for water."]} /></div>
      </section>

      <section className="sec px">
        <div className="duo">
          <figure className="clip"><img data-par=".4" src="https://images.unsplash.com/photo-1600488999585-e4364713b90a?auto=format&fit=crop&w=1100&q=72" alt="" loading="lazy" /></figure>
          <figure className="clip d2"><img data-par="-.4" src="https://images.unsplash.com/photo-1595514535415-dae8580c416c?auto=format&fit=crop&w=1100&q=72" alt="" loading="lazy" /></figure>
        </div>
      </section>

      <section className="sec--s px" style={{ paddingTop: 0 }}>
        <div className="nums">
          <div className="num fx"><b>3</b><span>Categories</span></div>
          <div className="num fx d1"><b>120+</b><span>Designs</span></div>
          <div className="num fx d2"><b>10 yr</b><span>Warranty</span></div>
        </div>
      </section>

      <section className="sec px">
        <div className="head"><Split className="h2" lines="Three materials" /></div>
        <div className="mats">
          <div className="mat clip"><img src="https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /><div><b>PVC</b><span>Fully waterproof</span></div></div>
          <div className="mat clip d1"><img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /><div><b>HDHMR</b><span>Dense &amp; strong</span></div></div>
          <div className="mat clip d2"><img src="https://images.unsplash.com/photo-1600488999585-e4364713b90a?auto=format&fit=crop&w=900&q=72" alt="" loading="lazy" /><div><b>Engineered Wood</b><span>Warm &amp; natural</span></div></div>
        </div>
      </section>

      <section className="band" style={{ height: "80svh" }}>
        <img data-par="1.2" src="https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=2200&q=72" alt="" loading="lazy" />
        <div className="px"><Split className="h2" lines="Bring Ariuss to your city." /><a href="/franchise" className="btn btn--white fx" style={{ marginTop: 30 }}>Franchise <Arrow /></a></div>
      </section>
    </Site>
  );
}
