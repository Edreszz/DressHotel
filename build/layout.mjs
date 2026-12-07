/* Layout + shared partials for the DRESSPH static prototype */
export const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");

export const img = (alt = "Image", cls = "", style = "") =>
  `<img src="" alt="${alt}" class="${cls}"${style ? ` style="${style}"` : ""}>`;

export const stars = (n = 5) =>
  Array.from({ length: n }, () => '<i class="bi bi-star-fill" style="color:var(--dp-gold);font-size:.7rem"></i>').join(" ");

export const badge = (text, kind = "neutral") =>
  `<span class="badge-soft badge-${kind}"><span class="badge-dot"></span>${text}</span>`;

export const kpi = (label, value, note = "", tone = "") => `
  <div class="kpi">
    <div class="lbl">${label}</div>
    <div class="val">${value}</div>
    ${note ? `<div class="note ${tone}">${note}</div>` : ""}
  </div>`;

export const sectionHead = (eyebrow, title, desc = "", link = null) => `
  <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
    <div>
      <div class="eyebrow mb-2">${eyebrow}</div>
      <h2 class="mb-2">${title}</h2>
      ${desc ? `<p class="lead-sm max-60 mb-0">${desc}</p>` : ""}
    </div>
    ${link ? `<a class="btn btn-ghost" href="${link.href}">${link.label} <i class="bi bi-arrow-right"></i></a>` : ""}
  </div>`;

export const pageHead = (title, description, extra = "") => `<!doctype html>
<html lang="en" data-bs-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · DRESSPH HOTELS</title>
<meta name="description" content="${description}">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
<link href="assets/css/style.css" rel="stylesheet">
${extra}
</head>`;

const NAV = [
  ["index.html", "Home"],
  ["destinations.html", "Destinations"],
  ["hotels.html", "Hotels & Resorts"],
  ["guides.html", "Experiences"],
  ["guides.html", "Travel Guides"],
  ["about.html", "About Us"],
];

export function themePanel() {
  return `
  <div class="theme-panel" id="themePanel">
    <div class="d-flex justify-content-between align-items-center px-3 py-2 border-bottom border-line">
      <span style="font-size:.78rem;font-weight:600;color:var(--dp-ink)">Appearance</span>
      <button class="btn-close btn-close-sm" type="button" onclick="document.getElementById('themePanel').classList.remove('open')" aria-label="Close"></button>
    </div>
    <div class="tp-body">
      <div class="kicker mb-2">Mode</div>
      <div class="pill-group w-100 mb-3">
        <button class="pill flex-fill" data-theme-option="light"><i class="bi bi-sun"></i> Light</button>
        <button class="pill flex-fill" data-theme-option="dark"><i class="bi bi-moon-stars"></i> Dark</button>
        <button class="pill flex-fill" data-theme-option="auto"><i class="bi bi-display"></i> Auto</button>
      </div>
      <div class="kicker mb-2">Theme preset</div>
      <div class="row g-2 mb-3">
        <div class="col-6"><button class="preset" data-preset-option="ivory"><span class="sw"><span style="background:#F8F6F0"></span><span style="background:#172B36"></span><span style="background:#C5A46D"></span></span><span class="nm">Ivory Classic</span></button></div>
        <div class="col-6"><button class="preset" data-preset-option="midnight"><span class="sw"><span style="background:#101C24"></span><span style="background:#F1EDE4"></span><span style="background:#5FB3AE"></span></span><span class="nm">Midnight Navy</span></button></div>
        <div class="col-6"><button class="preset" data-preset-option="coastal"><span class="sw"><span style="background:#F3F7F6"></span><span style="background:#123A3B"></span><span style="background:#2D7374"></span></span><span class="nm">Coastal Teal</span></button></div>
        <div class="col-6"><button class="preset" data-preset-option="sunset"><span class="sw"><span style="background:#FAF3EC"></span><span style="background:#2E2016"></span><span style="background:#C07A45"></span></span><span class="nm">Sunset Gold</span></button></div>
      </div>
      <div class="d-flex justify-content-between align-items-center">
        <span style="font-size:.75rem;color:var(--dp-ink)">Compact layout</span>
        <div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" id="compactToggle" onchange="document.body.classList.toggle('compact', this.checked)"></div>
      </div>
      <div class="d-flex justify-content-between mt-3">
        <small class="text-muted">Saved to your browser</small>
        <button class="btn btn-ghost p-0" onclick="localStorage.removeItem('dp-theme');localStorage.removeItem('dp-preset');location.reload()">Reset</a>
      </div>
    </div>
  </div>`;
}

