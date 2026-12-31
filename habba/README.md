# حَبَّة — showcase site (EhabGM)

A complete, five-page Arabic (RTL) website built by EhabGM as **our own sample work**, not a client project.
The brand «حَبَّة» (a Cairo coffee roastery) is fictional; the site is real, finished and deployable.

Everything on screen was produced here: layout, copy, design system, generated photography, and code.
It is labelled as a sample in the footer strip of every page so nobody can mistake it for a commission.

## What it is

| | |
|---|---|
| Pages | `index.html` (home), `menu.html`, `beans.html`, `story.html`, `visit.html` |
| Language | Egyptian Arabic, `lang="ar" dir="rtl"` |
| Type | Cairo, self-hosted (woff2, 3 subset files, ~81 KB) — Arabic + Latin in one family |
| Palette | ink `#15110C`, ivory `#F7F4EC`, terracotta `#A8431F` |
| Size | ~1.7 MB total including all photography |
| Dependencies | none. No framework, no CDN, no build step, no external requests at runtime |

Open `index.html` in a browser, or serve the folder with any static server.

## What actually works

- **Cart with WhatsApp checkout** (`beans.html`): pick weight + grind, add to cart, quantities, total, and the order is composed into a ready WhatsApp message. Persists in `localStorage`.
- **Menu filter** (`menu.html`): espresso / filter / cold / sweets, real prices in EGP.
- **Contact form** (`visit.html`): composes a WhatsApp message from the fields.
- **Mobile nav** drawer, sticky header, scroll reveals, hover states, focus states.
- **FAQ** with native `<details>`, a hand-drawn SVG map, subscription plans, wholesale price list.

No dead links: every internal link, anchor and asset was checked programmatically (0 broken).

## Before it goes public

1. **WhatsApp number.** All order and contact links point at `201022679250` (the number published on ehabgm.space). Change it in `assets/js/app.js` (`var WA = ...`) and in the `wa.me` links in the HTML if the sample should not receive real orders.
2. **The credit strip.** Each page ends with «نموذج أعمال — … EhabGM … ٧٬٠٠٠ – ١٥٬٠٠٠ ج.م». Keep it while this is a sample. If it is ever sold as a template, that line changes, not the site.
3. **Address / hours** in `visit.html` and the footer are invented for the demo.
4. **Map.** The map is a designed SVG, not Google Maps. If the demo goes to a real business, swap it for the client's real embed.
5. **OG image** is `assets/img/og.jpg`; set the real canonical URL and `og:url` on publish.

## Deploy

Pure static. Drag the folder into any host, or:

- Vercel / Netlify / Cloudflare Pages: upload the folder as a static site.
- Hostinger: drop it in `public_html` on a subdomain.

Suggested sample URL: `habba.ehabgm.space` (needs a DNS record at Hostinger).

## Where the work came from

- Photography: generated for this build (`image create`, 9 frames), cropped and compressed to WebP at 3 widths.
- Copy: written for this build; prices and package structure are invented for the fictional brand but modelled on real Cairo specialty-coffee pricing.
- Prices and services of **EhabGM itself** are not restated anywhere in this site except the footer credit, which matches `ehabgm.space/pricing` (موقع شركة ٥ صفحات: ٧٬٠٠٠ – ١٥٬٠٠٠ ج.م).

## Verified

- Rendered in headless Chrome at 1440px and 390px; screenshots in `/downloads/shots/`.
- No horizontal scroll at 390px (`scrollWidth === clientWidth`).
- Arabic shaping, diacritics and bidi (Latin inside Arabic, Arabic comma, guillemets, EGP figures) checked at both widths.
- Mobile menu and cart drawer opened and inspected, not assumed.
