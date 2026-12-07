/* ARIUSS — motion + interaction runtime (client only).
   Ported from the original site's main.js. React renders the markup;
   this wires up the loader, smooth scroll, reveals, slider, search,
   drawer, enquiry modal and forms exactly as before. */
import Lenis from "lenis";
import { CONFIG, CATEGORIES, PRODUCTS, SW, STATES } from "./data";
import { wa, esc } from "./site";
import { initSelects } from "./select";
import { pic, LIVE } from "./catalog-core";

const I = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
};

let initialized = false;

export function init() {
  if (initialized) return;
  initialized = true;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // words come from Admin → Site → Search bar (LIVE.words), so build them when needed
  const rotInner = () => LIVE.words.map((w, i) => `<span class="${i === 0 ? "on" : ""}">${esc(w)}</span>`).join("");
  const rotHTML = `<span class="rot" aria-hidden="true">${rotInner()}</span>`;
  const RT = (window.ARIUSS_RT = {});

  /* Decode images off the main thread so scrolling never stutters when they load */
  $$("img").forEach((i) => { i.decoding = "async"; });

  /* ---------- Loading screen (first page of each visit) ----------
     Progress is real: fonts + the images visible on first screen.
     Never shorter than MIN (so the animation reads), never longer than MAX. */
  let seen = false;
  try { seen = sessionStorage.getItem("ariuss-intro") === "1"; sessionStorage.setItem("ariuss-intro", "1"); } catch (e) {}
  const root = document.documentElement;
  let lenis = null;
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
    requestAnimationFrame(() => startPage());
  }

  /* ---------- Header + mobile menu ---------- */
  const hd = $("#hd");
  const mnav = $("#mnav");
  $("#burger").addEventListener("click", () => { mnav.classList.add("open"); lock(); });
  $("#mclose").addEventListener("click", () => { mnav.classList.remove("open"); unlock(); });

  /* ---------- In-view observer ---------- */
  // Scroll-position check (IntersectionObserver ignores clip-path-masked targets in some browsers)
  let pending = [], started = false, dirty = true;
  const check = () => {
    if (!started) return;
    const h = innerHeight * 0.92;
    pending = pending.filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < h && r.bottom > 0 && r.left < innerWidth + 40) { el.classList.add("in"); return false; }
      return true;
    });
  };
  const watch = (r = document) => { started = true; pending.push(...$$(".fx:not(.in), .clip:not(.in), .split:not(.in), [data-in]:not(.in)", r)); dirty = true; };
  RT.watch = watch;
  $$(".hs__track").forEach((t) => t.addEventListener("scroll", () => (dirty = true), { passive: true }));

  function startPage() {
    // hero text appears immediately
    $$(".hero [data-split], .ph [data-split], .ph .fx").forEach((el) => el.classList.add("in"));
    watch();
  }

  /* ---------- Hero slider ---------- */
  const hero = $(".hero");
  if (hero) {
    const bar = $(".hero__bar i", hero), num = $(".hero__num", hero);
    let slides = $$(".hero__s", hero), i = 0;
    const go = (n) => {
      slides = $$(".hero__s", hero); // the admin may have changed the slides since
      if (!slides.length) return;
      if (i >= slides.length) i = 0;
      slides.forEach((sl) => sl.classList.remove("on"));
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
  const touch = matchMedia("(hover: none)").matches;
  const measure = () => {
    vh = touch && innerWidth === vw ? Math.max(vh, innerHeight) : innerHeight; vw = innerWidth;
    sizeHs();
    const sy = scrollY;
    // Phones keep the moving photos, with half the travel so they glide gently under a finger.
    const kScale = vw <= 700 ? 0.5 : 1;
    parItems = $$("[data-par]").map((el) => { const r = el.parentElement.getBoundingClientRect(); return { el, top: r.top + sy, h: r.height, k: parseFloat(el.dataset.par) * kScale, last: null }; });
    if (hs) { hsTop = hs.getBoundingClientRect().top + sy; hsH = hs.offsetHeight; hsDist = Math.max(0, hsTrack.scrollWidth - vw); }
    dirty = true;
  };

  if (!reduce) {
    // syncTouch: phones get the same eased, momentum scroll as desktop instead of the raw native one.
    // Sideways swipe areas (the Bestsellers rail on phones) keep native scrolling so they still swipe.
    lenis = new Lenis({
      lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9,
      syncTouch: true, syncTouchLerp: 0.07, touchInertiaMultiplier: 30, touchMultiplier: 1,
      prevent: (el) => el.classList?.contains("hs__track"),
    });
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
      const raw = ((top + it.h / 2 - vh / 2) / vh) * -it.k * 100;
      const v = touch ? Math.round(raw) : Math.round(raw * 10) / 10;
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
    const t = e.target.closest?.("[data-cursor]");
    if (!!t !== curOn) { cur.classList.toggle("on", !!t); curOn = !!t; }
    if (t && cur.textContent !== t.dataset.cursor) cur.textContent = t.dataset.cursor;
  }, { passive: true });
  const cursorStep = () => {
    if (!hasCursor || (!curOn && Math.abs(mx - cx) + Math.abs(my - cy) < 0.1)) return;
    cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  };

  const loop = (t) => {
    lenis?.raf(t);
    const sy = scrollY;
    if (sy !== lastY || dirty) { update(sy); lastY = sy; dirty = false; }
    cursorStep();
    requestAnimationFrame(loop);
  };

  let mTimer;
  const remeasure = () => { clearTimeout(mTimer); mTimer = setTimeout(() => requestAnimationFrame(measure), 120); };
  RT.remeasure = remeasure;
  let lastW = innerWidth;
  addEventListener("resize", () => {
    if (touch && innerWidth === lastW) return; // only the browser bar moved: nothing to re-measure
    lastW = innerWidth; remeasure();
  });
  if ("ResizeObserver" in window) new ResizeObserver(remeasure).observe(document.body);
  if (document.readyState === "complete") remeasure(); else addEventListener("load", measure);

  measure();
  requestAnimationFrame(loop);

  /* ---------- Search ---------- */
  const tokens = tokensOf;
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
  const emptyView = () => `
    <div class="so__sec"><span class="tag">Popular</span><div class="so__chips">${LIVE.popular.map((w) => `<button data-sterm="${esc(w)}">${esc(w)}</button>`).join("")}</div></div>
    <div class="so__cats">${Object.values(CATEGORIES).map((c) => `<a href="/products?cat=${c.key}"><img src="${pic(c.tile, c.tileImage, 700)}" alt="" loading="lazy"><span>${c.short}</span></a>`).join("")}</div>`;
  const renderSearch = () => {
    const q = sq.value;
    sfield.classList.toggle("has", q.length > 0);
    if (!q.trim()) { sres.innerHTML = emptyView(); return; }
    const res = searchProducts(q), t = tokens(q);
    if (!res.length) { sres.innerHTML = `<p class="so__none">No products for “${esc(q)}”. Try:</p>` + emptyView().replace(/<div class="so__cats">[\s\S]*$/, ""); return; }
    sres.innerHTML = `
      <div class="so__meta"><span class="tag">${res.length} result${res.length > 1 ? "s" : ""}</span><a class="so__all" href="/products?q=${encodeURIComponent(q.trim())}">See all ${I.arrow}</a></div>
      <div class="so__grid">${res.slice(0, 8).map((p, k) => `
        <button class="so__card" data-product="${p.id}" style="animation-delay:${k * 0.05}s">
          <div class="im"><img decoding="async" src="${pic(p.img, p.image, 400)}" alt="" loading="lazy"></div>
          <b>${hl(p.series + " " + p.name, t)}</b><small>${esc(CATEGORIES[p.cat]?.short || "")}</small>
        </button>`).join("")}</div>`;
  };
  const openSearch = (term = "") => {
    sq.value = term; renderSearch();
    so.classList.add("open"); lock();
    setTimeout(() => sq.focus(), 250);
  };
  RT.openSearch = openSearch;
  const closeSearch = () => { if (!so.classList.contains("open")) return; so.classList.remove("open"); unlock(); };
  $("#sOpen").addEventListener("click", () => openSearch());
  let sTimer; sq.addEventListener("input", () => { clearTimeout(sTimer); sTimer = setTimeout(renderSearch, 120); });
  sq.addEventListener("keydown", (e) => { if (e.key === "Enter" && sq.value.trim()) location.href = `/products?q=${encodeURIComponent(sq.value.trim())}`; });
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
  // The admin can change the words while the page is open: each tick works from what's on the page.
  let rotWords = LIVE.words.join("\n");
  if (!reduce) {
    setInterval(() => {
      if (sfield.classList.contains("has") && so.classList.contains("open")) return;
      const now = LIVE.words.join("\n");
      if (now !== rotWords) { // new list: the overlay's copy is ours to rebuild (React redraws the header pill)
        rotWords = now;
        $$(".so .rot").forEach((r) => { r.innerHTML = rotInner(); });
        return;
      }
      $$(".rot").forEach((r) => {
        const s = [...r.children];
        if (s.length < 2) return;
        const cur = Math.max(0, s.findIndex((x) => x.classList.contains("on")));
        const nxt = (cur + 1) % s.length;
        s.forEach((x) => x !== s[cur] && x !== s[nxt] && x.classList.remove("on"));
        s[cur].classList.remove("on"); s[cur].classList.add("out");
        s[nxt].classList.remove("out"); s[nxt].classList.add("on");
        const prev = s[cur]; setTimeout(() => prev.classList.remove("out"), 750);
      });
    }, 2400);
  }

  /* ---------- Drawer ---------- */
  const drawer = $("#drawer"), ov = $("#ov");
  const openDrawer = (p) => {
    const C = CATEGORIES[p.cat];
    const warranty = p.cat === "cp" ? "10 yrs body" : p.cat === "vanity" ? "5 yrs" : "3 yrs LED";
    drawer.innerHTML = `
      <div class="drawer__im"><img decoding="async" src="${pic(p.img, p.image, 1400)}" alt="${esc(p.series + " " + p.name)}"></div>
      <div class="drawer__b">
        <button class="x" data-dclose aria-label="Close">${I.close}</button>
        <span class="tag">${esc(C?.short || "")} · ${esc(p.code || "")}</span>
        <h2 class="h2" style="font-size:clamp(32px,3.6vw,52px)">${esc(p.series || "")}<br>${esc(p.name)}</h2>
        <div class="sw">${(p.finishes || []).map((f) => `<span><i style="background:${SW[f] || "#ccc"}"></i>${esc(f)}</span>`).join("")}</div>
        <div class="facts">
          <div><small>Size</small>${esc(p.size || "—")}</div>
          <div><small>${p.type ? "Type" : "Material"}</small>${esc(p.type || p.material || "—")}</div>
          <div><small>Warranty</small>${warranty}</div>
          <div><small>Code</small>${esc(p.code || "—")}</div>
        </div>
        ${p.desc ? `<p style="color:var(--grey);margin-top:18px">${esc(p.desc)}</p>` : ""}
        <div class="pills">${(p.features || []).map((f) => `<span>${esc(f)}</span>`).join("")}</div>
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

  /* Popup morphs out of the floating Enquire button and shrinks back into it.
     The box starts as a white circle sitting on the button, grows into the form,
     and on close folds back into that same circle. */
  const eqBox = $(".modal__box", modal), eqFab = $("#fab .fab__msg");
  let eqAnims = [], eqGuard = 0;
  const stopEqAnims = () => { clearTimeout(eqGuard); eqAnims.forEach((a) => { a.onfinish = null; a.cancel(); }); eqAnims = []; };
  const fabMorph = () => {
    const b = eqBox.getBoundingClientRect(), f = eqFab.getBoundingClientRect();
    if (!b.width || !f.width) return null;
    const dx = f.left + f.width / 2 - (b.left + b.width / 2), dy = f.top + f.height / 2 - (b.top + b.height / 2);
    return `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${(f.width / b.width).toFixed(4)}, ${(f.height / b.height).toFixed(4)})`;
  };
  const kids = () => [...eqBox.children];
  const animateOpen = () => {
    stopEqAnims();
    const from = reduce ? null : fabMorph();
    if (!from) return;
    const r = getComputedStyle(eqBox).borderRadius;
    eqAnims.push(eqBox.animate([
      { transform: from, borderRadius: "50%", boxShadow: "0 6px 20px -6px rgba(0,0,0,.28)" },
      { transform: "none", borderRadius: r, boxShadow: "0 40px 90px -30px rgba(0,0,0,.45)" },
    ], { duration: 900, easing: "cubic-bezier(.6,0,.15,1)" }));
    kids().forEach((k) => eqAnims.push(k.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], { duration: 900, easing: "ease-out" })));
  };
  const animateClose = (done) => {
    stopEqAnims();
    const to = reduce ? null : fabMorph();
    if (!to) return done();
    const r = getComputedStyle(eqBox).borderRadius;
    const a = eqBox.animate([
      { transform: "none", borderRadius: r },
      { transform: to, borderRadius: "50%" },
    ], { duration: 640, easing: "cubic-bezier(.7,0,.25,1)", fill: "forwards" });
    kids().forEach((k) => eqAnims.push(k.animate([{ opacity: 1 }, { opacity: 0, offset: 0.35 }, { opacity: 0 }], { duration: 640, fill: "forwards" })));
    eqAnims.push(a);
    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      done();
      stopEqAnims();
      eqFab.animate([{ transform: "scale(1)" }, { transform: "scale(1.22)" }, { transform: "scale(1)" }], { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" });
    };
    a.onfinish = end;
    // Safety net: background tabs pause animations, so never leave the popup half-closed
    eqGuard = setTimeout(end, 900);
  };

  let eqSeen = false, eqProduct = "";
  const openModal = (prod) => {
    closeDrawer(); closeSearch();
    $("[data-wrap]", modal).classList.remove("sent");
    eqProduct = prod || "";
    if (prod) eqMsg.value = `I'd like the price and availability of ${prod}.`;
    modal.classList.remove("closing");
    modal.classList.add("open"); lock();
    animateOpen();
    eqSeen = true;
    try { sessionStorage.setItem("ariuss-eq", "1"); } catch (e) {}
  };
  const closeModal = () => {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.classList.add("closing");
    unlock();
    animateClose(() => modal.classList.remove("closing"));
  };

  $(".eqf").addEventListener("reset", () => setTimeout(() => { fillCities(); eqCode.dispatchEvent(new Event("change")); }, 0));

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
    const so2 = e.target.closest("[data-sopen]");
    if (so2) openSearch(so2.dataset.sopen || "");
    const h = e.target.closest(".hot");
    $$(".hot.show").forEach((x) => x !== h && x.classList.remove("show"));
    if (h) h.classList.toggle("show");
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); closeModal(); if (mnav.classList.contains("open")) { mnav.classList.remove("open"); unlock(); } } });

  /* ---------- Forms ----------
     Leads go to the Ariuss API (ariuss-backend) when CONFIG.apiBase is set, and show up in the admin panel.
     Without it the form shows an error instead of a false "Thank you". */
  const submitLead = async (data, name) => {
    const { consent, ...body } = data;
    body.source = ["contact", "franchise"].includes(name) ? name : "enquiry";
    body.page = location.pathname;
    if (name === "enquiry" && eqProduct) body.product = eqProduct;
    // never show "Thank you" for a form that wasn't saved anywhere
    if (!CONFIG.apiBase) { console.error("[Ariuss] CONFIG.apiBase isn't set, so this form can't be saved:", body); throw new Error("No API"); }
    const res = await fetch(`${CONFIG.apiBase.replace(/\/$/, "")}/api/public/leads`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not send");
  };
  $$("form.form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let ok = true;
      $$("input, select, textarea", form).forEach((el) => { const v = el.checkValidity(); el.closest(".f, .eq__check")?.classList.toggle("bad", !v); if (!v) ok = false; });
      if (!ok) return $(".bad input, .bad select, .bad textarea", form)?.focus();
      const b = $("button[type=submit]", form); b.disabled = true;
      try { await submitLead(Object.fromEntries(new FormData(form)), form.dataset.name || "quote"); }
      catch (err) { b.disabled = false; return alert(`Sorry, that didn't go through. Please try again or call us on ${CONFIG.phone}.`); }
      b.disabled = false; form.reset();
      form.closest("[data-wrap]")?.classList.add("sent");
    });
    const clearBad = (e) => { if (e.target.checkValidity()) e.target.closest(".f, .eq__check")?.classList.remove("bad"); };
    form.addEventListener("input", clearBad); form.addEventListener("change", clearBad);
  });

  initSelects();
}

/* Shared product search (also used by the Products page) */
const SYN = {
  cp: "cp fittings tap taps bathroom fittings brass",
  vanity: "vanity vanities cabinet basin wash basin sink storage bathroom furniture",
  mirror: "mirror mirrors led light lights cabinet smart",
};
const hayOf = (p) => [p.series, p.name, p.code, p.type, p.material, p.size, ...(p.finishes || []), ...(p.features || []), CATEGORIES[p.cat]?.name, SYN[p.cat]].join(" ").toLowerCase();
const tokensOf = (q) => q.toLowerCase().trim().split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/(es|s)$/, "") : w));
export function searchProducts(q) {
  const t = tokensOf(q);
  return t.length ? PRODUCTS.filter((p) => { const h = hayOf(p); return t.every((w) => h.includes(w)); }) : [];
}
