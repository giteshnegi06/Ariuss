/* =========================================================
   ARIUSS — site configuration & product catalogue
   Edit this one file to change contact details, categories
   and products. Images: replace the `img` values with your own
   product photo paths (e.g. "assets/img/vanity-nova-24.jpg").
   ========================================================= */

const DATA = (function () {
  // ---- Business details (REPLACE placeholders before launch) ----
  const CONFIG = {
    brand: "Ariuss",
    phone: "+91 98765 43210",          // placeholder
    whatsapp: "919876543210",           // placeholder, digits only with country code
    email: "info@ariuss.in",            // placeholder
    dealerEmail: "franchise@ariuss.in", // placeholder
    address: "Industrial Area, Bathinda, Punjab 151001", // placeholder
    hours: "Mon – Sat · 10:00 – 19:00",
    instagram: "#", facebook: "#", youtube: "#", linkedin: "#",
    // Ariuss API (ariuss-backend). Website forms post leads here, and they show up in the admin panel.
    // Set NEXT_PUBLIC_API_URL (in .env.local, or in Vercel → Settings → Environment Variables) to the API's address,
    // e.g. https://api.ariuss.in. Not set: on this computer the local API (port 4000) is used; elsewhere forms are off.
    apiBase: process.env.NEXT_PUBLIC_API_URL
      || (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(typeof location !== "undefined" ? location.hostname : "") ? "http://localhost:4000" : ""),
  };

  // Unsplash helper for the prototype imagery. fp = [x, y, zoom] focal point for varied crops.
  const U = (id, w = 1200, fp) => {
    let u = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
    if (fp) u += `&crop=focalpoint&fp-x=${fp[0]}&fp-y=${fp[1]}&fp-z=${fp[2]}`;
    return u;
  };

  const IMG = {
    heroDark: "1600566752355-35792bedcfea",
    vanityWood: "1595514535415-dae8580c416c",
    vanityWall: "1595515106969-1ce29566ff1c",
    vanityOak: "1600488999585-e4364713b90a",
    vanityClassic: "1584622650111-993a426fbf0a",
    marbleGold: "1564540583246-934409427776",
    marbleRound: "1576698483491-8c43f0862543",
    chromeTap: "1523413651479-597eb2da0ad6",
    blackTap: "1603825491103-bd638b1873b0",
    whiteBasin: "1629079447777-1e605162dc8d",
    mirrorCab: "1552321554-5fefe8c9ef14",
    mirrorSlat: "1631889993959-41b4e9c6e3c5",
    stoneTub: "1507652313519-d4e9174996dd",
    whiteTub: "1620626011761-996317b8d101",
    copperTub: "1625578324458-a106197ff141",
    showroom: "1622372738946-62e02505feb3",
  };

  const CATEGORIES = {
    cp: {
      key: "cp",
      name: "CP Fittings",
      short: "CP Fittings",
      tagline: "Precision-engineered faucets, showers & accessories.",
      intro:
        "Solid brass bodies, ceramic cartridges and a multi-layer chrome finish that stays brilliant for years. Every Ariuss CP fitting is pressure-tested before it leaves our facility.",
      hero: U(IMG.chromeTap, 2000),
      tile: U(IMG.blackTap, 1100),
      specs: [["Solid brass", "Lead-free body"], ["500,000", "Cartridge cycles tested"], ["3 finishes", "Chrome · Black · Gold"]],
      filterKey: "type",
      filterLabel: "Type",
    },
    vanity: {
      key: "vanity",
      name: "Bathroom Vanities",
      short: "Vanities",
      tagline: "Waterproof vanities in PVC, engineered wood & HDHMR.",
      intro:
        "Moisture-proof carcasses, soft-close hardware and integrated basins — designed for Indian bathrooms where water, humidity and daily use are a given.",
      hero: U(IMG.vanityWood, 2000),
      tile: U(IMG.vanityWood, 1100, [0.5, 0.62, 1.15]),
      specs: [["100%", "Waterproof PVC options"], ["Soft-close", "Hinges & drawer runners"], ["18\"–48\"", "Sizes for every space"]],
      filterKey: "material",
      filterLabel: "Material",
    },
    mirror: {
      key: "mirror",
      name: "Mirror Cabinets",
      short: "Mirror Cabinets",
      tagline: "LED mirror cabinets with anti-fog & smart touch.",
      intro:
        "Concealed storage behind copper-free silver mirrors, with warm-to-cool LED lighting, defoggers and touch sensors that make every morning calmer.",
      hero: U(IMG.mirrorSlat, 2000),
      tile: U(IMG.mirrorCab, 1100, [0.55, 0.38, 1.25]),
      specs: [["3-tone", "Warm · Neutral · Cool LED"], ["Anti-fog", "Heated defogger pad"], ["IP44", "Splash-rated electricals"]],
      filterKey: "material",
      filterLabel: "Body",
    },
  };

  const SW = { Chrome: "#d9dadc", "Matte Black": "#1b1b1b", "Brushed Gold": "#c7a46a", Walnut: "#6b4a33", "Ivory Gloss": "#f1ece2", Oak: "#b8946a", Charcoal: "#3a3a3a", "Natural Teak": "#9b6b42", White: "#f7f7f5", "Fluted Oak": "#c19b70", Sage: "#9aa58f", Silver: "#c9ccd0", Black: "#1b1b1b" };

  const P = (o) => Object.assign({ badge: "", features: [] }, o);

  const PRODUCTS = [
    // ---------------- CP FITTINGS ----------------
    P({ id: "arc-101", cat: "cp", series: "Aria", name: "Single-Lever Basin Mixer", code: "ARC-101", type: "Faucets", finishes: ["Chrome", "Matte Black", "Brushed Gold"], size: "Spout 120 mm", img: U(IMG.chromeTap, 900, [0.62, 0.42, 1.6]), badge: "Bestseller", features: ["Ceramic disc cartridge", "Aerated flow", "Flexible hoses included"], desc: "A soft-edged lever and slim cylindrical body — the everyday mixer, refined." }),
    P({ id: "arc-102", cat: "cp", series: "Aria", name: "Tall Basin Mixer", code: "ARC-102", type: "Faucets", finishes: ["Chrome", "Matte Black"], size: "Height 310 mm", img: U(IMG.marbleRound, 900, [0.5, 0.62, 1.4]), features: ["For counter-top basins", "Ceramic cartridge", "Quick-fix installation"], desc: "Extra height for vessel and counter-top basins, with a perfectly balanced lever." }),
    P({ id: "arc-205", cat: "cp", series: "Vertex", name: "Wall-Mounted Basin Mixer", code: "ARC-205", type: "Faucets", finishes: ["Matte Black", "Chrome"], size: "Spout 200 mm", img: U(IMG.blackTap, 900, [0.62, 0.55, 1.3]), badge: "New", features: ["Concealed body", "Architectural profile", "Wall-plate included"], desc: "A concealed-body spout that keeps the counter clear and the look architectural." }),
    P({ id: "arc-140", cat: "cp", series: "Vertex", name: "Pillar Cock", code: "ARC-140", type: "Faucets", finishes: ["Brushed Gold", "Chrome"], size: "Spout 110 mm", img: U(IMG.marbleGold, 900, [0.72, 0.62, 2.2]), features: ["Quarter-turn handle", "Brass body", "Aerator"], desc: "Warm brushed-gold detailing in a quarter-turn pillar cock." }),
    P({ id: "arc-310", cat: "cp", series: "Orbit", name: "Overhead Rain Shower 250 mm", code: "ARC-310", type: "Showers", finishes: ["Chrome", "Matte Black"], size: "Ø 250 mm", img: U(IMG.heroDark, 900, [0.35, 0.4, 1.6]), features: ["Anti-lime silicone nozzles", "Ultra-slim 8 mm plate", "Swivel ball joint"], desc: "An ultra-slim plate with self-cleaning nozzles for a wide, even rainfall." }),
    P({ id: "arc-320", cat: "cp", series: "Solace", name: "Thermostatic Shower Set", code: "ARC-320", type: "Showers", finishes: ["Chrome"], size: "Riser 1000 mm", img: U(IMG.mirrorSlat, 900, [0.3, 0.5, 1.5]), badge: "Premium", features: ["38°C safety stop", "3-function hand shower", "Adjustable riser"], desc: "Set your temperature once — the thermostat holds it steady, every time." }),
    P({ id: "arc-330", cat: "cp", series: "Lumen", name: "Concealed Diverter 3-Way", code: "ARC-330", type: "Showers", finishes: ["Chrome", "Matte Black", "Brushed Gold"], size: "Plate 180 × 180 mm", img: U(IMG.whiteBasin, 900, [0.62, 0.42, 1.7]), features: ["High-flow body", "Universal concealed box", "Square trim"], desc: "One elegant plate to control the rain shower, hand shower and spout." }),
    P({ id: "arc-410", cat: "cp", series: "Orbit", name: "Health Faucet Set", code: "ARC-410", type: "Accessories", finishes: ["Chrome", "Matte Black"], size: "Hose 1.2 m", img: U(IMG.whiteTub, 900, [0.7, 0.5, 1.6]), features: ["ABS body, brass connector", "Stainless-steel hose", "Wall hook"], desc: "Durable, comfortable and finished to match the rest of the Orbit family." }),
    P({ id: "arc-500", cat: "cp", series: "Aria", name: "Bath Accessory Set · 5 pc", code: "ARC-500", type: "Accessories", finishes: ["Chrome", "Brushed Gold"], size: "5 pieces", img: U(IMG.stoneTub, 900, [0.55, 0.62, 1.4]), features: ["Towel rail, ring & hook", "Soap dish & tumbler", "Concealed fixing"], desc: "Towel rail, ring, robe hook, soap dish and tumbler — a complete, coordinated set." }),

    // ---------------- VANITIES ----------------
    P({ id: "avn-124", cat: "vanity", series: "Nova", name: "Wall-Hung Vanity 24\"", code: "AVN-124", material: "PVC", finishes: ["Walnut", "White"], size: "600 × 460 × 480 mm", img: U(IMG.vanityWood, 900, [0.5, 0.62, 1.3]), badge: "Bestseller", features: ["100% waterproof PVC", "Ceramic basin included", "Soft-close drawer"], desc: "A floating vanity with a single deep drawer and an integrated ceramic basin." }),
    P({ id: "avn-130", cat: "vanity", series: "Nova", name: "Wall-Hung Vanity 30\"", code: "AVN-130", material: "PVC", finishes: ["Ivory Gloss", "Walnut"], size: "760 × 460 × 500 mm", img: U(IMG.vanityWall, 900, [0.62, 0.62, 1.2]), features: ["100% waterproof PVC", "Open niche + drawer", "Termite-proof"], desc: "Open niche for towels, soft-close drawer for everything else." }),
    P({ id: "avt-236", cat: "vanity", series: "Terra", name: "Floor-Standing Vanity 36\"", code: "AVT-236", material: "HDHMR", finishes: ["Oak", "Charcoal"], size: "910 × 500 × 850 mm", img: U(IMG.vanityOak, 900, [0.45, 0.65, 1.3]), badge: "New", features: ["HDHMR moisture-resistant core", "Quartz-look top", "Adjustable legs"], desc: "Full-height storage with a quartz-look top and Shaker-inspired doors." }),
    P({ id: "avl-348", cat: "vanity", series: "Linea", name: "Double-Basin Vanity 48\"", code: "AVL-348", material: "HDHMR", finishes: ["Charcoal", "Oak"], size: "1220 × 500 × 520 mm", img: U(IMG.marbleGold, 900, [0.5, 0.72, 1.15]), badge: "Premium", features: ["Twin basins", "4 soft-close drawers", "Anti-scratch laminate"], desc: "Space for two, with matched drawers and twin basins for shared bathrooms." }),
    P({ id: "avs-430", cat: "vanity", series: "Strata", name: "Open-Shelf Vanity 30\"", code: "AVS-430", material: "Engineered Wood", finishes: ["Natural Teak"], size: "760 × 480 × 520 mm", img: U(IMG.vanityWall, 900, [0.55, 0.75, 1.6]), features: ["Moisture-sealed edges", "Open lower shelf", "Vessel basin ready"], desc: "A warm teak finish with an airy open shelf — designed for vessel basins." }),
    P({ id: "ava-118", cat: "vanity", series: "Aura", name: "Compact Vanity 18\"", code: "AVA-118", material: "PVC", finishes: ["White", "Sage"], size: "460 × 360 × 450 mm", img: U(IMG.vanityClassic, 900, [0.72, 0.62, 1.6]), features: ["Ideal for powder rooms", "Waterproof PVC", "Single door"], desc: "Small footprint, full function — for powder rooms and compact apartments." }),
    P({ id: "avl-342", cat: "vanity", series: "Linea", name: "Fluted Console Vanity 42\"", code: "AVL-342", material: "Engineered Wood", finishes: ["Fluted Oak", "Charcoal"], size: "1070 × 480 × 500 mm", img: U(IMG.vanityWood, 900, [0.5, 0.75, 1.8]), features: ["Fluted front panels", "Hidden handle profile", "Push-to-open"], desc: "Fluted fronts and a handleless profile for a quiet, tactile statement." }),
    P({ id: "avt-224", cat: "vanity", series: "Terra", name: "Slim Vanity 24\"", code: "AVT-224", material: "HDHMR", finishes: ["Sage", "White"], size: "600 × 380 × 820 mm", img: U(IMG.vanityOak, 900, [0.3, 0.7, 1.7]), features: ["Slim 380 mm depth", "Floor-standing", "Soft-close doors"], desc: "Just 380 mm deep — full storage for narrow bathrooms." }),

    // ---------------- MIRROR CABINETS ----------------
    P({ id: "amh-2430", cat: "mirror", series: "Halo", name: "LED Mirror Cabinet 24 × 30\"", code: "AMH-2430", material: "PVC", finishes: ["White"], size: "600 × 760 × 140 mm", img: U(IMG.mirrorCab, 900, [0.86, 0.36, 1.7]), badge: "Bestseller", features: ["Anti-fog", "Touch sensor", "3-tone LED"], desc: "Single-door mirror cabinet with a soft LED halo and three adjustable shelves." }),
    P({ id: "amh-3030", cat: "mirror", series: "Halo", name: "LED Mirror Cabinet 30 × 30\"", code: "AMH-3030", material: "PVC", finishes: ["White", "Black"], size: "760 × 760 × 140 mm", img: U(IMG.mirrorSlat, 900, [0.7, 0.42, 1.5]), features: ["Two doors", "Internal power socket", "Anti-fog"], desc: "Two mirrored doors, an internal socket for chargers, and generous storage." }),
    P({ id: "aml-24r", cat: "mirror", series: "Lucent", name: "Round LED Mirror Ø 24\"", code: "AML-24R", material: "Aluminium", finishes: ["Black", "Brushed Gold"], size: "Ø 600 mm", img: U(IMG.marbleRound, 900, [0.5, 0.3, 1.5]), badge: "New", features: ["Backlit glow", "Dimmable", "3-tone LED"], desc: "A floating round mirror with a soft backlit glow and slim metal rim." }),
    P({ id: "amp-336", cat: "mirror", series: "Prism", name: "Triple-Door Mirror Cabinet 36\"", code: "AMP-336", material: "HDHMR", finishes: ["Oak", "White"], size: "910 × 700 × 150 mm", img: U(IMG.vanityOak, 900, [0.7, 0.25, 1.6]), badge: "Premium", features: ["Three mirrored doors", "Mirror-lined interior", "Soft-close"], desc: "Triple-door storage with mirror-lined interiors for multi-angle grooming." }),
    P({ id: "ame-2430", cat: "mirror", series: "Edge", name: "Backlit Mirror Cabinet", code: "AME-2430", material: "PVC", finishes: ["White", "Charcoal"], size: "600 × 760 × 130 mm", img: U(IMG.vanityClassic, 900, [0.82, 0.3, 1.7]), features: ["Edge-lit frame", "Waterproof PVC body", "Concealed hinges"], desc: "A light-washed outline that makes the cabinet appear to float off the wall." }),
    P({ id: "aml-2436", cat: "mirror", series: "Lucent", name: "Rectangle LED Mirror 24 × 36\"", code: "AML-2436", material: "Aluminium", finishes: ["Silver", "Black"], size: "600 × 900 mm", img: U(IMG.whiteBasin, 900, [0.5, 0.3, 1.5]), features: ["Anti-fog", "Touch dimmer", "Vertical or horizontal"], desc: "Clean rectangular LED mirror that can be hung portrait or landscape." }),
    P({ id: "ama-2428", cat: "mirror", series: "Arc", name: "Mirror Cabinet with Shelf", code: "AMA-2428", material: "Engineered Wood", finishes: ["Walnut", "Oak"], size: "600 × 700 × 160 mm", img: U(IMG.vanityWall, 900, [0.62, 0.25, 1.6]), features: ["Open bottom shelf", "Arched mirror door", "Moisture-sealed"], desc: "A softly arched door above an open shelf for everyday essentials." }),
    P({ id: "amh-s30", cat: "mirror", series: "Halo", name: "Smart Mirror Cabinet", code: "AMH-S30", material: "PVC", finishes: ["White", "Black"], size: "760 × 760 × 150 mm", img: U(IMG.heroDark, 900, [0.82, 0.35, 1.7]), badge: "Smart", features: ["Digital clock & temp", "Bluetooth speaker", "Defogger + sensor"], desc: "Clock, temperature, Bluetooth audio and a defogger — all behind one touch." }),
  ];

  return { CONFIG, CATEGORIES, PRODUCTS, IMG, U, SW };
})();