export function siteHeader(active = "index.html") {
  return `
  <div class="topbar py-2 d-none d-lg-block">
    <div class="container container-wide d-flex justify-content-between align-items-center">
      <div class="d-flex gap-4">
        <span><i class="bi bi-telephone me-1"></i> +63 2 8888 0000</span>
        <span><i class="bi bi-clock me-1"></i> Support 6am – 12mn daily</span>
        <span><i class="bi bi-geo-alt me-1"></i> Manila, Philippines</span>
      </div>
      <div class="d-flex gap-4 align-items-center">
        <a href="partner.html">Partner portal</a>
        <a href="admin.html">Admin console</a>
        <a href="sitemap.html">Prototype map</a>
        <span class="badge-demo">DEMO DATA</span>
      </div>
    </div>
  </div>
  <header class="site-header">
    <nav class="navbar navbar-expand-lg container container-wide">
      <a class="brandmark" href="index.html">
        <span class="mark">D</span>
        <span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span>
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse justify-content-center" id="navMain">
        <ul class="navbar-nav">
          ${NAV.map(([href, label]) => `<li class="nav-item"><a class="nav-link ${href === active ? "active" : ""}" href="${href}">${label}</a></li>`).join("")}
        </ul>
      </div>
      <div class="d-flex align-items-center gap-2">
        <button class="btn-icon" id="themeToggle" title="Appearance" aria-label="Appearance"><i class="bi bi-sun-moon" id="themeIcon"></i></button>
        <a class="btn btn-ghost d-none d-md-inline-block" href="login.html">Sign in</a>
        <a class="btn btn-gold" href="hotels.html">Book your stay <i class="bi bi-arrow-up-right ms-1"></i></a>
      </div>
    </nav>
  </header>
  ${themePanel()}`;
}

export function siteFooter() {
  return `
  <footer class="site-footer">
    <div class="container container-wide">
      <div class="row g-4">
        <div class="col-lg-4">
          <a class="brandmark mb-3" href="index.html">
            <span class="mark" style="background:var(--dp-gold);color:var(--dp-navy)">D</span>
            <span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span>
          </a>
          <p style="font-size:.82rem;max-width:34ch">A Philippine booking platform for travellers who want to stay somewhere with a story. Manila-based, island-obsessed.</p>
          <div class="d-flex gap-2 mt-3">
            ${["instagram", "facebook", "linkedin", "youtube"].map((s) => `<a class="btn-icon" style="background:transparent;border-color:rgba(255,255,255,.2);color:#b9c4c6" href="#"><i class="bi bi-${s}"></i></a>`).join("")}
          </div>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Explore</h6>
          <ul class="list-unstyled d-grid gap-2">
            <li><a href="destinations.html">Destinations</a></li>
            <li><a href="hotels.html">Hotels & resorts</a></li>
            <li><a href="guides.html">Experiences</a></li>
            <li><a href="guides.html">Travel guides</a></li>
            <li><a href="destination-el-nido.html">El Nido guide</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Company</h6>
          <ul class="list-unstyled d-grid gap-2">
            <li><a href="about.html">About DRESSPH</a></li>
            <li><a href="about.html#team">Our team</a></li>
            <li><a href="partner.html">Partner with us</a></li>
            <li><a href="admin-approvals.html">Partner onboarding</a></li>
            <li><a href="about.html#contact">Contact</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Manage</h6>
          <ul class="list-unstyled d-grid gap-2">
            <li><a href="account.html">Customer dashboard</a></li>
            <li><a href="account-reservations.html">My reservations</a></li>
            <li><a href="account-saved.html">Saved stays</a></li>
            <li><a href="partner.html">Partner dashboard</a></li>
            <li><a href="admin.html">Admin console</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <h6>Support</h6>
          <ul class="list-unstyled d-grid gap-2">
            <li><a href="about.html#faq">Help centre</a></li>
            <li><a href="booking.html">Booking policy</a></li>
            <li><a href="booking.html">Cancellation</a></li>
            <li><a href="sitemap.html">Prototype map</a></li>
            <li><a href="#" data-action="reply">Chat with us</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom d-flex flex-wrap justify-content-between gap-3">
        <span>© <span id="year">2025</span> DressPH Hotels. Demonstration project — all properties, guests and figures are illustrative.</span>
        <span class="d-flex gap-2 align-items-center">
          Secure payments
          ${["VISA", "MASTERCARD", "GCASH", "MAYA"].map((p) => `<span style="border:1px solid rgba(255,255,255,.2);padding:.15rem .4rem;border-radius:2px;font-size:.55rem;letter-spacing:.08em">${p}</span>`).join("")}
        </span>
      </div>
    </div>
  </footer>`;
}

