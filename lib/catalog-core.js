/* The live catalogue (from the admin, via the API) poured into the same objects the site already
   uses — CONFIG, CATEGORIES, PRODUCTS from lib/data.js, plus LIVE for the home hero.
   They are updated in place, so every component and the search/drawer runtime see the new data.
   Used on the server (lib/catalog.js) and in the browser (components/CatalogSync.js). */
import { CONFIG, CATEGORIES, PRODUCTS, IMG, U } from "./data";
import { WORDS, POPULAR } from "./site";

const lines = (v) => String(v || "").split("\n").map((x) => x.trim()).filter(Boolean);

/* Home hero, built-in until the API answers. */
export const LIVE = {
  version: 0,
  heroTitle: "Crafted to last.",
  words: WORDS,     // rotating "Search for …" words (Admin → Site → Search bar)
  popular: POPULAR, // Popular chips in the search overlay
  INSPIRATION: [ // home page gallery (Admin → Site → Home hero → Inspiration)
    { img: "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=1400&q=72", alt: "" },
    { img: "https://images.unsplash.com/photo-1600488999585-e4364713b90a?auto=format&fit=crop&w=900&q=72", alt: "" },
    { img: "https://images.unsplash.com/photo-1576698483491-8c43f0862543?auto=format&fit=crop&w=900&q=72", alt: "" },
    { img: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=72", alt: "" },
    { img: "https://images.unsplash.com/photo-1625578324458-a106197ff141?auto=format&fit=crop&w=900&q=72", alt: "" },
  ],
  HERO: [
    { video: "https://assets.mixkit.co/videos/22091/22091-720.mp4", poster: "https://images.unsplash.com/photo-1595514535415-dae8580c416c?auto=format&fit=crop&w=2200&q=75", alt: "Modern white basin with waterfall tap on a wooden vanity top" },
    { video: "https://assets.mixkit.co/videos/15735/15735-720.mp4", poster: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=2200&q=75", alt: "Washing hands at a clean white wall-mounted basin" },
    { video: "https://assets.mixkit.co/videos/51178/51178-720.mp4", poster: "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=2200&q=75", alt: "Bathroom mirror with tiled wall" },
  ],
};

/* Best image URL for a box about `w` px wide: uploaded photos come in several widths;
   Unsplash URLs take a w= parameter. */
export function pic(url, image, w = 900) {
  const set = image && image.srcset;
  if (set) {
    const sizes = Object.keys(set).map(Number).sort((a, b) => a - b);
    return set[sizes.find((s) => s >= w) || sizes[sizes.length - 1]];
  }
  return String(url || "").replace(/([?&])w=\d+/, `$1w=${w}`);
}

const PLACEHOLDER = U(IMG.heroDark, 1100);

/* The catalogue currently applied, in the API's shape (sent to the browser so it matches the server). */
export const snapshot = () => ({ version: LIVE.version, CONFIG: { ...CONFIG }, CATEGORIES: { ...CATEGORIES }, PRODUCTS: [...PRODUCTS], HERO: LIVE.HERO, heroTitle: LIVE.heroTitle, INSPIRATION: LIVE.INSPIRATION });

export function applyCatalog(d) {
  if (!d || !d.CATEGORIES || !Array.isArray(d.PRODUCTS)) return false;
  if (d.version && d.version === LIVE.version) return true; // already applied
  const apiBase = CONFIG.apiBase;
  Object.assign(CONFIG, d.CONFIG || {}, { apiBase });
  for (const k of Object.keys(CATEGORIES)) delete CATEGORIES[k];
  for (const [k, c] of Object.entries(d.CATEGORIES)) {
    CATEGORIES[k] = {
      ...c, key: k, short: c.short || c.name, specs: c.specs || [], options: c.options || [],
      filterKey: c.filterKey || "type", filterLabel: c.filterLabel || "Type",
      hero: c.hero || c.tile || PLACEHOLDER, tile: c.tile || c.hero || PLACEHOLDER,
    };
  }
  PRODUCTS.splice(0, PRODUCTS.length, ...d.PRODUCTS
    .filter((p) => CATEGORIES[p.cat])
    .map((p) => ({ badge: "", features: [], finishes: [], series: "", desc: "", ...p, img: p.img || PLACEHOLDER })));
  if (d.heroTitle) LIVE.heroTitle = d.heroTitle;
  LIVE.words = lines(CONFIG.searchWords).length ? lines(CONFIG.searchWords) : WORDS;
  LIVE.popular = lines(CONFIG.searchPopular).length ? lines(CONFIG.searchPopular) : POPULAR;
  const hero = (d.HERO || []).filter((s) => s.video || s.poster);
  if (hero.length) LIVE.HERO = hero;
  if (Array.isArray(d.INSPIRATION)) LIVE.INSPIRATION = d.INSPIRATION.filter((x) => x.img);
  LIVE.version = d.version || Date.now();
  return true;
}
