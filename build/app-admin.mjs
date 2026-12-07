import { appShell, img, badge, kpi, peso } from "./layout.mjs";
import { lineChart, barChart, donut } from "./charts.mjs";

const userTone = { Active: "success", Unverified: "warning", Suspended: "error" };

export const adminOverview = () =>
  appShell({
    title: "Platform overview",
    subtitle: "Demonstration data · 30 days to 15 March 2025",
    role: "admin",
    active: "admin.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Registered users", "48,215", "+3.2%", "up"], ["Active hotel partners", "186", "+5.4%", "up"], ["Listed properties", "412", "+2.1%", "up"], ["Total reservations", "12,684", "+9.7%", "up"],
     ["Gross booking value", peso(186400000), "+11.2%", "up"], ["Platform revenue", peso(22400000), "+12.0%", "up"], ["Pending approvals", "34", "−8", "down"], ["Support tickets", "128", "+14", "down"]]
    .map(([l, v, n, t]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${t === "up" ? "up" : "down"}">${n} vs previous 30 days</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-8">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <div><div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Platform revenue & bookings</div><div style="font-size:.7rem;color:var(--dp-muted)">Commission earned after partner payouts</div></div>
        <div class="d-flex gap-3" style="font-size:.7rem;color:var(--dp-muted)">
          <span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:var(--dp-teal);margin-right:.3rem"></span>Revenue</span>
          <span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:var(--dp-gold);margin-right:.3rem"></span>Bookings</span>
        </div>
      </div>
      <div class="p-3">${lineChart([148, 162, 155, 176, 168, 192, 184, 208, 196, 214, 228, 240], { height: 190, labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"] })}</div>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Top destinations</span><span class="muted" style="font-size:.7rem">by bookings</span></div>
      <div class="p-3">
        ${[["El Nido, Palawan", "2,148", 92], ["Boracay, Aklan", "1,904", 82], ["Cebu City", "1,566", 67], ["Panglao, Bohol", "1,102", 47], ["General Luna, Siargao", "948", 41], ["Baguio, Benguet", "712", 31]]
          .map(([l, v, p]) => `<div class="mb-2"><div class="d-flex justify-content-between" style="font-size:.76rem"><span>${l}</span><b style="color:var(--dp-ink)">${v}</b></div><div class="progress mt-1" style="height:5px"><div class="progress-bar" style="width:${p}%"></div></div></div>`).join("")}
      </div>
    </div>
  </div>
</div>

<div class="row g-3">
  <div class="col-lg-8" id="properties">
    <div class="table-wrap">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <div><div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Hotel partner applications</div><div style="font-size:.7rem;color:var(--dp-muted)">34 awaiting review · 8 submitted today</div></div>
        <a class="btn btn-brand btn-sm" href="admin-approvals.html">Review all</a>
      </div>
      <table class="table-app">
        <thead><tr><th>Property</th><th>Destination</th><th>Submitted</th><th>Documents</th><th class="text-end">Action</th></tr></thead>
        <tbody>
          ${[["Casa Kalachuchi", "Puerto Galera", "14 Mar 2025", "5 of 6 verified"], ["Terraza Siargao", "General Luna", "13 Mar 2025", "6 of 6 verified"], ["Mountain Mist Lodge", "Sagada", "12 Mar 2025", "3 of 6 verified"], ["Bluewater Camiguin", "Mambajao", "11 Mar 2025", "6 of 6 verified"]]
            .map(([n, d, s, docs]) => `<tr>
              <td><div class="d-flex align-items-center gap-2"><div class="image-ph" style="width:28px;height:28px;border-radius:2px">${img(n)}</div><div><div style="font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.66rem;color:var(--dp-muted)">Boutique resort</div></div></div></td>
              <td>${d}</td><td class="muted">${s}</td>
              <td style="color:${docs.startsWith("6") ? "var(--dp-success)" : "var(--dp-warning)"};font-size:.76rem">${docs}</td>
              <td class="text-end"><a class="btn btn-success-soft btn-sm" href="admin-approvals.html">Review</a></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="card p-3 mb-3 text-center">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2 text-start">Reservation status</div>
      <div class="d-flex justify-content-center">${donut([[68, "var(--dp-success)"], [14, "var(--dp-warning)"], [12, "var(--dp-error)"], [6, "var(--dp-line)"]], { center: "12,684<br><span style='font-size:.6rem;font-weight:400;color:var(--dp-muted)'>bookings</span>" })}</div>
      <div class="mt-3 text-start">
        ${[["Confirmed", "68%", "var(--dp-success)"], ["Pending", "14%", "var(--dp-warning)"], ["Cancelled", "12%", "var(--dp-error)"], ["Completed", "6%", "var(--dp-line)"]]
          .map(([l, v, c]) => `<div class="d-flex justify-content-between py-1" style="font-size:.76rem"><span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${c};margin-right:.4rem"></span>${l}</span><b style="color:var(--dp-ink)">${v}</b></div>`).join("")}
      </div>
    </div>
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Needs attention</div>
      <a class="d-flex justify-content-between py-2 text-decoration-none border-bottom border-line" href="admin-approvals.html" style="font-size:.78rem"><span><i class="bi bi-building-exclamation me-2 text-warning"></i>34 partner applications</span><span class="muted">→</span></a>
      <a class="d-flex justify-content-between py-2 text-decoration-none border-bottom border-line" href="admin-support.html" style="font-size:.78rem"><span><i class="bi bi-life-preserver me-2 text-danger"></i>128 support tickets</span><span class="muted">→</span></a>
      <a class="d-flex justify-content-between py-2 text-decoration-none" href="admin-reservations.html" style="font-size:.78rem"><span><i class="bi bi-exclamation-diamond me-2 text-danger"></i>1 reservation dispute</span><span class="muted">→</span></a>
    </div>
  </div>
</div>`,
  });

export const adminUsers = () =>
  appShell({
    title: "User management",
    subtitle: "48,215 accounts · 186 partners · 14 administrators",
    role: "admin",
    active: "admin-users.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Total registered", "48,215", "+3.2% this month"], ["Active this week", "12,486", "26% of base"], ["Suspended", "38", "0.08% of base"], ["Pending verification", "142", "email not confirmed"]]
    .map(([l, v, n], i) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${i > 1 ? "down" : "up"}">${n}</div></div></div>`).join("")}
</div>

<div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
  <div class="d-flex flex-wrap gap-2 align-items-center">
    <input class="form-control" placeholder="Search name, email or ID" style="max-width:250px" data-table-search="#mainTable" aria-label="Search users">
    <div class="pill-group">${["All users (48,215)", "Customers", "Partners", "Admins"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>Export</button>
    <button class="btn btn-brand btn-sm" data-action="invite"><i class="bi bi-person-plus me-1"></i>Invite admin</button>
  </div>
</div>

<div class="table-wrap">
  <div class="table-responsive">
    <table class="table-app" id="mainTable">
      <thead><tr><th>User</th><th>Type</th><th>Joined</th><th>Last active</th><th>Bookings</th><th>Status</th><th class="text-end">Actions</th></tr></thead>
      <tbody>
        ${[["Camille Reyes", "camille.reyes@gmail.com", "Customer", "2022", "2 min ago", "7", "Active"],
           ["Marco Lim", "marco.lim@outlook.com", "Customer", "2023", "14 min ago", "4", "Active"],
           ["Ana Rivera", "ana@dressphocean.ph", "Partner admin", "2021", "1 hour ago", "—", "Active"],
           ["Priya Nair", "priya.nair@gmail.com", "Customer", "2025", "Yesterday", "2", "Unverified"],
           ["Tomás Ruiz", "tomas.ruiz@gmail.com", "Customer", "2025", "2 days ago", "1", "Suspended"],
           ["Joel Dizon", "joel@dressphhotels.ph", "Super admin", "2019", "3 hours ago", "—", "Active"]]
          .map(([n, e, t, j, a, b, s]) => `
            <tr>
              <td><div class="d-flex align-items-center gap-2"><span class="avatar">${n.split(" ").map((x) => x[0]).join("")}</span><div><div style="font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.66rem;color:var(--dp-muted)">${e}</div></div></div></td>
              <td>${t}</td><td class="muted">${j}</td><td class="muted">${a}</td><td>${b}</td>
              <td>${badge(s, userTone[s])}</td>
              <td class="text-end">
                <button class="btn btn-ghost p-0" data-bs-toggle="dropdown"><i class="bi bi-three-dots"></i></button>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li><a class="dropdown-item" href="account.html">View account</a></li>
                  <li><a class="dropdown-item" href="#" data-action="save">Edit account</a></li>
                  <li><a class="dropdown-item" href="#" data-action="cancel">${s === "Suspended" ? "Reactivate" : "Suspend"} account</a></li>
                  <li><a class="dropdown-item" href="#" data-action="invite">Reset access</a></li>
                </ul>
              </td>
            </tr>`).join("")}
      </tbody>
    </table>
  </div>
  <div class="p-3 border-top border-line d-flex justify-content-between align-items-center">
    <span class="muted" style="font-size:.74rem" data-row-count>6 results</span>
    <ul class="pagination pagination-sm mb-0"><li class="page-item disabled"><a class="page-link" href="#">‹</a></li><li class="page-item active"><a class="page-link" href="#">1</a></li><li class="page-item"><a class="page-link" href="#">2</a></li><li class="page-item"><a class="page-link" href="#">8,036</a></li><li class="page-item"><a class="page-link" href="#">›</a></li></ul>
  </div>
</div>`,
  });

export const adminApprovals = () =>
  appShell({
    title: "Hotel partner approval",
    subtitle: "34 applications awaiting review",
    role: "admin",
    active: "admin-approvals.html",
    body: `
<div class="card p-3 mb-3">
  <div class="steps" style="justify-content:flex-start;flex-wrap:wrap">
    ${[["Submitted", true], ["Documents verified", true], ["Ready for review", "current"], ["Live on site", false]]
      .map(([l, st], i) => `
        <div class="step ${st === true ? "done" : st === "current" ? "active" : ""}">
          <span class="num">${st === true ? '<i class="bi bi-check"></i>' : i + 1}</span><span class="lbl">${l}</span>
        </div>${i < 3 ? '<span class="step-line"></span>' : ""}`).join("")}
  </div>
</div>

<div class="row g-3">
  <div class="col-lg-4">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Review queue · 34</span>
        <span class="badge-soft badge-warning">Oldest first</span>
      </div>
      ${[["Casa Kalachuchi", "Puerto Galera · Boutique resort", "14 Mar", "5/6 docs", true],
         ["Terraza Siargao", "General Luna · Beach villas", "13 Mar", "6/6 docs"],
         ["Mountain Mist Lodge", "Sagada · Mountain lodge", "12 Mar", "3/6 docs"],
         ["Bluewater Camiguin", "Mambajao · Dive resort", "11 Mar", "6/6 docs"],
         ["Isla Verde Inn", "Coron · Guesthouse", "10 Mar", "4/6 docs"]]
        .map(([n, t, d, docs, active]) => `
          <button class="d-block w-100 text-start p-2 border-0 border-bottom border-line ${active ? "bg-soft" : ""}" style="background:${active ? "var(--dp-soft)" : "transparent"}">
            <div class="d-flex justify-content-between"><span style="font-size:.8rem;font-weight:600;color:var(--dp-ink)">${n}</span><span class="muted" style="font-size:.68rem">${d}</span></div>
            <div class="d-flex justify-content-between"><span class="muted" style="font-size:.68rem">${t}</span><span style="font-size:.68rem;font-weight:600;color:${docs.startsWith("6") ? "var(--dp-success)" : "var(--dp-warning)"}">${docs}</span></div>
          </button>`).join("")}
    </div>
  </div>
  <div class="col-lg-8">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <div><div class="kicker">APPLICATION #PA-2025-034</div><h2 class="h5 mb-0">Casa Kalachuchi</h2></div>
        ${badge("Awaiting decision", "warning")}
      </div>
      <div class="p-3">
        <div class="row g-2 mb-3">
          ${[1, 2, 3].map((i) => `<div class="col-4"><div class="image-ph" style="height:92px;border-radius:2px">${img("Property photo " + i)}</div></div>`).join("")}
        </div>
        ${[["Property address", "Sabang Beach Road, Puerto Galera, Oriental Mindoro 5203"],
           ["Business name", "Kalachuchi Hospitality Inc."],
           ["Contact person", "Isabel Cruz · General manager"],
           ["Contact details", "isabel@casakalachuchi.ph · +63 918 442 7710"],
           ["Rooms & rate plan", "12 rooms · ₱3,200 – ₱6,800 per night"]]
          .map(([l, v]) => `<div class="p-2 rounded-1 mb-2" style="background:var(--dp-soft)"><div style="font-size:.56rem;letter-spacing:.12em;font-weight:700;color:var(--dp-muted)">${l.toUpperCase()}</div><div style="font-size:.8rem;color:var(--dp-charcoal)">${v}</div></div>`).join("")}

        <div class="kicker mt-3 mb-2">Submitted documents</div>
        <div class="row g-2">
          ${[["Business registration (SEC / DTI)", true], ["Mayor's permit 2025", true], ["BIR certificate of registration", true], ["Owner's valid ID", true], ["Property photos (12)", true], ["Bank account verification", false]]
            .map(([t, ok]) => `
              <div class="col-md-6">
                <div class="d-flex justify-content-between align-items-center p-2 border border-line rounded-1">
                  <span style="font-size:.76rem"><i class="bi bi-${ok ? "check-circle-fill text-success" : "dash-circle text-warning"} me-2"></i>${t}</span>
                  <span style="font-size:.66rem;font-weight:600;color:${ok ? "var(--dp-success)" : "var(--dp-warning)"}">${ok ? "Verified" : "Pending"}</span>
                </div>
              </div>`).join("")}
        </div>

        <div class="d-flex flex-wrap gap-2 mt-3">
          <button class="btn btn-outline-ink btn-sm" data-action="reply">Request information</button>
          <button class="btn btn-danger-soft btn-sm" data-action="reject">Reject</button>
          <button class="btn btn-success-soft btn-sm ms-auto" data-action="approve">Approve property</button>
        </div>
      </div>
    </div>
  </div>
</div>`,
  });

export const adminReservations = () =>
  appShell({
    title: "Platform reservations",
    subtitle: "12,684 reservations · 14 disputed",
    role: "admin",
    active: "admin-reservations.html",
    body: `
<div class="row g-3 mb-3">
  ${[["All reservations", "12,684", "+9.7% vs prev"], ["Disputed", "14", "under review"], ["Refund pending", "26", peso(482300) + " value"], ["Avg. booking value", peso(14698), "+4.2% vs prev"]]
    .map(([l, v, n], i) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${i === 1 ? "down" : i === 2 ? "" : "up"}">${n}</div></div></div>`).join("")}
</div>

<div class="p-2 rounded-1 mb-3 d-flex gap-2 align-items-start" style="background:#fbebea;font-size:.76rem;color:#a83f3c">
  <i class="bi bi-exclamation-triangle"></i>
  <span>1 reservation needs a decision today: <strong>DR-48184</strong> — guest disputes a no-show charge of ₱38,100. Documentation due by 18 March.</span>
</div>

<div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
  <div class="d-flex flex-wrap gap-2 align-items-center">
    <input class="form-control" placeholder="Search reference or guest" style="max-width:230px" data-table-search="#mainTable" aria-label="Search">
    <div class="pill-group">${["All", "Disputed", "Refund pending", "Cancelled"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>Export</button>
  </div>
</div>

<div class="table-wrap">
  <table class="table-app" id="mainTable">
    <thead><tr><th>Reservation</th><th>Guest</th><th>Property</th><th>Dates</th><th>Gross</th><th>Commission</th><th>Status</th></tr></thead>
    <tbody>
      ${[["DR-48213", "Camille Reyes", "DressPH Ocean Resort", "12–16 Mar", 37856, 4543, "Confirmed"],
         ["DR-48210", "Marco Lim", "DressPH Ocean Resort", "12–14 Mar", 27600, 3312, "Confirmed"],
         ["DR-48204", "Priya Nair", "Azure Coast Resort", "20–24 Mar", 52140, 6257, "Pending"],
         ["DR-48184", "Hannah Villanueva", "Bohol Tropical Haven", "02–05 Mar", 38100, 4572, "Disputed"],
         ["DR-48179", "Daniel Okafor", "Siargao Palm Escape", "14–16 Mar", 19200, 2304, "Refunded"]]
        .map(([ref, g, p, d, gross, comm, s]) => `
          <tr><td style="font-weight:600;color:var(--dp-ink)">${ref}</td><td>${g}</td><td>${p}</td><td class="muted">${d}</td>
          <td>${peso(gross)}</td><td style="font-weight:600">${peso(comm)}</td>
          <td>${badge(s, s === "Confirmed" ? "success" : s === "Pending" ? "warning" : s === "Disputed" ? "error" : "neutral")}</td></tr>`).join("")}
    </tbody>
  </table>
</div>`,
  });

export const adminCommissions = () =>
  appShell({
    title: "Commissions & revenue",
    subtitle: "Gross ₱186.4M · commission ₱22.4M · pending settlement ₱4.8M",
    role: "admin",
    active: "admin-commissions.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Gross transaction value", peso(186400000), "+11.2% vs prev"], ["Platform commission", peso(22400000), "12.0% average"], ["Partner payouts", peso(163200000), "settled this quarter"], ["Pending settlement", peso(4800000), "due 20 Mar"]]
    .map(([l, v, n], i) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${i === 3 ? "" : "up"}">${n}</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-8">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line"><div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Commission revenue</div><div style="font-size:.7rem;color:var(--dp-muted)">Last 12 months · PHP</div></div>
      <div class="p-3">${barChart([148, 158, 152, 168, 176, 172, 186, 196, 190, 208, 214, 224], { height: 190, labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"], highlightIndex: 11 })}</div>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Commission bands</span></div>
      ${[["Standard partners", "12.0%", "412 properties"], ["Premium partners", "10.0%", "38 properties"], ["New partner (year 1)", "8.0%", "64 properties"], ["Long-stay bookings", "9.0%", "over 7 nights"]]
        .map(([l, v, n]) => `<div class="d-flex justify-content-between align-items-center p-2 border-bottom border-line"><div><div style="font-size:.78rem;font-weight:500;color:var(--dp-ink)">${l}</div><div style="font-size:.66rem;color:var(--dp-muted)">${n}</div></div><b style="color:var(--dp-teal)">${v}</b></div>`).join("")}
    </div>
  </div>
</div>

<div class="table-wrap" id="payouts">
  <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Partner settlements</span><span class="muted" style="font-size:.72rem">Cycle closes 20 March 2025</span></div>
  <table class="table-app">
    <thead><tr><th>Partner</th><th>Property</th><th>Gross</th><th>Commission</th><th>Net payout</th><th>Status</th></tr></thead>
    <tbody>
      ${[["DressPH Ocean Resort", "El Nido", 4286400, 514368, 3772032, "Ready"],
         ["Azure Coast Resort", "Boracay", 6120800, 734496, 5386304, "Ready"],
         ["Siargao Palm Escape", "General Luna", 2884200, 346104, 2538096, "In review"],
         ["Bohol Tropical Haven", "Panglao", 3412600, 409512, 3003088, "Ready"],
         ["Cebu Grand Waterfront", "Cebu City", 5208000, 624960, 4583040, "Held"]]
        .map(([p, d, g, c, n, s]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${p}</td><td class="muted">${d}</td><td>${peso(g)}</td><td class="muted">−${peso(c)}</td><td style="font-weight:600">${peso(n)}</td><td>${badge(s, s === "Ready" ? "success" : s === "In review" ? "warning" : "neutral")}</td></tr>`).join("")}
    </tbody>
  </table>
</div>`,
  });

export const adminContent = () =>
  appShell({
    title: "Destinations & content",
    subtitle: "12 destinations · 6 travel guides · 3 homepage sections",
    role: "admin",
    active: "admin-content.html",
    body: `
<ul class="nav nav-tabs mb-3">
  ${["Destinations", "Travel guides", "Homepage sections"].map((t, i) => `<li class="nav-item"><button class="nav-link ${i === 0 ? "active" : ""}" data-bs-toggle="tab" data-bs-target="#ct${i}">${t}</button></li>`).join("")}
</ul>
<div class="tab-content">
  <div class="tab-pane fade show active" id="ct0">
    <div class="row g-3">
      <div class="col-lg-7">
        <div class="table-wrap">
          <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
            <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Destinations</span>
            <button class="btn btn-brand btn-sm" data-action="save"><i class="bi bi-plus-lg me-1"></i>Add destination</button>
          </div>
          <table class="table-app">
            <thead><tr><th>Destination</th><th>Stays</th><th>Status</th><th>Featured</th></tr></thead>
            <tbody>
              ${[["El Nido, Palawan", 116, "Published", true], ["Boracay, Aklan", 204, "Published", true], ["Siargao, Surigao del Norte", 88, "Published", true], ["Coron, Palawan", 64, "Published", false], ["Camiguin", 34, "Draft", false], ["La Union", 52, "Published", false]]
                .map(([n, s, st, feat]) => `
                  <tr>
                    <td><div class="d-flex align-items-center gap-2"><div class="image-ph" style="width:34px;height:26px;border-radius:2px">${img(n)}</div><div><div style="font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.64rem;color:var(--dp-muted)">/destinations/${n.split(",")[0].toLowerCase().replace(/\s/g, "-")}</div></div></div></td>
                    <td>${s}</td><td>${badge(st, st === "Published" ? "success" : "neutral")}</td>
                    <td><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" ${feat ? "checked" : ""} aria-label="Featured"></div></td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card">
          <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Editing · El Nido</span>${badge("Live", "success")}</div>
          <div class="p-3">
            <div class="mb-2"><label class="form-label">Title</label><input class="form-control" value="El Nido"></div>
            <div class="mb-2"><label class="form-label">Region</label><input class="form-control" value="Palawan · Luzon"></div>
            <div class="mb-2"><label class="form-label">Travel description</label><textarea class="form-control" rows="4">Limestone towers over turquoise water, 45 islands in Bacuit Bay, and a town that still closes early enough to hear the sea.</textarea></div>
            <div class="mb-2"><label class="form-label">Hero image</label><div class="image-ph" style="height:96px;border-radius:2px">${img("El Nido hero")}</div></div>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="muted" style="font-size:.7rem">116 linked stays · updated 14 Mar</span>
              <div class="d-flex gap-2">
                <button class="btn btn-outline-ink btn-sm" data-action="reject">Unpublish</button>
                <button class="btn btn-brand btn-sm" data-action="save">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="tab-pane fade" id="ct1">
    <div class="table-wrap">
      <table class="table-app">
        <thead><tr><th>Guide</th><th>Destination</th><th>Status</th><th>Updated</th><th class="text-end">Actions</th></tr></thead>
        <tbody>
          ${[["The best five days in El Nido", "El Nido", "Published", "14 Mar 2025"], ["When to book Boracay", "Boracay", "Published", "09 Mar 2025"], ["Benguet's coffee country", "Baguio", "Draft", "02 Mar 2025"], ["Panglao with children", "Panglao", "Published", "21 Feb 2025"]]
            .map(([g, d, s, u]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${g}</td><td>${d}</td><td>${badge(s, s === "Published" ? "success" : "neutral")}</td><td class="muted">${u}</td><td class="text-end"><button class="btn btn-outline-ink btn-sm" data-action="save">Edit</button></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
  <div class="tab-pane fade" id="ct2">
    <div class="row g-3">
      ${[["Hero", "Discover the Philippines. Stay Extraordinary.", true], ["Why book with DRESSPH", "Four value props", true], ["Testimonials", "3 quotes · 4.9 average", true], ["Newsletter", "Monthly letter", false]]
        .map(([t, d, on]) => `<div class="col-md-6"><div class="card p-3 d-flex justify-content-between align-items-center flex-row"><div><div style="font-weight:600;color:var(--dp-ink);font-size:.86rem">${t}</div><div class="muted" style="font-size:.72rem">${d}</div></div><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" ${on ? "checked" : ""}></div></div></div>`).join("")}
    </div>
  </div>
</div>`,
  });

export const adminSupport = () =>
  appShell({
    title: "Support tickets",
    subtitle: "42 open · 26 pending reply · 1,842 resolved this month",
    role: "admin",
    active: "admin-support.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Open", "42", "6 urgent"], ["Pending guest reply", "26", "avg 3h waiting"], ["Resolved this month", "1,842", "+8.4% vs prev"], ["Avg. first response", "8m 20s", "target under 15m"]]
    .map(([l, v, n], i) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${i === 0 ? "down" : "up"}">${n}</div></div></div>`).join("")}
</div>

<div class="row g-3">
  <div class="col-lg-4">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Inbox · 42 open</span>
        <span class="badge-soft badge-neutral">Urgent first</span>
      </div>
      ${[["Refund requested for cancelled stay", "Camille Reyes · DR-48184", "12m", "Urgent", true],
         ["Airport transfer not confirmed", "Marco Lim · DR-48210", "48m", "High"],
         ["Can we add a third guest?", "Priya Nair · DR-48204", "2h", "Normal"],
         ["Payment charged twice", "Aya Tanaka · DR-48191", "4h", "Urgent"],
         ["Invoice needed for company travel", "Daniel Okafor · DR-48179", "Yesterday", "Normal"]]
        .map(([t, g, time, pr, active]) => `
          <button class="d-block w-100 text-start p-2 border-0 border-bottom border-line" style="background:${active ? "var(--dp-soft)" : "transparent"}">
            <div class="d-flex justify-content-between"><span style="font-size:.78rem;font-weight:600;color:var(--dp-ink)"><span class="badge-dot me-1" style="background:${pr === "Urgent" ? "var(--dp-error)" : pr === "High" ? "var(--dp-warning)" : "var(--dp-muted)"};display:inline-block"></span>${t}</span><span class="muted" style="font-size:.66rem">${time}</span></div>
            <div class="d-flex justify-content-between mt-1"><span class="muted" style="font-size:.66rem">${g}</span>${badge(pr, pr === "Urgent" ? "error" : pr === "High" ? "warning" : "neutral")}</div>
          </button>`).join("")}
    </div>
  </div>
  <div class="col-lg-8">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
        <div><div style="font-weight:600;font-size:.88rem;color:var(--dp-ink)">Refund requested for cancelled stay</div><div class="muted" style="font-size:.66rem">#TKT-2841 · Camille Reyes · DR-48184 · opened 12 minutes ago</div></div>
        <div class="d-flex gap-2"><button class="btn btn-outline-ink btn-sm" data-action="reply">Assign</button><button class="btn btn-success-soft btn-sm" data-action="mark-resolved">Resolve</button></div>
      </div>
      <div class="p-3" style="background:var(--dp-bg)">
        ${[["Camille Reyes · Guest · 12 min ago", "I cancelled DR-48184 on 2 March and was told the refund would take 5–7 business days. It has been 12 days and nothing has arrived. Could you check where it is?", "in"],
           ["Mika Reyes · Support · 8 min ago", "Hi Camille — sorry about the wait. I can see the cancellation was processed on 2 March and the refund released to your Visa ending 4242 that day. Some banks hold these for up to 10 business days.", "out"],
           ["Camille Reyes · Guest · 4 min ago", "Thanks — could you send me the refund reference so I can chase it with my bank?", "in"]]
          .map(([meta, text, side]) => `<div class="mb-2 d-flex flex-column ${side === "out" ? "align-items-end" : "align-items-start"}"><div class="msg ${side}" style="max-width:80%">${text}</div><div class="muted" style="font-size:.62rem">${meta}</div></div>`).join("")}
      </div>
      <div class="p-3">
        <div class="pill-group mb-2"><button class="pill active">Reply to guest</button><button class="pill">Internal note</button></div>
        <textarea class="form-control mb-2" rows="3" placeholder="Hi Camille — the refund reference is RF-8842-021. Your bank can trace it with that number…"></textarea>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex gap-3 muted" style="font-size:.72rem"><span><i class="bi bi-paperclip"></i> Attach</span><span><i class="bi bi-lightning"></i> Use template</span></div>
          <button class="btn btn-brand btn-sm" data-action="reply"><i class="bi bi-send me-1"></i>Send reply</button>
        </div>
      </div>
    </div>
  </div>
</div>`,
  });

export const adminSettings = () =>
  appShell({
    title: "System settings",
    subtitle: "General · security · audit log",
    role: "admin",
    active: "admin-settings.html",
    body: `
<div class="row g-3">
  <div class="col-lg-3">
    <div class="card p-2">
      ${["General", "Branding", "Commission", "Currency", "Notifications", "Security", "Permissions"].map((t, i) => `<a class="sb-link ${i === 0 ? "active" : ""}" href="#set" style="color:${i === 0 ? "var(--dp-ink)" : "var(--dp-body)"};background:${i === 0 ? "var(--dp-soft)" : "transparent"}">${t}</a>`).join("")}
    </div>
  </div>
  <div class="col-lg-9">
    <div class="card mb-3" id="set">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">General settings</span><span class="badge-soft badge-success">Saved automatically</span></div>
      <div class="p-3">
        <div class="row g-3 mb-3">
          <div class="col-md-4"><label class="form-label">Platform name</label><input class="form-control" value="DRESSPH HOTELS"></div>
          <div class="col-md-4"><label class="form-label">Support email</label><input class="form-control" value="support@dressphhotels.ph"></div>
          <div class="col-md-4"><label class="form-label">Support hours</label><input class="form-control" value="6:00 AM – 12:00 MN PHT"></div>
        </div>
        <div class="row g-3">
          <div class="col-md-4"><label class="form-label">Default currency</label><select class="form-select"><option>PHP · Philippine peso</option></select></div>
          <div class="col-md-4"><label class="form-label">Commission rate</label><input class="form-control" value="12%"></div>
          <div class="col-md-4"><label class="form-label">Default timezone</label><select class="form-select"><option>Asia/Manila (GMT+8)</option></select></div>
        </div>
        <button class="btn btn-brand btn-sm mt-3" data-action="save">Save changes</button>
      </div>
    </div>

    <div class="card mb-3">
      <div class="p-3 border-bottom border-line"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Security & notifications</span></div>
      <div class="p-3">
        ${[["Require 2FA for administrators", "Applies to all 14 admin accounts", true],
           ["Email alerts for disputes", "Sent to operations@dressphhotels.ph", true],
           ["Daily payout digest", "07:00 PHT to finance team", true],
           ["Allow partner self-onboarding", "Applications still require approval", false]]
          .map(([t, d, on]) => `<div class="d-flex justify-content-between align-items-center py-3 border-bottom border-line"><div><div style="font-size:.82rem;font-weight:500;color:var(--dp-ink)">${t}</div><div style="font-size:.7rem;color:var(--dp-muted)">${d}</div></div><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" ${on ? "checked" : ""}></div></div>`).join("")}
      </div>
    </div>

    <div class="table-wrap" id="audit">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Audit log</span><span class="muted" style="font-size:.72rem">Administrator actions · last 24 hours</span></div>
      <table class="table-app">
        <thead><tr><th>Time</th><th>Admin</th><th>Action</th><th>IP address</th><th>Target</th></tr></thead>
        <tbody>
          ${[["14:32", "Joel Dizon", "Approved hotel partner", "112.198.4.21", "Terraza Siargao"],
             ["13:48", "Joel Dizon", "Updated commission settings", "112.198.4.21", "Global settings"],
             ["11:12", "Mika Reyes", "Issued refund ₱38,100", "112.198.4.77", "DR-48184"],
             ["10:05", "Paolo Dizon", "Published destination", "112.198.4.33", "Camiguin"],
             ["09:41", "Joel Dizon", "Suspended user account", "112.198.4.21", "tomas.ruiz@gmail.com"]]
            .map(([t, a, act, ip, target]) => `<tr><td class="muted">${t}</td><td style="font-weight:500">${a}</td><td>${act}</td><td class="muted">${ip}</td><td class="muted">${target}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
</div>`,
  });