export function floatingUI() {
  return `
  <button class="back-to-top" id="backToTop" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>
  <button class="chat-fab" id="chatFab" aria-label="Support chat"><i class="bi bi-chat-dots"></i><span class="dot">1</span></button>
  <div class="chat-panel" id="chatPanel">
    <div class="chat-head">
      <span class="avatar" style="background:#2e4652;color:var(--dp-gold)">MR</span>
      <div class="flex-grow-1">
        <div class="nm">Mika · DRESSPH Support</div>
        <div class="st"><i class="bi bi-circle-fill" style="font-size:.35rem;color:#4fbf95"></i> Online · replies in ~2 min</div>
      </div>
      <button class="btn btn-sm text-white p-0" id="chatClose" aria-label="Close chat"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="chat-body" id="chatBody">
      <div class="msg in">Hi! Planning a Palawan trip? I can check availability at DressPH Ocean Resort for 12–16 March.<span class="time">Mika · 2:04 PM</span></div>
    </div>
    <div class="chat-quick">
      <button class="chip" data-quick="availability" style="font-size:.66rem">Check availability</button>
      <button class="chip" data-quick="transfer" style="font-size:.66rem">Airport transfer</button>
      <button class="chip" data-quick="cancellation" style="font-size:.66rem">Cancellation policy</button>
    </div>
    <form class="chat-input" id="chatForm">
      <input id="chatInput" type="text" placeholder="Type your message…" aria-label="Message">
      <button type="submit" aria-label="Send"><i class="bi bi-send"></i></button>
    </form>
  </div>`;
}

export function publicPage({ title, description, active = "index.html", body, scripts = "" }) {
  return `${pageHead(title, description)}
<body>
${siteHeader(active)}
<main>${body}</main>
${siteFooter()}
${floatingUI()}
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/app.js"></script>
${scripts}
</body>
</html>`;
}

/* ---------------------------------------------------------------- app shell */

const CUSTOMER_NAV = [
  ["account.html", "grid-1x2", "Overview"],
  ["account-reservations.html", "calendar-check", "My reservations"],
  ["account-saved.html", "heart", "Saved hotels"],
  ["account.html#history", "clock-history", "Travel history"],
  ["account.html#reviews", "star", "My reviews"],
  ["account.html#profile", "person", "Personal information"],
  ["account.html#security", "shield-lock", "Security settings"],
  ["account.html#notifications", "bell", "Notifications"],
  ["about.html#contact", "life-buoy", "Help & support"],
];

const PARTNER_NAV = [
  ["partner.html", "speedometer2", "Dashboard"],
  ["partner-reservations.html", "calendar-check", "Reservations"],
  ["partner-calendar.html", "calendar3", "Calendar"],
  ["partner-rooms.html", "door-closed", "Room management"],
  ["partner-pricing.html", "layers", "Inventory & pricing"],
  ["partner-guests.html", "people", "Guests"],
  ["partner-reviews.html", "star", "Reviews"],
  ["partner-promotions.html", "percent", "Promotions"],
  ["partner-analytics.html", "graph-up", "Analytics"],
  ["partner-payments.html", "wallet2", "Payments"],
  ["partner-analytics.html#reports", "file-earmark-text", "Reports"],
  ["partner-settings.html", "gear", "Property settings"],
  ["partner-settings.html#staff", "person-gear", "Staff management"],
];

const ADMIN_NAV = [
  ["admin.html", "speedometer2", "Overview"],
  ["admin-users.html", "people", "Users"],
  ["admin-approvals.html", "building-check", "Hotel partners"],
  ["admin.html#properties", "building", "Properties"],
  ["admin-reservations.html", "calendar-check", "Reservations"],
  ["admin-commissions.html", "credit-card", "Payments"],
  ["admin-commissions.html#payouts", "percent", "Commissions"],
  ["admin-content.html", "map", "Destinations"],
  ["admin-reviews.html", "star", "Reviews"],
  ["admin-promotions.html", "megaphone", "Promotions"],
  ["admin-content.html", "file-earmark-text", "Content management"],
  ["admin-support.html", "life-preserver", "Support tickets"],
  ["admin-settings.html", "graph-up", "Reports & analytics"],
  ["admin-settings.html", "gear", "System settings"],
  ["admin-settings.html#audit", "clock-history", "Audit logs"],
];

function sidebarNav(items, active, light) {
  return items
    .map(
      ([href, icon, label]) =>
        `<a class="sb-link ${href === active ? "active" : ""}" href="${href}"><i class="bi bi-${icon}"></i><span>${label}</span></a>`
    )
    .join("");
}

