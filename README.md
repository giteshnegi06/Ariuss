# Ariuss — Next.js version

The same Ariuss website, rebuilt with Next.js (App Router) and React. It looks and behaves the same as the static site one folder up: same CSS, same images and videos, same loader, smooth scroll, reveals, hero video slider, search, product drawer, enquiry popup and forms.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things are

| What | File |
| --- | --- |
| Contact details, categories, products, states/cities | `lib/data.js` |
| Styles (copied unchanged from the static site) | `app/globals.css` |
| Header + mobile menu | `components/Header.js` |
| Footer, floating buttons, drawer, enquiry popup | `components/Footer.js` |
| Pages | `app/page.js`, `app/about`, `app/contact`, `app/franchise`, `app/products` |
| Products filters and search results | `app/products/Catalog.js` |
| Motion and interactions (loader, Lenis smooth scroll, parallax, slider, search, drawer, forms) | `lib/runtime.js` |

Links between pages are plain `<a>` tags (full page loads), so the first-visit loader and enquiry popup behave exactly like the static site.

Forms post to the Ariuss API (see `ariuss-backend`). Set its address in `NEXT_PUBLIC_API_URL` (copy `.env.example` to `.env.local`, and add the same variable in Vercel → Settings → Environment Variables, then redeploy). Not set: on your computer the local API at `http://localhost:4000` is used; on any other host the forms are switched off and show an error instead of a false "Thank you".

## Deploy on Vercel

Create a Vercel project from this repo and set **Root Directory** to `ariuss-next`. Vercel detects Next.js automatically.
