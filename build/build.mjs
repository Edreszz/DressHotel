import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { home, destinationsPage, destinationDetail, guidesPage } from "./pages-a.mjs";
import { hotelsPage, hotelPage, roomsPage, bookingPage } from "./pages-b.mjs";
import { aboutPage, loginPage, registerPage, forgotPage, otpPage, sitemapPage, notFoundPage } from "./pages-c.mjs";
import { customerDashboard, customerReservations, customerSaved } from "./app-customer.mjs";
import {
  partnerDashboard, partnerReservations, partnerCalendar, partnerRooms, partnerPricing,
  partnerGuests, partnerReviews, partnerPromotions, partnerAnalytics, partnerPayments, partnerSettings,
} from "./app-partner.mjs";
import {
  adminOverview, adminUsers, adminApprovals, adminReservations, adminCommissions,
  adminContent, adminSupport, adminSettings,
} from "./app-admin.mjs";
import { appShell, img, badge } from "./layout.mjs";
import { lineChart } from "./charts.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

/* two extra admin screens referenced from the console navigation */
const adminReviews = () =>
  appShell({
    title: "Reviews moderation",
    subtitle: "12,486 platform reviews · 42 flagged",
    role: "admin",
    active: "admin-reviews.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Reviews this month", "1,284", "+9.1%"], ["Average rating", "8.9", "+0.2"], ["Flagged for review", "42", "12 urgent"], ["Partner response rate", "91%", "+3.4%"]]
    .map(([l, v, n]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note up">${n}</div></div></div>`).join("")}
</div>
<div class="card mb-3 p-3">
  <div class="d-flex justify-content-between mb-2"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Platform rating trend</span><span class="muted" style="font-size:.72rem">last 12 months</span></div>
  ${lineChart([8.2, 8.3, 8.3, 8.5, 8.5, 8.6, 8.7, 8.7, 8.8, 8.8, 8.9, 8.9], { height: 150 })}
</div>
<div class="table-wrap">
  <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
    <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Flagged reviews</span>
    <input class="form-control" placeholder="Search reviews" style="max-width:220px" data-table-search="#mainTable">
  </div>
  <table class="table-app" id="mainTable">
    <thead><tr><th>Property</th><th>Guest</th><th>Score</th><th>Reason</th><th>Status</th><th class="text-end">Actions</th></tr></thead>
    <tbody>
      ${[["DressPH Ocean Resort", "A. Tanaka", "8.6", "Complaint about breakfast hours", "Open"],
         ["Azure Coast Resort", "M. Lim", "5.2", "Possible spam / competitor", "Open"],
         ["Bohol Tropical Haven", "J. Cruz", "4.8", "Off-topic personal attack", "Open"],
         ["Cebu Grand Waterfront", "P. Nair", "7.4", "Duplicate review", "Resolved"]]
        .map(([p, g, s, r, st]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${p}</td><td>${g}</td><td><span class="score-pill">${s}</span></td><td class="muted">${r}</td><td>${badge(st, st === "Open" ? "warning" : "success")}</td><td class="text-end"><button class="btn btn-outline-ink btn-sm" data-action="mark-resolved">${st === "Open" ? "Review" : "View"}</button></td></tr>`).join("")}
    </tbody>
  </table>
</div>`,
  });

const adminPromotions = () =>
  appShell({
    title: "Platform promotions",
    subtitle: "148 campaigns · 3,204 redemptions this quarter",
    role: "admin",
    active: "admin-promotions.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Active campaigns", "148", "+12 this week"], ["Redemptions (Q1)", "3,204", "+18.2%"], ["Revenue influenced", "₱18.6M", "10% of GMV"], ["Avg. discount", "9.8%", "within 15% cap"]]
    .map(([l, v, n]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note up">${n}</div></div></div>`).join("")}
</div>
<div class="table-wrap">
  <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
    <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Campaigns across partners</span>
    <input class="form-control" placeholder="Search campaign or code" style="max-width:240px" data-table-search="#mainTable">
  </div>
  <table class="table-app" id="mainTable">
    <thead><tr><th>Campaign</th><th>Partner</th><th>Code</th><th>Discount</th><th>Redemptions</th><th>Status</th><th class="text-end">Actions</th></tr></thead>
    <tbody>
      ${[["Holy Week Escape", "DressPH Ocean Resort", "PEAK25", "25%", 62, "Active"],
         ["Early-bird June", "DressPH Ocean Resort", "EARLY12", "12%", 41, "Active"],
         ["Boracay monsoon", "Azure Coast Resort", "MONSOON20", "20%", 118, "Active"],
         ["Panglao family week", "Bohol Tropical Haven", "FAMILY10", "10%", 34, "Scheduled"],
         ["Surf season kickoff", "Siargao Palm Escape", "SURF15", "15%", 27, "Paused"]]
        .map(([c, p, code, d, r, s]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${c}</td><td>${p}</td><td><code>${code}</code></td><td>${d}</td><td>${r}</td><td>${badge(s, s === "Active" ? "success" : s === "Scheduled" ? "warning" : "neutral")}</td><td class="text-end"><button class="btn btn-outline-ink btn-sm" data-action="save">Manage</button></td></tr>`).join("")}
    </tbody>
  </table>
</div>`,
  });

const pages = {
  "index.html": home(),
  "destinations.html": destinationsPage(),
  "destination-el-nido.html": destinationDetail(),
  "hotels.html": hotelsPage(),
  "hotel.html": hotelPage(),
  "rooms.html": roomsPage(),
  "booking.html": bookingPage(),
  "guides.html": guidesPage(),
  "about.html": aboutPage(),
  "login.html": loginPage(),
  "register.html": registerPage(),
  "forgot-password.html": forgotPage(),
  "verify.html": otpPage(),
  "account.html": customerDashboard(),
  "account-reservations.html": customerReservations(),
  "account-saved.html": customerSaved(),
  "partner.html": partnerDashboard(),
  "partner-reservations.html": partnerReservations(),
  "partner-calendar.html": partnerCalendar(),
  "partner-rooms.html": partnerRooms(),
  "partner-pricing.html": partnerPricing(),
  "partner-guests.html": partnerGuests(),
  "partner-reviews.html": partnerReviews(),
  "partner-promotions.html": partnerPromotions(),
  "partner-analytics.html": partnerAnalytics(),
  "partner-payments.html": partnerPayments(),
  "partner-settings.html": partnerSettings(),
  "admin.html": adminOverview(),
  "admin-users.html": adminUsers(),
  "admin-approvals.html": adminApprovals(),
  "admin-reservations.html": adminReservations(),
  "admin-commissions.html": adminCommissions(),
  "admin-content.html": adminContent(),
  "admin-support.html": adminSupport(),
  "admin-settings.html": adminSettings(),
  "admin-reviews.html": adminReviews(),
  "admin-promotions.html": adminPromotions(),
  "sitemap.html": sitemapPage(),
  "404.html": notFoundPage(),
};

let written = 0;
for (const [file, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(root, file), html, "utf8");
  written++;
}

fs.writeFileSync(path.join(root, ".gitignore"), "node_modules/\n.DS_Store\nThumbs.db\n", "utf8");

fs.writeFileSync(
  path.join(root, "README.md"),
  `# DRESSPH HOTELS — working front-end prototype

A complete, clickable front-end for the DRESSPH HOTELS platform: a Philippine hotel
booking website, a customer account area, a hotel partner portal and a super-admin console.

**39 pages · Bootstrap 5 · vanilla JS · no build step required to view.**

## Run it

Open \`index.html\` in a browser, or serve the folder:

\`\`\`bash
npx serve .          # or: python -m http.server 8080
\`\`\`

Everything is static — no backend, no API keys.

## What works

- **Navigation** — every link, table action and CTA points at a real page (\`sitemap.html\` lists all 38).
- **Theme system** — light / dark / auto, four theme presets, saved to \`localStorage\`.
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

\`\`\`html
<img src="" alt="El Nido limestone lagoon at sunrise">
\`\`\`

Drop a path into \`src\` and the placeholder disappears. Suggested assets live in
\`assets/img/\` (see \`assets/img/README.md\`).

## Structure

\`\`\`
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
\`\`\`

## Rebuilding the pages

The HTML is generated so the chrome stays identical across pages:

\`\`\`bash
node build/build.mjs
\`\`\`

## Note on data

All properties, guests, reservations and financial figures are illustrative
demonstration data for a portfolio case study — not real trading performance.
`,
  "utf8"
);

fs.mkdirSync(path.join(root, "assets/img"), { recursive: true });
fs.writeFileSync(
  path.join(root, "assets/img/README.md"),
  `# Image slots

Every \`<img>\` in this project has an empty \`src\` and a descriptive \`alt\`.
Add files here and point the \`src\` at them, for example:

\`\`\`html
<img src="assets/img/hero-el-nido.jpg" alt="El Nido limestone lagoon at sunrise">
\`\`\`

Recommended set (16:9 or 4:3, ~1600px wide, JPG/WebP):

| File | Used on | Subject |
| --- | --- | --- |
| hero-el-nido.jpg | homepage hero | limestone lagoon at sunrise |
| dest-el-nido.jpg | destinations | island lagoon with karst cliffs |
| dest-boracay.jpg | destinations | white sand beach, boats |
| dest-siargao.jpg | destinations | palm trees and surf |
| dest-coron.jpg | destinations | wreck diving / lagoon |
| dest-cebu.jpg | destinations | city skyline at dusk |
| dest-bohol.jpg | destinations | Panglao beach |
| dest-baguio.jpg | destinations | pine forest and fog |
| dest-tagaytay.jpg | destinations | Taal volcano view |
| dest-camiguin.jpg | destinations | island volcano |
| hotel-dressph.jpg | hotels, hotel detail | resort pool facing the sea |
| hotel-azure.jpg | hotels | beachfront resort |
| hotel-highlands.jpg | hotels | mountain lodge |
| hotel-siargao.jpg | hotels | tropical villas |
| room-garden.jpg | room selection | garden room interior |
| room-suite.jpg | room selection | ocean suite interior |
| room-villa.jpg | room selection | private plunge pool villa |
| blog-*.jpg | guides | editorial travel photography |
`,
  "utf8"
);

console.log(`Wrote ${written} pages + README + .gitignore`);
