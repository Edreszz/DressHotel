# DRESSPH HOTELS — working front-end prototype

A complete, clickable front-end for the DRESSPH HOTELS platform: a Philippine hotel
booking website, a customer account area, a hotel partner portal and a super-admin console.

**38 pages · Bootstrap 5 · vanilla JS · no build step required to view.**

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .          # or: python -m http.server 8080
```

Everything is static — no backend, no API keys.

## What works

- **Navigation** — every link, table action and CTA points at a real page (`sitemap.html` lists all 38).
- **Theme system** — light / dark / auto, four theme presets, saved to `localStorage`.
- **Support chat** — floating launcher, quick replies, canned agent responses, message history.
- **Back to top** — appears after scrolling, smooth scroll.
- **Hotel search** — price range, star rating, amenity filters, live result count, sort, grid/list toggle, empty state.
- **Room selection** — choosing a rate stores the choice and carries it into checkout.
- **Checkout** — four-step wizard with validation, payment method switching, generated reference number, printable confirmation.
- **Partner calendar** — real month grid, month navigation, occupancy shading, day selection.
- **Favourites** — heart buttons persist across pages.
- **Tables** — live search on every data table.
- **Forms** — validation, toasts and demo actions everywhere (nothing is silently ignored).

## Images

Every image is an empty placeholder on purpose:

```html
<img src="" alt="El Nido limestone lagoon at sunrise">
```

Drop a path into `src` and the placeholder disappears. Suggested assets live in
`assets/img/` (see `assets/img/README.md`).

## Structure

```
index.html                homepage
destinations.html         destination index
destination-el-nido.html  destination detail
hotels.html               search results
hotel.html                hotel detail
rooms.html                room & rate selection
booking.html              4-step checkout
guides.html               travel guides / experiences
about.html                about & contact
login / register / forgot-password / verify
account*.html             customer dashboard, reservations, saved
partner*.html             partner portal (11 screens)
admin*.html               admin console (10 screens)
sitemap.html              prototype map
assets/css/style.css      design system
assets/js/app.js          all behaviour
build/                    page generator (node build/build.mjs)
```

## Rebuilding the pages

The HTML is generated so the chrome stays identical across pages:

```bash
node build/build.mjs
```

## Note on data

All properties, guests, reservations and financial figures are illustrative
demonstration data for a portfolio case study — not real trading performance.
