/* ARIUSS — layout + motion */
(function () {
  const { CONFIG, CATEGORIES, PRODUCTS, IMG, U, SW } = window.ARIUSS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const page = document.body.dataset.page || "";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tel = "tel:" + CONFIG.phone.replace(/\s/g, "");
  const wa = (t) => `https://wa.me/${CONFIG.whatsapp}${t ? "?text=" + encodeURIComponent(t) : ""}`;

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    ne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    chatFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h14a2 2 0 012 2v9a2 2 0 01-2 2H10l-5 4v-4a2 2 0 01-2-2V6a2 2 0 012-2z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 15l6-6 6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 9h18M3 15h18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
    check: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor"><circle cx="32" cy="32" r="30"/><path d="M20 33l8 8 16-17"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10.5 3.6 10.5 6.2V8H8v3.3h2.5V22H14V11.3h2.7L17 8h-3z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 00-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 002 8.2 31 31 0 001.6 12 31 31 0 002 15.8a3 3 0 002.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 002.1-2.1 31 31 0 00.4-3.8 31 31 0 00-.4-3.8zM10 15V9l5.2 3L10 15z"/></svg>',
  };
  window.ARIUSS.I = I;

  /* ---------- Layout ---------- */
  const on = (k) => (page === k ? "on" : "");
  const mega = Object.values(CATEGORIES).map((c) => `<a href="products.html?cat=${c.key}"><div class="im"><img src="${c.tile.replace("w=1100", "w=600")}" alt=""></div><span>${c.short}</span></a>`).join("");
  // Rotating placeholder words (search bar)
  const WORDS = ["basin mixers", "rain showers", "wall-hung vanities", "LED mirror cabinets", "matte black taps", "PVC vanities", "smart mirrors"];
  const rotHTML = `<span class="rot" aria-hidden="true">${WORDS.map((w, i) => `<span class="${i === 0 ? "on" : ""}">${w}</span>`).join("")}</span>`;

  const header = `
  <header class="hd px" id="hd">
    <nav>
      <div class="dd"><a href="products.html" class="${on("products")}">Products</a><div class="mega">${mega}</div></div>
      <a href="franchise.html" class="${on("franchise")}">Franchise</a>
      <a href="about.html" class="${on("about")}">About</a>
      <a href="contact.html" class="${on("contact")}">Contact</a>
    </nav>
    <a href="index.html" class="logo" aria-label="Ariuss home">ARIUSS</a>
    <div class="hd__r">
      <button class="sbar" id="sOpen" aria-label="Search products">${I.search}<span class="sbar__t">Search for ${rotHTML}</span></button>
      <a class="ib" href="${tel}" aria-label="Call">${I.phone}</a>
      <button class="ib burger" id="burger" aria-label="Menu">${I.menu}</button>
    </div>
  </header>
  <div class="mnav" id="mnav" data-lenis-prevent>
    <div class="mnav__top"><span class="logo">ARIUSS</span><button class="ib" id="mclose" aria-label="Close">${I.close}</button></div>
    <ul>
      <li><a href="products.html?cat=cp">CP Fittings</a></li>
      <li><a href="products.html?cat=vanity">Vanities</a></li>
      <li><a href="products.html?cat=mirror">Mirror Cabinets</a></li>
      <li><a href="franchise.html">Franchise</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="mnav__ft"><a class="btn btn--white" href="franchise.html#apply">Own an outlet ${I.arrow}</a><a class="round" href="${wa()}" aria-label="WhatsApp">${I.wa}</a></div>
  </div>`;

  const footer = `
  <footer class="ft">
    <div class="px">
      <div class="ft__top">
        <div class="ft__links">
          <ul><li><a href="products.html?cat=cp">CP Fittings</a></li><li><a href="products.html?cat=vanity">Vanities</a></li><li><a href="products.html?cat=mirror">Mirror Cabinets</a></li></ul>
          <ul><li><a href="franchise.html">Franchise</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul>
          <ul><li><a href="${tel}">${CONFIG.phone}</a></li><li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li><li>Bathinda, Punjab</li></ul>
        </div>
        <div class="ft__soc"><a href="${CONFIG.instagram}" aria-label="Instagram">${I.ig}</a><a href="${CONFIG.facebook}" aria-label="Facebook">${I.fb}</a><a href="${CONFIG.youtube}" aria-label="YouTube">${I.yt}</a></div>
      </div>
      <div class="ft__big" data-in>${"ARIUSS".split("").map((l, i) => `<span style="transition-delay:${i * 0.06}s">${l}</span>`).join("")}</div>
      <div class="ft__bt"><span>© ${new Date().getFullYear()} Ariuss</span><span>Privacy · Terms</span></div>
    </div>
  </footer>
  <div class="fab" id="fab">
    <button class="fab__b fab__msg" data-enquire aria-label="Send an enquiry"><span class="fab__tip">Enquire</span>${I.chatFill}</button>
    <a class="fab__b fab__wa" href="${wa("Hi Ariuss, I'd like to know more.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span class="fab__tip">WhatsApp</span>${I.wa}</a>
    <button class="fab__b fab__top" id="toTop" aria-label="Back to top"><span class="fab__tip">Top</span>${I.up}</button>
  </div>
  <div class="cur" id="cur">View</div>
  <div class="ov" id="ov"></div><aside class="drawer" id="drawer" role="dialog" aria-modal="true" data-lenis-prevent></aside>
  <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="eqTitle">
    <div class="modal__bg" data-close></div>
    <div class="modal__box eqbox" data-lenis-prevent>
      <button class="eq__x" data-close aria-label="Close">${I.close}</button>
      <div class="modal__im"><img src="${U(IMG.mirrorSlat, 900)}" alt=""></div>
      <div class="eq" data-wrap style="--eq-bg:url('${U(IMG.whiteTub, 1400)}')">
        <h3 id="eqTitle">Need help choosing?</h3>
        <p class="eq__sub">Share your details and our team will call you back.</p>
        <form class="form eqf" data-name="enquiry" novalidate>
          <div class="f"><input name="name" placeholder="Full Name*" required autocomplete="name"></div>
          <div class="f tel">
            <select name="code" id="eqCode" aria-label="Country code"><option>+91</option><option>+971</option><option>+1</option><option>+44</option><option>+61</option></select>
            <input name="mobile" id="eqMobile" type="tel" inputmode="numeric" placeholder="Mobile No*" required pattern="[6-9][0-9]{9}" maxlength="10" autocomplete="tel-national">
          </div>
          <div class="f"><input name="email" type="email" placeholder="Email Id*" required autocomplete="email"></div>
          <div class="f"><input name="pincode" inputmode="numeric" placeholder="Pincode*" required pattern="[1-9][0-9]{5}" maxlength="6" autocomplete="postal-code"></div>
          <div class="f"><select name="city" id="eqCity" required aria-label="City"></select></div>
          <div class="f"><select name="state" id="eqState" required aria-label="State"></select></div>
          <div class="f f--full"><textarea name="message" id="eqMsg" placeholder="Message / Project Query*" required></textarea></div>
          <label class="eq__check f--full"><input type="checkbox" name="consent" required><span>I agree to the Privacy Policy &amp; consent to receive communication from Ariuss via SMS, email and WhatsApp.</span></label>
          <div class="f--full"><button class="eq__submit" type="submit">Submit Now ${I.arrow}</button></div>
        </form>
        <div class="ok">${I.check}<p class="h3" style="margin-top:16px">Thank you</p><p style="color:var(--grey)">Our team will call you within one working day.</p></div>
      </div>
    </div>
  </div>`;

  const hm = $("#header"), fm = $("#footer");
  if (hm) hm.outerHTML = header;
  if (fm) fm.outerHTML = footer;

  /* ---------- Loading screen (first page of each visit) ----------
     Progress is real: fonts + the images visible on first screen.
     Never shorter than MIN (so the animation reads), never longer than MAX. */
  let seen = false;
  try { seen = sessionStorage.getItem("ariuss-intro") === "1"; sessionStorage.setItem("ariuss-intro", "1"); } catch (e) {}
  const root = document.documentElement;
  if (!seen && !reduce) {
    const letters = "ARIUSS".split("").map((l, i) => `<span style="animation-delay:${(0.15 + i * 0.08).toFixed(2)}s">${l}</span>`).join("");
    document.body.insertAdjacentHTML("afterbegin", `
    <div class="ld" id="ld" role="status" aria-label="Loading Ariuss">
      <div class="ld__layer ld__layer--b"></div>
      <div class="ld__layer ld__layer--a"><div class="ld__in">
        <div class="ld__top"><span>Bath · Living</span><span>Punjab, India</span></div>
        <div class="ld__mid"><div class="ld__logo">${letters}</div><div class="ld__bar"><i id="ldBar"></i></div></div>
        <div class="ld__bot"><span class="ld__tag">CP Fittings — Vanities — Mirror Cabinets</span><span class="ld__num" id="ldNum">000</span></div>
      </div></div>
    </div>`);
    root.classList.add("is-loading");
    root.classList.remove("pre");

    const imgs = [...document.images].filter((i) => !i.closest("#ld") && i.getBoundingClientRect().top < innerHeight).slice(0, 8);
    const tasks = [document.fonts ? document.fonts.ready : Promise.resolve(), ...imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); })))];
    let loaded = 0;
    tasks.forEach((t) => t.then(() => loaded++));
    const bar = $("#ldBar"), num = $("#ldNum"), t0 = performance.now(), MIN = 1900, MAX = 5000;
    let shown = 0;
    const finish = () => {
      const ld = $("#ld");
      ld.classList.add("out");
      root.classList.remove("is-loading");
      lenis?.start();
      setTimeout(startPage, 650);
      setTimeout(() => ld.remove(), 1800);
    };
    const tick = (t) => {
      const el = t - t0;
      let target = Math.min(loaded / tasks.length, el / MIN);
      if (el > MAX) target = 1;
      shown += (Math.min(1, target) - shown) * 0.09;
      if (target >= 1 && shown > 0.995) shown = 1;
      bar.style.transform = `scaleX(${shown})`;
      num.textContent = String(Math.round(shown * 100)).padStart(3, "0");
      if (shown < 1) requestAnimationFrame(tick); else setTimeout(finish, 250);
    };
    requestAnimationFrame(tick);
  } else {
    root.classList.remove("pre");
    requestAnimationFrame(startPage);
  }

  /* ---------- Header + mobile menu ---------- */
  const hd = $("#hd");
  const mnav = $("#mnav");
  $("#burger").addEventListener("click", () => { mnav.classList.add("open"); lock(); });
  $("#mclose").addEventListener("click", () => { mnav.classList.remove("open"); unlock(); });

  /* ---------- Split words ---------- */
  $$("[data-split]").forEach((el) => {
    el.classList.add("split");
    const parts = el.innerHTML.split(/(<br\s*\/?>)/);
    let k = 0;
    el.innerHTML = parts.map((p) => (/^<br/.test(p) ? p : p.trim().split(/\s+/).filter(Boolean).map((w) => `<span class="w"><span style="transition-delay:${(k++ * 0.07).toFixed(2)}s">${w}</span></span>`).join(" "))).join("");
  });

  /* ---------- In-view observer ---------- */
  // Scroll-position check (IntersectionObserver ignores clip-path-masked targets in some browsers)
  let pending = [], started = false;
  const check = () => {
    if (!started) return;
    const h = innerHeight * 0.92;
    pending = pending.filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < h && r.bottom > 0 && r.left < innerWidth + 40) { el.classList.add("in"); return false; }
      return true;
    });
  };
  const watch = (root = document) => { started = true; pending.push(...$$(".fx:not(.in), .clip:not(.in), .split:not(.in), [data-in]:not(.in)", root)); dirty = true; };
  $$(".hs__track").forEach((t) => t.addEventListener("scroll", () => (dirty = true), { passive: true }));

  function startPage() {
    // hero text appears immediately
    $$(".hero [data-split], .ph [data-split], .ph .fx").forEach((el) => el.classList.add("in"));
    watch();
  }

  /* ---------- Hero slider ---------- */
  const hero = $(".hero");
  if (hero) {
    const slides = $$(".hero__s", hero), bar = $(".hero__bar i", hero), num = $(".hero__num", hero);
    let i = 0;
    const go = (n) => {
      slides[i].classList.remove("on");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("on");
      slides.forEach((sl, k) => { const v = $("video", sl); if (v) { if (k === i) { v.currentTime = 0; v.play().catch(() => {}); } else setTimeout(() => { if (k !== i) v.pause(); }, 1700); } });
      if (num) num.textContent = String(i + 1).padStart(2, "0");
      bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run");
    };
    $("video", slides[0])?.play().catch(() => {});
    bar.classList.add("run");
    bar.addEventListener("animationend", () => go(i + 1));
    $("[data-next]", hero)?.addEventListener("click", () => go(i + 1));
  }

  /* ---------- Smooth scroll engine ----------
     ONE requestAnimationFrame loop drives everything:
     Lenis (momentum scroll) → reveal checks (reads) → header, parallax, pinned rail (writes).
     Layout is measured only on load/resize, so each frame is just math + GPU transforms. */
  const hs = $(".hs");
  let hsTrack, hsProg, hsTop = 0, hsH = 0, hsDist = 0, parItems = [], vh = innerHeight, vw = innerWidth;
  const sizeHs = () => {
    if (!hs) return;
    hsTrack = $(".hs__track", hs); hsProg = $(".hs__prog i", hs);
    if (vw <= 700) { hs.style.height = ""; hsTrack.style.transform = ""; return; }
    hs.style.height = vh + Math.max(0, hsTrack.scrollWidth - vw) + "px";
  };
  const measure = () => {
    vh = innerHeight; vw = innerWidth;
    sizeHs();
    const sy = scrollY;
    parItems = $$("[data-par]").map((el) => { const r = el.parentElement.getBoundingClientRect(); return { el, top: r.top + sy, h: r.height, k: parseFloat(el.dataset.par), last: null }; });
    if (hs) { hsTop = hs.getBoundingClientRect().top + sy; hsH = hs.offsetHeight; hsDist = Math.max(0, hsTrack.scrollWidth - vw); }
    dirty = true;
  };

  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
    if (root.classList.contains("is-loading")) lenis.stop();
  }
  function lock() { lenis?.stop(); document.body.style.overflow = "hidden"; }
  function unlock() { lenis?.start(); document.body.style.overflow = ""; }

  // In-page anchors glide instead of jumping
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href*='#']");
    if (!a || !lenis) return;
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash) return;
    const t = document.getElementById(u.hash.slice(1));
    if (!t) return;
    e.preventDefault();
    lenis.scrollTo(t, { duration: 1.4, easing: (x) => 1 - Math.pow(1 - x, 4) });
  });

  let lastY = -1, dirY = 0, hdSolid = null, hdHide = false, fabTop = null;
  const fab = $("#fab");
  const update = (sy) => {
    // 1) reads
    if (started) check();
    // 2) header (only touch classes when state changes)
    const solid = sy > 60;
    if (solid !== hdSolid) { hd.classList.toggle("solid", solid); hdSolid = solid; }
    const d = sy - dirY;
    if (Math.abs(d) > 6) {
      const hide = sy > 500 && d > 0 && !mnav.classList.contains("open");
      if (hide !== hdHide) { hd.classList.toggle("hide", hide); hdHide = hide; }
      dirY = sy;
    }
    if (sy < 500 && hdHide) { hd.classList.remove("hide"); hdHide = false; }
    const topOn = sy > 700;
    if (topOn !== fabTop) { fab.classList.toggle("top-on", topOn); fabTop = topOn; }
    // 3) parallax (uses the `translate` property so it never fights CSS transform transitions)
    if (!reduce) for (const it of parItems) {
      const top = it.top - sy;
      if (top > vh || top + it.h < 0) continue;
      const v = Math.round(((top + it.h / 2 - vh / 2) / vh) * -it.k * 1000) / 10;
      if (v !== it.last) { it.el.style.translate = `0 ${v}px`; it.last = v; }
    }
    // 4) pinned horizontal rail
    if (hs && vw > 700) {
      const p = Math.min(1, Math.max(0, (sy - hsTop) / (hsH - vh || 1)));
      hsTrack.style.transform = `translate3d(${(-p * hsDist).toFixed(1)}px,0,0)`;
      hsProg.style.transform = `scaleX(${p.toFixed(4)})`;
    }
  };

  /* Cursor follower — eased in the shared loop, GPU transform only */
  const cur = $("#cur");
  const hasCursor = matchMedia("(hover: hover)").matches && !reduce;
  let mx = 0, my = 0, cx = 0, cy = 0, curOn = false;
  if (hasCursor) addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    const t = e.target.closest("[data-cursor]");
    if (!!t !== curOn) { cur.classList.toggle("on", !!t); curOn = !!t; }
    if (t && cur.textContent !== t.dataset.cursor) cur.textContent = t.dataset.cursor;
  }, { passive: true });
  const cursorStep = () => {
    if (!hasCursor || (!curOn && Math.abs(mx - cx) + Math.abs(my - cy) < 0.1)) return;
    cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  };

  let dirty = true;
  const loop = (t) => {
    lenis?.raf(t);
    const sy = scrollY;
    if (sy !== lastY || dirty) { update(sy); lastY = sy; dirty = false; }
    cursorStep();
    requestAnimationFrame(loop);
  };

  let mTimer;
  const remeasure = () => { clearTimeout(mTimer); mTimer = setTimeout(() => requestAnimationFrame(measure), 120); };
  addEventListener("resize", remeasure);
  if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(document.body);
  addEventListener("load", measure);

  /* ---------- Cards ---------- */
  const card = (p, cls = "") => `<button class="card fx ${cls}" data-product="${p.id}" data-cursor="View" aria-label="${esc(p.series + " " + p.name)}">
      <div class="card__im"><img src="${p.img}" alt="${esc(p.series + " " + p.name)}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <div class="card__n"><span>${p.series} ${p.name.replace(/\s*[·Ø]?\s*[\d.]+.*$/, "") || p.name}</span><small>${CATEGORIES[p.cat].short}</small></div>
    </button>`;

  const rail = $("#rail");
  if (rail) {
    const ids = ["arc-101", "avn-124", "amh-2430", "arc-205", "avl-348", "aml-24r", "arc-320", "avt-236", "amh-s30", "arc-140"];
    rail.innerHTML = ids.map((id) => card(PRODUCTS.find((p) => p.id === id))).join("");
  }
  measure();
  requestAnimationFrame(loop);

  /* ---------- Search ---------- */
  const SYN = {
    cp: "cp fittings tap taps bathroom fittings brass",
    vanity: "vanity vanities cabinet basin wash basin sink storage bathroom furniture",
    mirror: "mirror mirrors led light lights cabinet smart",
  };
  const hay = (p) => [p.series, p.name, p.code, p.type, p.material, p.size, ...p.finishes, ...p.features, CATEGORIES[p.cat].name, SYN[p.cat]].join(" ").toLowerCase();
  const tokens = (q) => q.toLowerCase().trim().split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/(es|s)$/, "") : w));
  const searchProducts = (q) => { const t = tokens(q); return t.length ? PRODUCTS.filter((p) => { const h = hay(p); return t.every((w) => h.includes(w)); }) : []; };
  const hl = (text, t) => {
    const ws = t.filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return ws.length ? esc(text).replace(new RegExp(`(${ws.join("|")})`, "ig"), "<mark>$1</mark>") : esc(text);
  };

  document.body.insertAdjacentHTML("beforeend", `
  <div class="so" id="so" role="dialog" aria-modal="true" aria-label="Search">
    <div class="so__bg" data-sclose></div>
    <div class="so__p" data-lenis-prevent><div class="px so__in">
      <div class="so__row">
        ${I.search}
        <div class="so__field"><input id="sq" type="search" autocomplete="off" enterkeyhint="search" aria-label="Search products"><span class="so__ph" aria-hidden="true">Search for ${rotHTML}</span></div>
        <button class="ib" data-sclose aria-label="Close search">${I.close}</button>
      </div>
      <div id="sres"></div>
    </div></div>
  </div>`);

  const so = $("#so"), sq = $("#sq"), sres = $("#sres"), sfield = $(".so__field");
  const POPULAR = ["Basin mixer", "Rain shower", "Wall-hung vanity", "LED mirror", "Matte black", "PVC", "HDHMR", "Smart"];
  const emptyView = () => `
    <div class="so__sec"><span class="tag">Popular</span><div class="so__chips">${POPULAR.map((w) => `<button data-sterm="${w}">${w}</button>`).join("")}</div></div>
    <div class="so__cats">${Object.values(CATEGORIES).map((c) => `<a href="products.html?cat=${c.key}"><img src="${c.tile.replace("w=1100", "w=700")}" alt="" loading="lazy"><span>${c.short}</span></a>`).join("")}</div>`;
  const renderSearch = () => {
    const q = sq.value;
    sfield.classList.toggle("has", q.length > 0);
    if (!q.trim()) { sres.innerHTML = emptyView(); return; }
    const res = searchProducts(q), t = tokens(q);
    if (!res.length) { sres.innerHTML = `<p class="so__none">No products for “${esc(q)}”. Try:</p>` + emptyView().replace(/<div class="so__cats">[\s\S]*$/, ""); return; }
    sres.innerHTML = `
      <div class="so__meta"><span class="tag">${res.length} result${res.length > 1 ? "s" : ""}</span><a class="so__all" href="products.html?q=${encodeURIComponent(q.trim())}">See all ${I.arrow}</a></div>
      <div class="so__grid">${res.slice(0, 8).map((p, k) => `
        <button class="so__card" data-product="${p.id}" style="animation-delay:${k * 0.05}s">
          <div class="im"><img src="${p.img.replace("w=900", "w=400")}" alt="" loading="lazy"></div>
          <b>${hl(p.series + " " + p.name, t)}</b><small>${CATEGORIES[p.cat].short}</small>
        </button>`).join("")}</div>`;
  };
  const openSearch = (term = "") => {
    sq.value = term; renderSearch();
    so.classList.add("open"); lock();
    setTimeout(() => sq.focus(), 250);
  };
  const closeSearch = () => { if (!so.classList.contains("open")) return; so.classList.remove("open"); unlock(); };
  $("#sOpen").addEventListener("click", () => openSearch());
  let sTimer; sq.addEventListener("input", () => { clearTimeout(sTimer); sTimer = setTimeout(renderSearch, 120); });
  sq.addEventListener("keydown", (e) => { if (e.key === "Enter" && sq.value.trim()) location.href = `products.html?q=${encodeURIComponent(sq.value.trim())}`; });
  so.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-sterm]");
    if (chip) { sq.value = chip.dataset.sterm; renderSearch(); sq.focus(); return; }
    if (e.target.closest("[data-sclose]")) closeSearch();
  });
  addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") closeSearch();
  });

  // Rotate the placeholder words (pill + overlay stay in sync)
  if (!reduce) {
    let wi = 0;
    setInterval(() => {
      if (sfield.classList.contains("has") && so.classList.contains("open")) return;
      const next = (wi + 1) % WORDS.length;
      $$(".rot").forEach((r) => {
        const s = r.children;
        s[wi].classList.remove("on"); s[wi].classList.add("out");
        s[next].classList.remove("out"); s[next].classList.add("on");
        const prev = s[wi]; setTimeout(() => prev.classList.remove("out"), 750);
      });
      wi = next;
    }, 2400);
  }

  /* ---------- Products page ---------- */
  const grid = $("#grid");
  if (grid) {
    const qs = new URLSearchParams(location.search);
    let cat = CATEGORIES[qs.get("cat")] ? qs.get("cat") : "all", sub = "All", q = (qs.get("q") || "").trim();
    const tabs = $("#tabs"), subs = $("#subs"), title = $("#ptitle"), bg = $("#pbg");
    const render = (animateTitle) => {
      const C = CATEGORIES[cat];
      const t = q ? `“${q}”` : C ? C.short : "All products";
      if (title.textContent !== t) {
        title.textContent = t; title.classList.remove("in", "split"); title.setAttribute("data-split", "");
        title.innerHTML = t.split(" ").map((w, k) => `<span class="w"><span style="transition-delay:${k * 0.07}s">${esc(w)}</span></span>`).join(" ");
        title.classList.add("split"); requestAnimationFrame(() => requestAnimationFrame(() => title.classList.add("in")));
      }
      bg.src = C ? C.hero : U(IMG.heroDark, 2000);
      document.title = `${t} — Ariuss`;
      tabs.innerHTML = [["all", "All"], ...Object.values(CATEGORIES).map((c) => [c.key, c.short])].map(([k, n]) => `<button class="tab ${k === cat ? "on" : ""}" data-cat="${k}">${n}</button>`).join("");
      let list = q ? searchProducts(q) : PRODUCTS;
      if (cat !== "all") list = list.filter((p) => p.cat === cat);
      if (C && !q) {
        const opts = ["All", ...new Set(list.map((p) => p[C.filterKey]))];
        subs.innerHTML = opts.map((o) => `<button class="${o === sub ? "on" : ""}" data-sub="${esc(o)}">${o}</button>`).join("");
        if (sub !== "All") list = list.filter((p) => p[C.filterKey] === sub);
      } else subs.innerHTML = q ? `<span>${list.length} result${list.length === 1 ? "" : "s"}</span><button data-clearq>Clear search ×</button>` : "";
      grid.innerHTML = list.length
        ? list.map((p, k) => card(p, k % 6 === 0 && list.length > 3 ? "big" : "")).join("")
        : `<div style="grid-column:1/-1;padding:40px 0"><p class="h3">Nothing found.</p><button class="btn" style="margin-top:20px" data-sopen>Search again</button></div>`;
      watch(grid);
    };
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-cat]");
      if (t) { cat = t.dataset.cat; sub = "All"; const u = new URL(location.href); cat === "all" ? u.searchParams.delete("cat") : u.searchParams.set("cat", cat); history.replaceState(null, "", u); render(); return; }
      const s = e.target.closest("[data-sub]");
      if (s) { sub = s.dataset.sub; render(); }
      if (e.target.closest("[data-clearq]")) { q = ""; const u = new URL(location.href); u.searchParams.delete("q"); history.replaceState(null, "", u); render(); }
      if (e.target.closest("[data-sopen]")) openSearch(q);
    });
    render();
  }

  /* ---------- Drawer ---------- */
  const drawer = $("#drawer"), ov = $("#ov");
  const openDrawer = (p) => {
    const C = CATEGORIES[p.cat];
    const warranty = p.cat === "cp" ? "10 yrs body" : p.cat === "vanity" ? "5 yrs" : "3 yrs LED";
    drawer.innerHTML = `
      <div class="drawer__im"><img src="${p.img.replace("w=900", "w=1400")}" alt="${esc(p.series + " " + p.name)}"></div>
      <div class="drawer__b">
        <button class="x" data-dclose aria-label="Close">${I.close}</button>
        <span class="tag">${C.short} · ${p.code}</span>
        <h2 class="h2" style="font-size:clamp(32px,3.6vw,52px)">${p.series}<br>${p.name}</h2>
        <div class="sw">${p.finishes.map((f) => `<span><i style="background:${SW[f] || "#ccc"}"></i>${f}</span>`).join("")}</div>
        <div class="facts">
          <div><small>Size</small>${p.size}</div>
          <div><small>${p.type ? "Type" : "Material"}</small>${p.type || p.material}</div>
          <div><small>Warranty</small>${warranty}</div>
          <div><small>Code</small>${p.code}</div>
        </div>
        <div class="pills">${p.features.map((f) => `<span>${f}</span>`).join("")}</div>
        <div class="drawer__act">
          <button class="btn btn--block" data-enquire="${esc(`${p.series} ${p.name} (${p.code})`)}">Get price ${I.arrow}</button>
          <a class="btn btn--line btn--block" href="${wa(`Hi Ariuss, price for ${p.series} ${p.name} (${p.code})?`)}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>`;
    drawer.classList.add("open"); ov.classList.add("open"); lock();
  };
  const closeDrawer = () => { if (!drawer.classList.contains("open")) return; drawer.classList.remove("open"); ov.classList.remove("open"); unlock(); };
  ov.addEventListener("click", closeDrawer);

  /* ---------- Modal ---------- */
  const modal = $("#modal");
  const STATES = window.ARIUSS.STATES || {};
  const eqCity = $("#eqCity"), eqState = $("#eqState"), eqCode = $("#eqCode"), eqMobile = $("#eqMobile"), eqMsg = $("#eqMsg");
  const opt = (v, label = v, sel = false) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(label)}</option>`;
  // City list follows the chosen state; picking a city fills its state automatically
  const fillCities = (state, keep) => {
    const groups = state && STATES[state] ? { [state]: STATES[state] } : STATES;
    eqCity.innerHTML = `<option value="">City*</option>` +
      Object.entries(groups).map(([s, cs]) => `<optgroup label="${esc(s)}">${cs.map((c) => opt(c, c, c === keep)).join("")}</optgroup>`).join("") +
      opt("Other", "Other", keep === "Other");
  };
  eqState.innerHTML = `<option value="">State*</option>` + Object.keys(STATES).map((s) => opt(s)).join("") + opt("Other");
  fillCities();
  eqCity.addEventListener("change", () => {
    const c = eqCity.value, s = Object.keys(STATES).find((k) => STATES[k].includes(c));
    if (s && eqState.value !== s) { eqState.value = s; eqState.closest(".f").classList.remove("bad"); }
  });
  eqState.addEventListener("change", () => {
    const c = eqCity.value, s = eqState.value;
    fillCities(s, STATES[s]?.includes(c) || c === "Other" ? c : "");
  });
  eqCode.addEventListener("change", () => {
    const india = eqCode.value === "+91";
    eqMobile.pattern = india ? "[6-9][0-9]{9}" : "[0-9]{6,14}";
    eqMobile.maxLength = india ? 10 : 14;
  });
  eqMobile.addEventListener("input", () => { eqMobile.value = eqMobile.value.replace(/\D/g, ""); });
  $("[name=pincode]", modal).addEventListener("input", (e) => { e.target.value = e.target.value.replace(/\D/g, ""); });

  let eqSeen = false;
  const openModal = (prod) => {
    closeDrawer(); closeSearch();
    $("[data-wrap]", modal).classList.remove("sent");
    if (prod) eqMsg.value = `I'd like the price and availability of ${prod}.`;
    modal.classList.add("open"); lock();
    eqSeen = true;
    try { sessionStorage.setItem("ariuss-eq", "1"); } catch (e) {}
  };
  const closeModal = () => { if (!modal.classList.contains("open")) return; modal.classList.remove("open"); unlock(); };

  $(".eqf").addEventListener("reset", () => setTimeout(() => fillCities(), 0));

  // Auto-open once per visit, a few seconds after the page settles
  let eqShown = false;
  try { eqShown = sessionStorage.getItem("ariuss-eq") === "1"; } catch (e) {}
  if (!eqShown) {
    const tryOpen = () => {
      if (eqSeen) return;
      const busy = $("#ld") || $$(".modal.open, .drawer.open, .so.open, .mnav.open").length || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
      if (busy) return setTimeout(tryOpen, 2500);
      openModal();
    };
    setTimeout(tryOpen, root.classList.contains("is-loading") ? 6000 : 3500);
  }

  // Back to top
  $("#toTop").addEventListener("click", () => (lenis ? lenis.scrollTo(0, { duration: 1.6, easing: (x) => 1 - Math.pow(1 - x, 4) }) : scrollTo({ top: 0, behavior: "smooth" })));

  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-product]");
    if (c) { const p = PRODUCTS.find((x) => x.id === c.dataset.product); if (p) { closeSearch(); openDrawer(p); } return; }
    if (e.target.closest("[data-dclose]")) return closeDrawer();
    const q = e.target.closest("[data-enquire]");
    if (q) { e.preventDefault(); return openModal(q.dataset.enquire); }
    if (e.target.closest("[data-close]")) closeModal();
    const h = e.target.closest(".hot");
    $$(".hot.show").forEach((x) => x !== h && x.classList.remove("show"));
    if (h) h.classList.toggle("show");
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); closeModal(); if (mnav.classList.contains("open")) { mnav.classList.remove("open"); unlock(); } } });

  /* ---------- Forms ----------
     No backend yet: connect submitLead() to your CRM / Sheet / email service. */
  const submitLead = (data, name) => { console.info("[Ariuss lead]", name, data); return new Promise((r) => setTimeout(r, 500)); };
  $$("form.form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let ok = true;
      $$("input, select, textarea", form).forEach((el) => { const v = el.checkValidity(); el.closest(".f, .eq__check")?.classList.toggle("bad", !v); if (!v) ok = false; });
      if (!ok) return $(".bad input, .bad select, .bad textarea", form)?.focus();
      const b = $("button[type=submit]", form); b.disabled = true;
      await submitLead(Object.fromEntries(new FormData(form)), form.dataset.name || "quote");
      b.disabled = false; form.reset();
      form.closest("[data-wrap]")?.classList.add("sent");
    });
    const clearBad = (e) => { if (e.target.checkValidity()) e.target.closest(".f, .eq__check")?.classList.remove("bad"); };
    form.addEventListener("input", clearBad); form.addEventListener("change", clearBad);
  });

  $$("[data-cfg]").forEach((el) => { const k = el.dataset.cfg; el.textContent = CONFIG[k]; });
  $$("[data-tel]").forEach((el) => (el.href = tel));
  $$("[data-mail]").forEach((el) => (el.href = "mailto:" + CONFIG[el.dataset.mail || "email"]));
  $$("[data-wa]").forEach((el) => (el.href = wa(el.dataset.wa)));

  /* ---------- Cursor (stepped from the main loop) ---------- */

})();