export const { CONFIG, CATEGORIES, PRODUCTS, IMG, U, SW } = DATA;

/* States → major cities for the enquiry form (edit freely; "Other" is always offered) */
export const STATES = {
  "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Firozpur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Mohali", "Muktsar", "Nawanshahr", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "Tarn Taran"],
  "Haryana": ["Ambala", "Bhiwani", "Faridabad", "Gurugram", "Hisar", "Karnal", "Kurukshetra", "Panchkula", "Panipat", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
  "Chandigarh": ["Chandigarh"],
  "Delhi": ["Delhi", "New Delhi"],
  "Himachal Pradesh": ["Baddi", "Dharamshala", "Hamirpur", "Kullu", "Mandi", "Shimla", "Solan", "Una"],
  "Jammu & Kashmir": ["Jammu", "Kathua", "Srinagar", "Udhampur"],
  "Rajasthan": ["Ajmer", "Alwar", "Bikaner", "Hanumangarh", "Jaipur", "Jodhpur", "Kota", "Sri Ganganagar", "Udaipur"],
  "Uttar Pradesh": ["Agra", "Bareilly", "Ghaziabad", "Kanpur", "Lucknow", "Meerut", "Noida", "Prayagraj", "Saharanpur", "Varanasi"],
  "Uttarakhand": ["Dehradun", "Haldwani", "Haridwar", "Rishikesh", "Roorkee", "Rudrapur"],
  "Gujarat": ["Ahmedabad", "Rajkot", "Surat", "Vadodara"],
  "Maharashtra": ["Mumbai", "Nagpur", "Nashik", "Pune", "Thane"],
  "Madhya Pradesh": ["Bhopal", "Gwalior", "Indore", "Jabalpur"],
  "Karnataka": ["Bengaluru", "Hubballi", "Mangaluru", "Mysuru"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  "Telangana": ["Hyderabad", "Warangal"],
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam"],
  "Kerala": ["Kochi", "Kozhikode", "Thiruvananthapuram"],
  "West Bengal": ["Kolkata", "Siliguri"],
  "Bihar": ["Gaya", "Patna"],
  "Jharkhand": ["Jamshedpur", "Ranchi"],
  "Odisha": ["Bhubaneswar", "Cuttack"],
  "Chhattisgarh": ["Raipur"],
  "Assam": ["Guwahati"],
  "Goa": ["Margao", "Panaji"],
};