export function appShell({
  title,
  subtitle,
  role = "partner",
  active = "",
  body,
  topbarExtra = "",
  scripts = "",
}) {
  const roleMap = {
    partner: {
      nav: PARTNER_NAV,
      brand: "PARTNER PORTAL",
      name: "Ana Rivera",
      meta: "General manager · DressPH Ocean Resort",
      initials: "AR",
      light: false,
      home: "partner.html",
    },
    admin: {
      nav: ADMIN_NAV,
      brand: "ADMIN CONSOLE",
      name: "Joel Dizon",
      meta: "Super administrator",
      initials: "JD",
      light: false,
      home: "admin.html",
    },
    customer: {
      nav: CUSTOMER_NAV,
      brand: "MEMBER AREA",
      name: "Camille Reyes",
      meta: "Member since 2022 · Gold",
      initials: "CR",
      light: true,
      home: "account.html",
    },
  };
  const cfg = roleMap[role];

  return `${pageHead(title, "DRESSPH HOTELS — " + title)}
<body>
<div class="app-shell">
  <aside class="sidebar ${cfg.light ? "light" : ""}">
    <a class="sb-brand text-decoration-none" href="${cfg.home}">
      <span class="mark" style="width:28px;height:28px;border-radius:4px;background:var(--dp-gold);color:var(--dp-navy);display:grid;place-items:center;font-family:var(--dp-display);font-weight:700">D</span>
      <span><span class="name d-block">DRESSPH</span><span class="sub d-block">${cfg.brand}</span></span>
    </a>
    <div class="sb-user">
      <span class="avatar" style="background:${cfg.light ? "var(--dp-soft)" : "#1c3742"};color:var(--dp-gold)">${cfg.initials}</span>
      <div>
        <div class="nm">${cfg.name}</div>
        <div class="rl">${cfg.meta}</div>
      </div>
    </div>
    <div class="sb-group">${role === "customer" ? "MY ACCOUNT" : role === "admin" ? "PLATFORM" : "MANAGE"}</div>
    ${sidebarNav(cfg.nav, active, cfg.light)}
    <div class="sb-group">SHORTCUTS</div>
    <a class="sb-link" href="index.html"><i class="bi bi-box-arrow-up-right"></i><span>View public site</span></a>
    <a class="sb-link" href="${role === "admin" ? "partner.html" : role === "partner" ? "admin.html" : "partner.html"}"><i class="bi bi-arrow-left-right"></i><span>Switch workspace</span></a>
    <a class="sb-link" href="login.html"><i class="bi bi-box-arrow-right"></i><span>Sign out</span></a>
  </aside>
  <div class="app-main">
    <div class="app-topbar">
      <div>
        <h1 class="app-title">${title}</h1>
        <div class="app-sub">${subtitle}</div>
      </div>
      <div class="d-flex align-items-center gap-2">
        ${topbarExtra}
        <button class="btn-icon" id="themeToggle" aria-label="Appearance"><i class="bi bi-sun-moon" id="themeIcon"></i></button>
        <a class="btn btn-outline-ink btn-sm d-none d-md-inline-flex" href="${role === "customer" ? "account-reservations.html" : role === "admin" ? "admin-support.html" : "partner-reservations.html"}"><i class="bi bi-bell me-1"></i> Inbox</a>
        <a class="btn btn-brand btn-sm" href="${role === "admin" ? "admin-users.html" : role === "partner" ? "partner-reservations.html" : "hotels.html"}"><i class="bi bi-plus-lg me-1"></i> ${role === "admin" ? "Add admin" : role === "partner" ? "New reservation" : "Book a stay"}</a>
      </div>
    </div>
    <div class="app-content">${body}</div>
  </div>
</div>
${themePanel()}
${floatingUI()}
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/app.js"></script>
${scripts}
</body>
</html>`;
}

export const authShell = ({ title, body }) => `${pageHead(title, "DRESSPH HOTELS — " + title)}
<body>
<div class="row g-0 min-vh-100">
  <div class="col-lg-5 d-none d-lg-block position-relative" style="background:var(--dp-navy)">
    <div class="position-absolute top-0 start-0 w-100 h-100">${img("Philippine coastline", "w-100 h-100", "object-fit:cover")}</div>
    <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(180deg,rgba(14,31,39,.7),rgba(14,31,39,.95))"></div>
    <div class="position-relative p-5 d-flex flex-column justify-content-between h-100">
      <a class="brandmark" href="index.html">
        <span class="mark" style="background:var(--dp-gold);color:var(--dp-navy)">D</span>
        <span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span>
      </a>
      <div>
        <div class="eyebrow eyebrow-gold mb-2">Member access</div>
        <h2 class="text-white mb-2" style="max-width:14ch">Your islands are waiting.</h2>
        <p style="color:#b9c4c6;font-size:.85rem">Trusted by 48,215 travellers across the Philippines.</p>
      </div>
    </div>
  </div>
  <div class="col-lg-7 d-flex align-items-center justify-content-center bg-surface p-4">
    ${body}
  </div>
</div>
${themePanel()}
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>`;
