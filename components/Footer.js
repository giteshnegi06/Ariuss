import { CONFIG, CATEGORIES, IMG, U } from "@/lib/data";
import { tel, wa } from "@/lib/site";
import Select from "./Select";
import { IG, FB, YT, ChatFill, WA, Up, Close, Arrow, Check } from "./Icons";

export default function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="px">
          <div className="ft__top">
            <div className="ft__links">
              <ul>{Object.values(CATEGORIES).map((c) => <li key={c.key}><a href={`/products?cat=${c.key}`}>{c.short}</a></li>)}</ul>
              <ul><li><a href="/franchise">Franchise</a></li><li data-dealers="" hidden><a href="/dealers">Our Dealers</a></li><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li></ul>
              <ul><li><a href={tel()}>{CONFIG.phone}</a></li><li><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li><li>Bathinda, Punjab</li></ul>
            </div>
            <div className="ft__soc">
              <a href={CONFIG.instagram || "#"} hidden={!CONFIG.instagram || CONFIG.instagram === "#"} target="_blank" rel="noopener" aria-label="Instagram"><IG /></a>
              <a href={CONFIG.facebook || "#"} hidden={!CONFIG.facebook || CONFIG.facebook === "#"} target="_blank" rel="noopener" aria-label="Facebook"><FB /></a>
              <a href={CONFIG.youtube || "#"} hidden={!CONFIG.youtube || CONFIG.youtube === "#"} target="_blank" rel="noopener" aria-label="YouTube"><YT /></a>
            </div>
          </div>
          <div className="ft__big" data-in="">
            {"ARIUSS".split("").map((l, i) => <span key={i} style={{ transitionDelay: `${i * 0.06}s` }}>{l}</span>)}
          </div>
          <div className="ft__bt"><span>© {new Date().getFullYear()} Ariuss</span><span>Privacy · Terms</span></div>
        </div>
      </footer>

      <div className="fab" id="fab">
        <button className="fab__b fab__msg" data-enquire="" aria-label="Send an enquiry"><span className="fab__tip">Enquire</span><ChatFill /></button>
        <a className="fab__b fab__wa" href={wa("Hi Ariuss, I'd like to know more.")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span className="fab__tip">WhatsApp</span><WA /></a>
        <button className="fab__b fab__top" id="toTop" aria-label="Back to top"><span className="fab__tip">Top</span><Up /></button>
      </div>
      <div className="cur" id="cur">View</div>
      <div className="ov" id="ov"></div>
      <aside className="drawer" id="drawer" role="dialog" aria-modal="true" data-lenis-prevent=""></aside>

      <div className="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="eqTitle">
        <div className="modal__bg" data-close=""></div>
        <div className="modal__box eqbox" data-lenis-prevent="">
          <button className="eq__x" data-close="" aria-label="Close"><Close /></button>
          <div className="modal__im"><img src={U(IMG.mirrorSlat, 900)} alt="" /></div>
          <div className="eq" data-wrap="" style={{ "--eq-bg": `url('${U(IMG.whiteTub, 1400)}')` }}>
            <h3 id="eqTitle">Need help choosing?</h3>
            <p className="eq__sub">Share your details and our team will call you back.</p>
            <form className="form eqf" data-name="enquiry" noValidate>
              <div className="f"><input name="name" placeholder="Full Name*" required autoComplete="name" /></div>
              <div className="f tel">
                <Select name="code" id="eqCode" aria-label="Country code"><option>+91</option><option>+971</option><option>+1</option><option>+44</option><option>+61</option></Select>
                <input name="mobile" id="eqMobile" type="tel" inputMode="numeric" placeholder="Mobile No*" required pattern="[6-9][0-9]{9}" maxLength={10} autoComplete="tel-national" />
              </div>
              <div className="f"><input name="email" type="email" placeholder="Email Id*" required autoComplete="email" /></div>
              <div className="f"><input name="pincode" inputMode="numeric" placeholder="Pincode*" required pattern="[1-9][0-9]{5}" maxLength={6} autoComplete="postal-code" /></div>
              <div className="f"><Select name="city" id="eqCity" required aria-label="City"></Select></div>
              <div className="f"><Select name="state" id="eqState" required aria-label="State"></Select></div>
              <div className="f f--full"><textarea name="message" id="eqMsg" placeholder="Message / Project Query*" required></textarea></div>
              <label className="eq__check f--full"><input type="checkbox" name="consent" required /><span>I agree to the Privacy Policy &amp; consent to receive communication from Ariuss via SMS, email and WhatsApp.</span></label>
              <div className="f--full"><button className="eq__submit" type="submit">Submit Now <Arrow /></button></div>
            </form>
            <div className="ok"><Check /><p className="h3" style={{ marginTop: 16 }}>Thank you</p><p style={{ color: "var(--grey)" }}>Our team will call you within one working day.</p></div>
          </div>
        </div>
      </div>
    </>
  );
}
