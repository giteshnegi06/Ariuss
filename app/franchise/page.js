import Site from "@/components/Site";
import Split from "@/components/Split";
import { Arrow, Check } from "@/components/Icons";
import Select from "@/components/Select";
import { wa } from "@/lib/site";

export const metadata = {
  title: "Franchise — Ariuss",
  description: "Own an Ariuss franchise outlet. We build it for you.",
};

const ic = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor" };

export default function Franchise() {
  return (
    <Site page="franchise">
      <section className="ph">
        <img data-par=".5" src="https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=2200&q=72" alt="" />
        <div className="px">
          <Split as="h1" className="h1" lines={["Your outlet.", "Built by us."]} />
          <a href="#apply" className="btn btn--white fx">Apply now <Arrow /></a>
        </div>
      </section>

      {/* What you get: 4 visuals */}
      <section className="sec px">
        <div className="head"><Split className="h2" lines="What you get" /></div>
        <div className="gets">
          <div className="get clip"><img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=72" alt="" loading="lazy" /><div><svg {...ic}><path d="M3 9l2-5h14l2 5M3 9v11h18V9M3 9h18M9 20v-6h6v6" /></svg><b>Fully built outlet</b></div></div>
          <div className="get clip d1"><img src="https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=72" alt="" loading="lazy" /><div><svg {...ic}><path d="M3 7h13v10H3zM16 10h3l2 3v4h-5" /><circle cx="7" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></svg><b>Display &amp; stock</b></div></div>
          <div className="get clip d2"><img src="https://images.unsplash.com/photo-1576698483491-8c43f0862543?auto=format&fit=crop&w=800&q=72" alt="" loading="lazy" /><div><svg {...ic}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></svg><b>Staff training</b></div></div>
          <div className="get clip d3"><img src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=800&q=72" alt="" loading="lazy" /><div><svg {...ic}><path d="M3 11l18-7-7 18-2-8-9-3z" /></svg><b>Launch &amp; leads</b></div></div>
        </div>
      </section>

      {/* Outlet plan: draws itself */}
      <section className="sec dark on-dark px" id="outlet">
        <div className="head"><Split className="h2" lines="The outlet" /><span className="tag">Tap the dots</span></div>
        <div className="plan" data-in="">
          <svg viewBox="0 0 600 440" fill="none" aria-label="Indicative outlet layout">
            <path className="dr" pathLength="1" d="M40 40H560V360H360M240 360H40V40" stroke="#fff" strokeWidth="3" />
            <path className="dr" pathLength="1" d="M240 360H360" stroke="#b08d5b" strokeWidth="2" strokeDasharray="6 5" />
            <path className="dr" pathLength="1" d="M268 360a32 32 0 0132-32v32" stroke="rgba(255,255,255,.5)" />
            <g className="fi">
              <rect x="215" y="384" width="170" height="30" fill="#b08d5b" />
              <text x="300" y="404" textAnchor="middle" fill="#0c0c0c" fontFamily="Jost, sans-serif" fontSize="13" letterSpacing="7">ARIUSS</text>
            </g>
            <rect className="dr" pathLength="1" x="52" y="70" width="34" height="260" stroke="rgba(255,255,255,.45)" />
            <g className="fi" fill="#b08d5b"><circle cx="69" cy="95" r="4" /><circle cx="69" cy="130" r="4" /><circle cx="69" cy="165" r="4" /><circle cx="69" cy="200" r="4" /><circle cx="69" cy="235" r="4" /><circle cx="69" cy="270" r="4" /><circle cx="69" cy="305" r="4" /></g>
            <g stroke="rgba(255,255,255,.45)"><rect className="dr" pathLength="1" x="120" y="52" width="74" height="40" /><rect className="dr" pathLength="1" x="206" y="52" width="74" height="40" /><rect className="dr" pathLength="1" x="292" y="52" width="74" height="40" /><rect className="dr" pathLength="1" x="378" y="52" width="74" height="40" /></g>
            <g className="fi" stroke="#b08d5b" strokeWidth="1.4"><ellipse cx="157" cy="72" rx="16" ry="9" /><ellipse cx="243" cy="72" rx="16" ry="9" /><ellipse cx="329" cy="72" rx="16" ry="9" /><ellipse cx="415" cy="72" rx="16" ry="9" /></g>
            <g className="fi"><circle cx="530" cy="150" r="36" fill="#b08d5b" opacity=".18" /><circle cx="530" cy="230" r="36" fill="#b08d5b" opacity=".18" /></g>
            <rect className="dr" pathLength="1" x="518" y="125" width="30" height="50" stroke="#fff" />
            <rect className="dr" pathLength="1" x="518" y="205" width="30" height="50" stroke="#fff" />
            <circle className="dr" pathLength="1" cx="330" cy="215" r="36" stroke="rgba(255,255,255,.55)" />
            <g className="fi" fill="rgba(255,255,255,.2)"><rect x="274" y="205" width="18" height="20" rx="3" /><rect x="368" y="205" width="18" height="20" rx="3" /><rect x="320" y="158" width="20" height="18" rx="3" /><rect x="320" y="254" width="20" height="18" rx="3" /></g>
            <rect className="dr" pathLength="1" x="150" y="170" width="70" height="110" stroke="rgba(255,255,255,.45)" />
            <path className="dr" pathLength="1" d="M440 300h80v46" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
            <rect className="dr" pathLength="1" x="470" y="52" width="78" height="48" stroke="rgba(255,255,255,.3)" />
          </svg>
          <button className="hot" style={{ left: "17.7%", top: "45.5%" }}>1<span>CP display wall</span></button>
          <button className="hot" style={{ left: "47.7%", top: "25.5%" }}>2<span>Vanity gallery</span></button>
          <button className="hot" style={{ left: "88.3%", top: "43.2%" }}>3<span>LED mirror bay</span></button>
          <button className="hot" style={{ left: "55%", top: "48.9%" }}>4<span>Consultation lounge</span></button>
          <button className="hot" style={{ left: "30.8%", top: "51%" }}>5<span>Material samples</span></button>
          <button className="hot" style={{ left: "80%", top: "73.6%" }}>6<span>Billing &amp; signage</span></button>
        </div>

        <div className="steps" data-in="" style={{ marginTop: "clamp(70px,9vw,130px)" }}>
          <div className="steps__line"><i></i></div>
          <div className="st"><i><svg {...ic}><path d="M5 4h10l4 4v12H5z" /><path d="M9 12h6M9 16h4" /></svg></i><b>Apply</b></div>
          <div className="st"><i><svg {...ic}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg></i><b>Call</b></div>
          <div className="st"><i><svg {...ic}><circle cx="12" cy="10" r="3" /><path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" /></svg></i><b>Site visit</b></div>
          <div className="st"><i><svg {...ic}><path d="M4 17l4-4 3 3 5-5 4 4" /><path d="M3 21h18" /></svg></i><b>Agreement</b></div>
          <div className="st hl"><i><svg {...ic}><path d="M3 9l2-5h14l2 5M3 9v11h18V9M3 9h18M9 20v-6h6v6" /></svg></i><b>We build</b></div>
          <div className="st"><i><svg {...ic}><path d="M12 2l3 6 6.5 1-4.7 4.6 1.1 6.4L12 17l-5.9 3 1.1-6.4L2.5 9 9 8z" /></svg></i><b>Launch</b></div>
        </div>
      </section>

      {/* Apply */}
      <section className="sec px" id="apply">
        <div className="apply">
          <div className="apply__im clip"><img data-par=".3" src="https://images.unsplash.com/photo-1600488999585-e4364713b90a?auto=format&fit=crop&w=1100&q=72" alt="" loading="lazy" style={{ height: "110%" }} /></div>
          <div data-wrap="">
            <Split className="h2" lines="Let’s talk." />
            <form className="form fx" data-name="franchise" noValidate style={{ marginTop: 34 }}>
              <div className="f"><input name="name" placeholder="Name" required autoComplete="name" /></div>
              <div className="f"><input name="phone" type="tel" placeholder="Mobile" required pattern="[0-9 +\-]{10,15}" autoComplete="tel" /></div>
              <div className="f"><input name="city" placeholder="City" required /></div>
              <div className="f"><Select name="space" required defaultValue="" aria-label="Shop size">
                <option value="">Shop size</option><option>Under 400 sq ft</option><option>400 – 700 sq ft</option><option>700 – 1,200 sq ft</option><option>1,200+ sq ft</option><option>Not yet</option>
              </Select></div>
              <div className="f--full" style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn" type="submit">Apply <Arrow /></button>
                <a className="btn btn--line" href={wa("Hi Ariuss, I'm interested in an Ariuss franchise outlet.")} target="_blank" rel="noopener">WhatsApp</a>
              </div>
            </form>
            <div className="ok"><Check /><p className="h3" style={{ marginTop: 16 }}>Received</p><p style={{ color: "var(--grey)" }}>Our team will call you within 48 hours.</p></div>
          </div>
        </div>
      </section>
    </Site>
  );
}
