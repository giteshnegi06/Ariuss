import { CATEGORIES } from "@/lib/data";
import { tel, wa, WORDS } from "@/lib/site";
import { Search, Phone, Menu, Close, Arrow, WA } from "./Icons";

export function Rot() {
  return (
    <span className="rot" aria-hidden="true">
      {WORDS.map((w, i) => <span key={w} className={i === 0 ? "on" : ""}>{w}</span>)}
    </span>
  );
}

export default function Header({ page }) {
  const on = (k) => (page === k ? "on" : "");
  return (
    <>
      <header className="hd px" id="hd">
        <nav>
          <div className="dd">
            <a href="/products" className={on("products")}>Products</a>
            <div className="mega">
              {Object.values(CATEGORIES).map((c) => (
                <a key={c.key} href={`/products?cat=${c.key}`}>
                  <div className="im"><img src={c.tile.replace("w=1100", "w=600")} alt="" /></div>
                  <span>{c.short}</span>
                </a>
              ))}
            </div>
          </div>
          <a href="/franchise" className={on("franchise")}>Franchise</a>
          <a href="/dealers" className={on("dealers")} data-dealers="" hidden={page !== "dealers"}>Dealers</a>
          <a href="/about" className={on("about")}>About</a>
          <a href="/contact" className={on("contact")}>Contact</a>
        </nav>
        <a href="/" className="logo" aria-label="Ariuss home">ARIUSS</a>
        <div className="hd__r">
          <button className="sbar" id="sOpen" aria-label="Search products"><Search /><span className="sbar__t">Search for <Rot /></span></button>
          <a className="ib" href={tel} aria-label="Call"><Phone /></a>
          <button className="ib burger" id="burger" aria-label="Menu"><Menu /></button>
        </div>
      </header>
      <div className="mnav" id="mnav" data-lenis-prevent="">
        <div className="mnav__top"><span className="logo">ARIUSS</span><button className="ib" id="mclose" aria-label="Close"><Close /></button></div>
        <ul>
          <li><a href="/products?cat=cp">CP Fittings</a></li>
          <li><a href="/products?cat=vanity">Vanities</a></li>
          <li><a href="/products?cat=mirror">Mirror Cabinets</a></li>
          <li><a href="/franchise">Franchise</a></li>
          <li data-dealers="" hidden={page !== "dealers"}><a href="/dealers">Our Dealers</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
        <div className="mnav__ft"><a className="btn btn--white" href="/franchise#apply">Own an outlet <Arrow /></a><a className="round" href={wa()} aria-label="WhatsApp"><WA /></a></div>
      </div>
    </>
  );
}
