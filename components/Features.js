/* "Why Ariuss" band on the home page: four strengths, each with a line icon. */
const ic = { viewBox: "0 0 64 64", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const Waterproof = () => (
  <svg {...ic}>
    {/* shield with a drop and splashes */}
    <path d="M32 8l18 6v14c0 12-7.6 21.6-18 26-10.4-4.4-18-14-18-26V14l18-6z" />
    <path d="M32 21s-7 7.6-7 12.4a7 7 0 0014 0C39 28.6 32 21 32 21z" />
    <path d="M28.8 34.6a3.4 3.4 0 003.2 2.6" />
    <path d="M9 9l2.5 2.5M55 9l-2.5 2.5M6 22h3M58 22h-3" />
  </svg>
);

const SoftClose = () => (
  <svg {...ic}>
    {/* vanity with two drawers, the lower one easing shut */}
    <rect x="10" y="14" width="44" height="34" rx="2" />
    <path d="M10 31h44" />
    <path d="M28 22.5h8M28 39.5h8" />
    <path d="M16 54v-6M48 54v-6" />
    <path d="M58 37c2 1.6 2 4.4 0 6M61 34.5c3.4 3 3.4 8 0 11" />
    <path d="M32 6v4M26 7l1.5 3M38 7l-1.5 3" />
  </svg>
);

const Brass = () => (
  <svg {...ic}>
    {/* basin mixer with a falling drop and a sparkle for the finish */}
    <path d="M14 56h22" />
    <path d="M19 56V30a6 6 0 016-6h4" />
    <path d="M29 24h10a8 8 0 018 8v3" />
    <path d="M44 35h6" />
    <path d="M23 24v-6h10" />
    <path d="M47 42s-2.6 3-2.6 5a2.6 2.6 0 005.2 0c0-2-2.6-5-2.6-5z" />
    <path d="M52 10v6M49 13h6M40 6v3M38.5 7.5h3" />
  </svg>
);

const AntiFog = () => (
  <svg {...ic}>
    {/* round LED mirror with a light ring, glow and a touch button */}
    <circle cx="32" cy="30" r="18" />
    <circle cx="32" cy="30" r="13.5" strokeDasharray="2.2 3.2" />
    <path d="M25 24.5c1.6-2 4-3.3 6.6-3.5" />
    <path d="M32 4.5v3M32 52.5v3M6.5 30h3M54.5 30h3M14 12l2 2M50 12l-2 2M14 48l2-2M50 48l-2-2" />
    <circle cx="32" cy="42" r="1.6" />
    <path d="M26 59h12" />
  </svg>
);

const FEATURES = [
  { Icon: Waterproof, title: "Built for Water", text: "Sealed PVC and HDHMR bodies that shrug off splashes, steam and the monsoon, year after year." },
  { Icon: SoftClose, title: "Soft-Close Comfort", text: "Damped hinges and drawer runners that close gently and silently, every single time." },
  { Icon: Brass, title: "Solid Brass Fittings", text: "Lead-free brass taps and showers with finishes that resist scale, rust and daily wear." },
  { Icon: AntiFog, title: "Anti-Fog LED Mirrors", text: "Touch-controlled lighting and a built-in demister keep the glass clear after a hot shower." },
];

export default function Features() {
  return (
    <section className="feats dark on-dark" aria-label="Why Ariuss">
      <div className="px feats__in">
        {FEATURES.map(({ Icon, title, text }, i) => (
          <div key={title} className={`feat fx${i ? ` d${i}` : ""}`}>
            <span className="feat__ic"><Icon /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
