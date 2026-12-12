# SORELLE 24 - free restaurant website template

A complete, multipage restaurant website template built with **HTML, CSS, Bootstrap 5 and
vanilla JavaScript** - no framework, no build step, no TypeScript. Designed for fine dining,
tasting menus, bistros and wine bars.

**Live demo:** https://jawadiftikhar-dev.github.io/sorelle-24-restaurant/
**Download / source:** https://github.com/jawadiftikhar-dev/sorelle-24-restaurant

If you are searching for a *free restaurant website template*, a *Bootstrap 5 restaurant
theme*, or an *open source HTML CSS website to download*, this is it - clone it, keep the
credit, and make it yours. The demo content is SORELLE 24, a fictional 28-seat French
tasting house in Lahore, Pakistan.

## What is included

- 15 pages: home, about, menu, experiences, gallery, journal + 3 articles, reservations,
  contact, privacy, terms, accessibility and a 404.
- Fully responsive layout, tested from 360 px to 1920 px with no horizontal overflow.
- A warm, editorial design system (Playfair Display + Instrument Sans, ivory/sage/gold).
- Working interactions: reservation bag with `localStorage`, menu and journal filters,
  gallery lightbox, site search, FAQ accordions, mobile navigation, form validation.
- SEO-ready: per-page titles and descriptions, canonical URLs, Open Graph and Twitter
  cards, JSON-LD (Restaurant, Menu, FAQPage, BlogPosting), `sitemap.xml` and `robots.txt`.
- Accessibility: WCAG 2.2 AA-oriented - skip links, keyboard access, visible focus,
  labelled forms, reduced-motion support, AA contrast for text.
- Performance: self-hosted fonts (only the weights used), lazy images, deferred JS,
  no third-party requests at runtime.
- All assets are local and open source: Unsplash photography, SIL OFL fonts, MIT
  Bootstrap and Bootstrap Icons. No paid services or API keys.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styles | CSS custom properties + Bootstrap 5.3.3 |
| Behaviour | Vanilla JavaScript (ES2017+) |
| Icons | Bootstrap Icons |
| Fonts | Playfair Display, Instrument Sans (self-hosted, OFL) |
| Images | Unsplash photography + original Recraft-generated brand imagery |

## Structure

```
.
├── index.html                     Home
├── about.html                     The house, chef, team, garden, press, careers
├── menu.html                      Full menu and wine list
├── experiences.html               Tasting journeys, masterclasses, private dining, gift cards
├── gallery.html                   Gallery, atmosphere and Instagram strip
├── journal.html                   Journal index with topic filters
├── journal-aging-fish.html        Article
├── journal-mushroom-forager.html  Article
├── journal-jura-obsession.html    Article
├── reserve.html                   Reservation form, policies, FAQ
├── contact.html                   Address, map, hours, contact form, FAQ
├── privacy.html                   Privacy policy
├── terms.html                     Terms and reservation policy
├── accessibility.html             Accessibility statement
├── 404.html                       Not found
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── assets/
│   ├── favicon.svg
│   ├── brand/                     Generated logo options + app icons
│   ├── fonts/                     Self-hosted woff2 subsets
│   ├── images/                    Unsplash photography + generated scenes
│   ├── vendor/                    Bootstrap, Bootstrap Icons
│   └── LICENSE.md                 Asset licenses (generated art, photos, fonts)
├── scripts/
│   ├── main.js                    Shared runtime: cart, search, FAQ, nav, home widgets
│   └── pages.js                   Page interactions: filters, lightbox, forms
└── styles/
    ├── fonts.css                  @font-face declarations
    ├── design-system.css          Tokens: colour, type, spacing, radii, shadows
    ├── global.css                 Base styles, focus, reduced motion, skip link
    ├── main.css                   Home components
    ├── pages.css                  Interior-page components
    └── responsive.css             Breakpoint adjustments
```

## Run it locally

```bash
# any static server, for example
npx serve .
# or
python -m http.server 8080
```

Open `http://localhost:8080`. Everything works offline once the folder is downloaded -
there are no CDN dependencies left.

## Brand assets

`assets/brand/` contains three generated identity options, created with
**Recraft V4.1 Flash V2** for this project:

- `logo-monogram.webp` - the mark used in the footer and for the app icons
- `logo-emblem.webp` - an arch-and-flame emblem
- `logo-wordmark.webp` - a text lock-up

Swap the footer `<img>` for another option if you prefer a different mark. The favicon is a
hand-written SVG (`assets/favicon.svg`) and the manifest/apple-touch icons are PNG exports of
the monogram. Generated imagery belongs to this website and its author - see
`assets/LICENSE.md`.

## Make it yours

- **Colour, type, spacing:** `styles/design-system.css` (CSS custom properties).
- **Fonts:** replace the woff2 files in `assets/fonts/` and update `styles/fonts.css`.
- **Photography:** swap the files in `assets/images/` (keep the file names, or update the
  references).
- **Home widgets (dishes, menu explorer, FAQ):** data lives at the top of `scripts/main.js`.
- **Forms:** the reservation, contact and newsletter forms are front-end demos. Connect
  them to your booking engine, Formspree/Basin or your own API before going live.
- **Social links:** they point to the platform home pages - replace them with real profiles.
- **Domain:** canonical, Open Graph and sitemap URLs use the GitHub Pages address. Search
  and replace `https://jawadiftikhar-dev.github.io/sorelle-24-restaurant/` with your
  own domain if you deploy elsewhere.

## Deploy on GitHub Pages

1. Push the folder to a public repository.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then save.

The included `404.html` is picked up automatically by GitHub Pages, and `robots.txt` /
`sitemap.xml` are served as static files.

## Hire the developer

This template is the free version. If you want a **fully customised website** - any
website, with full integrations, a premium design, a booking engine, a shop or a custom
CMS - I am available for hire:

- Website & contact: [jawadiftikhar.com](https://www.jawadiftikhar.com#contact)
- Email: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- WhatsApp: [+92 307 698 7496](https://wa.me/923076987496)
- All my projects: [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

## License

The code is released under the MIT license (see `LICENSE`). Generated brand imagery
belongs to this website and its author (© 2026 Jawad Iftikhar, all rights reserved) - see
`assets/LICENSE.md`. Photography comes from Unsplash and fonts from Google Fonts under the
SIL Open Font License - keep their credits when you redistribute. The restaurant, its
people, prices and awards are fictional.
