import Site from "@/components/Site";
import Split from "@/components/Split";
import { Arrow, Check } from "@/components/Icons";
import { CONFIG } from "@/lib/data";
import Select from "@/components/Select";
import { tel, wa } from "@/lib/site";
import { getCatalog } from "@/lib/catalog";

export const metadata = {
  title: "Contact — Ariuss",
  description: "Contact Ariuss.",
};

export default async function Contact() {
  await getCatalog();
  return (
    <Site page="contact">
      <section className="ph ph--s">
        <img data-par=".5" src="https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=2200&q=72" alt="" />
        <div className="px"><Split as="h1" className="h1" lines="Say hello." /></div>
      </section>

      <section className="sec--s px">
        <div className="tiles">
          <a className="tile fx" href={tel()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg><div><small>Call</small><b>{CONFIG.phone}</b></div></a>
          <a className="tile fx d1" href={wa("Hi Ariuss!")} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 20l1.4-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z" /></svg><div><small>WhatsApp</small><b>Chat now</b></div></a>
          <a className="tile fx d2" href={`mailto:${CONFIG.email}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></svg><div><small>Email</small><b>{CONFIG.email}</b></div></a>
        </div>
      </section>

      <section className="sec--s px" style={{ paddingTop: 0 }}>
        <div className="apply">
          <div className="map clip"><iframe title="Ariuss location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Bathinda,Punjab&z=12&output=embed"></iframe></div>
          <div data-wrap="">
            <Split className="h2" lines="Write to us" />
            <form className="form fx" data-name="contact" noValidate style={{ marginTop: 34 }}>
              <div className="f"><input name="name" placeholder="Name" required autoComplete="name" /></div>
              <div className="f"><input name="phone" type="tel" placeholder="Mobile" required pattern="[0-9 +\-]{10,15}" autoComplete="tel" /></div>
              <div className="f f--full"><Select name="topic" aria-label="Topic"><option>Product enquiry</option><option>Price / quote</option><option>Find a dealer</option><option>Service</option><option>Franchise</option></Select></div>
              <div className="f f--full"><textarea name="message" placeholder="Message"></textarea></div>
              <div className="f--full" style={{ marginTop: 18 }}><button className="btn" type="submit">Send <Arrow /></button></div>
            </form>
            <div className="ok"><Check /><p className="h3" style={{ marginTop: 16 }}>Sent</p><p style={{ color: "var(--grey)" }}>We&apos;ll reply within a working day.</p></div>
          </div>
        </div>
      </section>
    </Site>
  );
}
