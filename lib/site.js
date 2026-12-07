import { CONFIG } from "./data";

export const tel = () => "tel:" + String(CONFIG.phone || "").replace(/\s/g, "");
export const wa = (t) => `https://wa.me/${CONFIG.whatsapp}${t ? "?text=" + encodeURIComponent(t) : ""}`;
export const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Rotating placeholder words (search bar + search overlay)
export const WORDS = ["basin mixers", "rain showers", "wall-hung vanities", "LED mirror cabinets", "matte black taps", "PVC vanities", "smart mirrors"];
export const POPULAR = ["Basin mixer", "Rain shower", "Wall-hung vanity", "LED mirror", "Matte black", "PVC", "HDHMR", "Smart"];

// Product card label: drop trailing size from the name ("Wall-Hung Vanity 24\"" → "Wall-Hung Vanity")
export const shortName = (p) => p.name.replace(/\s*[·Ø]?\s*[\d.]+.*$/, "") || p.name;
