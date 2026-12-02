# Ariuss — Website (v1 design build)

Static, dependency-free site (HTML + CSS + vanilla JS). Open `index.html` directly, or serve the folder:

```
python -m http.server 5520 --directory ariuss-website
```

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home — hero slider, 3 categories, signature products, features, inspiration, franchise banner |
| `products.html?cat=cp \| vanity \| mirror` | Category pages (one template) with filters + quick-view drawer |
| `franchise.html` | Dealer / franchise programme — outlet floor plan, process, requirements, FAQ, application form |
| `about.html` | Brand story, values, materials (PVC / HDHMR / Engineered Wood) |
| `contact.html` | Contact cards, map, message form |

## Before launch — replace placeholders
All in **`assets/js/data.js`**:
- `CONFIG` — phone, WhatsApp number, emails, address, social links (currently placeholders)
- `PRODUCTS` — names, codes, sizes, finishes, features. Replace each `img` with your real product photo path, e.g. `"assets/img/nova-24.jpg"`
- Photos are currently Unsplash stock (hot-linked) — swap for Ariuss product/lifestyle shoots

On `franchise.html`, confirm the **Partner requirements** (400+ sq ft, etc.) and the **FAQ** answers (45–60 day timeline, territory) match your actual terms.

## Forms
Forms validate and show a thank-you state but **do not send anywhere yet**. Wire `submitLead()` in `assets/js/main.js` to your CRM / Google Sheet / email service.

## Editing
- Colours, fonts, spacing: CSS variables at the top of `assets/css/style.css`
- Header, footer and enquiry popup are shared, rendered from `assets/js/main.js`
