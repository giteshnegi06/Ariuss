/* ---------- Custom dropdowns ----------
   Replaces the browser's default dropdown with a list styled like the site.
   The real <select> stays in the form (visually hidden), so validation,
   FormData, reset and existing `change` handlers keep working.
   Markup it expects (built here if missing):
     <div class="cs"><select class="cs__native">…</select>
       <button type="button" class="cs__btn"><span class="cs__v"></span><svg/></button></div> */
const CHEV = '<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1 1l5 5 5-5"/></svg>';
const FILTER_AT = 10; // lists longer than this get a type-to-filter box
let current = null;

const escHTML = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function enhance(sel) {
  if (sel._cs) return;
  let wrap = sel.parentElement;
  if (!wrap.classList.contains("cs")) {
    wrap = document.createElement("div");
    wrap.className = "cs";
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
  }
  sel.classList.add("cs__native");
  sel.tabIndex = -1;
  sel.setAttribute("aria-hidden", "true");
  let btn = wrap.querySelector(".cs__btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cs__btn";
    btn.innerHTML = `<span class="cs__v"></span>${CHEV}`;
    wrap.appendChild(btn);
  }
  btn.setAttribute("aria-haspopup", "listbox");
  btn.setAttribute("aria-expanded", "false");
  const val = btn.querySelector(".cs__v");
  const label = sel.getAttribute("aria-label") || sel.name || "Select";

  const list = document.createElement("div");
  list.className = "cs__list";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", label);
  list.setAttribute("data-lenis-prevent", "");
  document.body.appendChild(list);

  let items = [], active = -1, q = null, raf = 0;
  const isPh = (o) => o && o.value === "" && o.index === 0;

  const build = () => {
    const opts = [...sel.options];
    const parts = [];
    if (opts.filter((o) => !isPh(o)).length > FILTER_AT) parts.push(`<input class="cs__q" type="text" placeholder="Type to search…" aria-label="Filter ${escHTML(label)}" autocomplete="off">`);
    const row = (o) => `<div class="cs__o" role="option" data-i="${o.index}">${escHTML(o.text)}</div>`;
    for (const el of sel.children) {
      if (el.tagName === "OPTGROUP") {
        parts.push(`<div class="cs__g" data-g>${escHTML(el.label)}</div>`);
        for (const o of el.children) parts.push(row(o));
      } else if (!isPh(el)) parts.push(row(el));
    }
    parts.push(`<div class="cs__none" hidden>No matches</div>`);
    list.innerHTML = parts.join("");
    q = list.querySelector(".cs__q");
    items = [...list.querySelectorAll(".cs__o")];
    q?.addEventListener("input", filter);
    q?.addEventListener("keydown", keys);
    sync();
  };

  const sync = () => {
    const o = sel.options[sel.selectedIndex];
    val.textContent = o ? o.text : "";
    btn.classList.toggle("is-ph", !o || isPh(o));
    btn.setAttribute("aria-label", `${label}: ${o && !isPh(o) ? o.text : "not selected"}`);
    items.forEach((it) => it.setAttribute("aria-selected", String(+it.dataset.i === sel.selectedIndex)));
  };

  const visible = () => items.filter((it) => !it.hidden);
  const setActive = (it) => {
    items.forEach((x) => x.classList.remove("act"));
    active = it ? items.indexOf(it) : -1;
    if (it) { it.classList.add("act"); it.scrollIntoView({ block: "nearest" }); }
  };
  const move = (d) => {
    const v = visible();
    if (!v.length) return;
    const k = v.indexOf(items[active]);
    setActive(v[Math.max(0, Math.min(v.length - 1, k < 0 ? (d > 0 ? 0 : v.length - 1) : k + d))]);
  };

  function filter() {
    const t = q.value.trim().toLowerCase();
    items.forEach((it) => (it.hidden = t && !it.textContent.toLowerCase().includes(t)));
    list.querySelectorAll("[data-g]").forEach((g) => {
      let n = g.nextElementSibling, any = false;
      while (n && n.classList.contains("cs__o")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
      g.hidden = !any;
    });
    list.querySelector(".cs__none").hidden = visible().length > 0;
    setActive(visible()[0]);
  }

  const place = () => {
    const r = btn.getBoundingClientRect();
    const below = innerHeight - r.bottom - 12, above = r.top - 12;
    const want = Math.min(list.scrollHeight, 320);
    const up = below < want && above > below;
    list.classList.toggle("up", up);
    list.style.left = `${Math.round(Math.min(r.left, innerWidth - Math.max(r.width, 140) - 8))}px`;
    list.style.width = `${Math.round(Math.max(r.width, 140))}px`;
    list.style.maxHeight = `${Math.round(Math.max(140, Math.min(320, up ? above : below)))}px`;
    if (up) { list.style.top = ""; list.style.bottom = `${Math.round(innerHeight - r.top + 6)}px`; }
    else { list.style.bottom = ""; list.style.top = `${Math.round(r.bottom + 6)}px`; }
  };
  const follow = () => { place(); raf = requestAnimationFrame(follow); };

  const open = () => {
    if (current && current !== api) current.close();
    current = api;
    if (q) { q.value = ""; filter(); }
    wrap.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    place();
    list.classList.add("open");
    setActive(items.find((it) => +it.dataset.i === sel.selectedIndex) || visible()[0]);
    raf = requestAnimationFrame(follow);
    if (q) setTimeout(() => q.focus({ preventScroll: true }), 30);
  };
  const close = (focus) => {
    if (!wrap.classList.contains("open")) return;
    cancelAnimationFrame(raf);
    wrap.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    list.classList.remove("open");
    if (current === api) current = null;
    if (focus) btn.focus({ preventScroll: true });
  };
  const choose = (it) => {
    if (!it) return;
    const i = +it.dataset.i;
    if (sel.selectedIndex !== i) {
      sel.selectedIndex = i;
      sel.dispatchEvent(new Event("input", { bubbles: true }));
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    sync();
    close(true);
  };

  function keys(e) {
    const isOpen = wrap.classList.contains("open");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) return open();
      move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" || (e.key === " " && e.target === btn)) {
      e.preventDefault();
      isOpen ? choose(items[active]) : open();
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault(); e.stopPropagation();
      close(true);
    } else if (e.key === "Tab" && isOpen) {
      close(false);
    } else if (e.target === btn && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      // type-ahead: jump to the first option starting with the typed letter
      if (!isOpen) open();
      const k = e.key.toLowerCase();
      const v = visible(), start = v.indexOf(items[active]);
      const hit = [...v.slice(start + 1), ...v.slice(0, start + 1)].find((it) => it.textContent.trim().toLowerCase().startsWith(k));
      if (hit) setActive(hit);
    }
  }

  btn.addEventListener("click", () => (wrap.classList.contains("open") ? close(false) : open()));
  btn.addEventListener("keydown", keys);
  list.addEventListener("mousedown", (e) => { if (!e.target.closest(".cs__q")) e.preventDefault(); });
  list.addEventListener("click", (e) => choose(e.target.closest(".cs__o")));
  list.addEventListener("mousemove", (e) => { const it = e.target.closest(".cs__o"); if (it && items[active] !== it) setActive(it); });

  // Keep the custom UI in step with the real <select>, however it changes
  new MutationObserver(build).observe(sel, { childList: true, subtree: true, characterData: true });
  const proto = HTMLSelectElement.prototype;
  for (const k of ["value", "selectedIndex"]) {
    const d = Object.getOwnPropertyDescriptor(proto, k);
    Object.defineProperty(sel, k, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); sync(); } });
  }
  sel.addEventListener("change", sync);
  sel.form?.addEventListener("reset", () => setTimeout(sync, 0));
  sel.addEventListener("focus", () => btn.focus()); // e.g. focusing the first invalid field

  const api = { open, close, sync, build };
  sel._cs = api;
  build();
}

let globalBound = false;
export function initSelects(root = document) {
  root.querySelectorAll("select").forEach(enhance);
  if (globalBound) return;
  globalBound = true;
  document.addEventListener("pointerdown", (e) => {
    if (current && !e.target.closest(".cs.open, .cs__list.open")) current.close(false);
  }, true);
  addEventListener("resize", () => current?.close(false));
}
