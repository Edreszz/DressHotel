import { appShell, img, badge, kpi, peso } from "./layout.mjs";
import { lineChart, barChart, donut } from "./charts.mjs";

const RESPECTIVE_ROWS = [
  ["DR-48213", "Camille Reyes", "Deluxe Garden Room", "12 Mar → 16 Mar", 2, "Paid", "Confirmed", 37856],
  ["DR-48210", "Marco Lim", "Ocean Suite", "12 Mar → 14 Mar", 2, "Paid", "Confirmed", 27600],
  ["DR-48204", "Priya Nair", "Deluxe Garden Room", "12 Mar → 19 Mar", 3, "Deposit", "Pending", 52140],
  ["DR-48198", "Tomás Ruiz", "Cliff Villa", "13 Mar → 15 Mar", 2, "Paid", "Confirmed", 40900],
  ["DR-48191", "Aya Tanaka", "Deluxe Garden Room", "13 Mar → 17 Mar", 1, "Unpaid", "Pending", 33800],
  ["DR-48184", "Hannah Villanueva", "Ocean Suite", "14 Mar → 18 Mar", 2, "Refunded", "Cancelled", 38100],
  ["DR-48179", "Daniel Okafor", "Family Loft", "14 Mar → 16 Mar", 4, "Paid", "Confirmed", 19200],
];

const payTone = { Paid: "success", Deposit: "warning", Unpaid: "error", Refunded: "neutral" };
const statTone = { Confirmed: "success", Pending: "warning", Cancelled: "error" };

const reservationRows = (rows) =>
  rows
    .map(
      ([ref, guest, room, dates, guests, pay, status, total]) => `
      <tr>
        <td><div style="font-weight:600;color:var(--dp-ink)">${ref}</div><div style="font-size:.66rem;color:var(--dp-muted)">Direct website</div></td>
        <td><div class="d-flex align-items-center gap-2"><span class="avatar">${guest.split(" ").map((x) => x[0]).join("")}</span><div><div style="font-weight:500">${guest}</div><div style="font-size:.66rem;color:var(--dp-muted)">${guest.split(" ")[0].toLowerCase()}@email.com</div></div></div></td>
        <td>${room}</td><td>${dates}</td><td>${guests}</td>
        <td>${badge(pay, payTone[pay])}</td>
        <td>${badge(status, statTone[status])}</td>
        <td class="text-end" style="font-weight:600">${peso(total)}</td>
        <td class="text-end"><a href="partner-reservations.html" class="text-muted"><i class="bi bi-three-dots"></i></a></td>
      </tr>`
    )
    .join("");

const toolbar = (placeholder, extra = "") => `
<div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
  <div class="d-flex flex-wrap gap-2 align-items-center">
    <input class="form-control" placeholder="${placeholder}" style="max-width:240px" data-table-search="#mainTable" aria-label="Search">
    ${extra}
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>Export</button>
    <button class="btn btn-brand btn-sm" data-action="confirm"><i class="bi bi-plus-lg me-1"></i>New</button>
  </div>
</div>`;

/* -------------------------------------------------------------- dashboard */
export const partnerDashboard = () =>
  appShell({
    title: "Overview",
    subtitle: "Saturday, 15 March 2025 · Updated 4 minutes ago",
    role: "partner",
    active: "partner.html",
    body: `
<div class="d-flex flex-wrap gap-2 justify-content-between mb-3">
  <div class="pill-group">
    ${["Today", "7 days", "30 days", "90 days"].map((t, i) => `<button class="pill ${i === 2 ? "active" : ""}">${t}</button>`).join("")}
  </div>
  <div class="d-flex gap-2">
    <a class="btn btn-outline-ink btn-sm" href="partner-analytics.html"><i class="bi bi-graph-up me-1"></i>Analytics</a>
    <a class="btn btn-brand btn-sm" href="partner-reservations.html">Reservations</a>
  </div>
</div>

<div class="row g-3 mb-3">
  ${[
    ["Total revenue", peso(4286400), "+12.4% vs prev 30 days", "up"],
    ["Reservations", "1,284", "+8.1% vs prev 30 days", "up"],
    ["Occupancy rate", "82.4%", "-2.3% vs prev 30 days", "down"],
    ["Average daily rate", peso(6940), "+4.7% vs prev 30 days", "up"],
    ["Avg. booking value", peso(18320), "+2.9% vs prev 30 days", "up"],
    ["RevPAR", peso(5718), "+6.1% vs prev 30 days", "up"],
  ].map(([l, v, n, t]) => `<div class="col-6 col-lg-4"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${t}"><i class="bi bi-arrow-${t === "up" ? "up" : "down"}-right me-1"></i>${n}</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-8">
    <div class="card hnadle h-100">
      <div class="d-flex justify-content-between align-items-center p-3 border-bottom border-line">
        <div><div style="font-weight:600;color:var(--dp-ink);font-size:.9rem">Revenue overview</div><div style="font-size:.7rem;color:var(--dp-muted)">Net of platform commission · PHP</div></div>
        <div class="pill-group"><button class="pill active">Revenue</button><button class="pill">Bookings</button><button class="pill">ADR</button></div>
      </div>
      <div class="p-3">
        ${lineChart([210, 240, 228, 265, 250, 286, 275, 310, 296, 322, 340, 355], { height: 180, labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"] })}
      </div>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line"><div style="font-weight:600;color:var(--dp-ink);font-size:.9rem">Booking sources</div></div>
      <div class="p-3 d-flex flex-column align-items-center">
        ${donut([[58, "var(--dp-teal)"], [22, "var(--dp-navy)"], [12, "var(--dp-gold)"], [8, "var(--dp-line)"]], { center: "1,284<br><span style='font-weight:400;font-size:.66rem;color:var(--dp-muted)'>bookings</span>" })}
        <div class="w-100 mt-3">
          ${[["Direct website", "58%", "var(--dp-teal)"], ["DRESSPH marketplace", "22%", "var(--dp-navy)"], ["Returning guests", "12%", "var(--dp-gold)"], ["Travel agents", "8%", "var(--dp-line)"]]
            .map(([l, v, c]) => `<div class="d-flex justify-content-between align-items-center py-1" style="font-size:.76rem"><span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${c};margin-right:.4rem"></span>${l}</span><b style="color:var(--dp-ink)">${v}</b></div>`).join("")}
        </div>
      </div>
    </div>
  </div>
</div>

<div class="row g-3">
  <div class="col-lg-8">
    <div class="table-wrap">
      <div class="d-flex justify-content-between align-items-center p-3 border-bottom border-line">
        <div><div style="font-weight:600;color:var(--dp-ink);font-size:.9rem">Recent reservations</div><div style="font-size:.7rem;color:var(--dp-muted)">Last 7 days · 68 reservations</div></div>
        <a class="btn btn-outline-ink btn-sm" href="partner-reservations.html">View all</a>
      </div>
      <div class="table-responsive">
        <table class="table-app" id="mainTable">
          <thead><tr><th>Reservation</th><th>Guest</th><th>Room</th><th>Dates</th><th>Guests</th><th>Payment</th><th>Status</th><th class="text-end">Total</th><th></th></tr></thead>
          <tbody>${reservationRows(RESPECTIVE_ROWS.slice(0, 5))}</tbody>
        </table>
      </div>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="card mb-3">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Today · 15 March</span><span class="muted" style="font-size:.72rem">6 in · 4 out</span></div>
      <div class="p-3">
        <div class="kicker mb-2">Check-ins · from 2:00 PM</div>
        ${["Camille Reyes · DGR 204", "Marco Lim · OS 108", "Priya Nair · DGR 210"].map((g) => `<div class="d-flex align-items-center gap-2 py-1" style="font-size:.78rem"><span class="avatar" style="width:22px;height:22px;font-size:.6rem">${g[0]}</span>${g}</div>`).join("")}
        <div class="kicker mb-2 mt-3">Check-outs · until 12:00 PM</div>
        ${["Isabel Cruz · OS 205", "Tomás Ruiz · CV 01"].map((g) => `<div class="d-flex align-items-center gap-2 py-1" style="font-size:.78rem"><span class="avatar" style="width:22px;height:22px;font-size:.6rem">${g[0]}</span>${g}</div>`).join("")}
      </div>
    </div>
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Quick actions</div>
      ${[["plus", "New reservation", "partner-reservations.html"], ["door-closed", "Update room availability", "partner-rooms.html"], ["percent", "Create a promotion", "partner-promotions.html"], ["download", "Export monthly report", "partner-analytics.html"]]
        .map(([ic, t, href]) => `<a class="d-flex justify-content-between align-items-center py-2 text-decoration-none" href="${href}" style="font-size:.8rem;color:var(--dp-body)"><span><i class="bi bi-${ic} me-2 text-teal"></i>${t}</span><i class="bi bi-chevron-right" style="font-size:.7rem;color:var(--dp-line)"></i></a>`).join("")}
    </div>
  </div>
</div>`,
  });

/* ------------------------------------------------------------ reservations */
export const partnerReservations = () =>
  appShell({
    title: "Reservations",
    subtitle: "1,284 reservations · 68 arriving this week",
    role: "partner",
    active: "partner-reservations.html",
    body: `
${toolbar("Search guest, ID or room", `
  <div class="pill-group">
    ${["All (1284)", "Arriving (18)", "In-house (42)", "Departing (11)"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}
  </div>`)}
<div class="d-flex flex-wrap gap-3 align-items-center p-2 rounded-1 mb-3" style="background:#edf3f1;border:1px solid #cfe3dc;font-size:.78rem">
  <input type="checkbox" class="form-check-input mt-0" checked aria-label="Select all">
  <strong>3 reservations selected</strong>
  <a href="#" onclick="event.preventDefault();dpToast('3 reservations confirmed')">Confirm</a>
  <a href="#" onclick="event.preventDefault();dpToast('Checked in')">Check in</a>
  <a href="#" onclick="event.preventDefault();dpToast('Message sent')">Send message</a>
  <a href="#" onclick="event.preventDefault();dpToast('Cancelled')" class="text-danger">Cancel</a>
  <span class="ms-auto muted">Clear selection</span>
</div>
<div class="table-wrap">
  <div class="table-responsive">
    <table class="table-app" id="mainTable">
      <thead><tr><th style="width:32px"></th><th>Reservation</th><th>Guest</th><th>Room</th><th>Dates</th><th>Guests</th><th>Payment</th><th>Status</th><th class="text-end">Total</th><th></th></tr></thead>
      <tbody>
        ${RESPECTIVE_ROWS.map(([ref, guest, room, dates, guests, pay, status, total]) => `
          <tr>
            <td><input type="checkbox" class="form-check-input" aria-label="Select ${ref}"></td>
            <td><div style="font-weight:600;color:var(--dp-ink)">${ref}</div><div style="font-size:.66rem;color:var(--dp-muted)">Direct website</div></td>
            <td><div class="d-flex align-items-center gap-2"><span class="avatar">${guest.split(" ").map((x) => x[0]).join("")}</span><div><div style="font-weight:500">${guest}</div><div style="font-size:.66rem;color:var(--dp-muted)">${guest.split(" ")[0].toLowerCase()}@email.com</div></div></div></td>
            <td>${room}</td><td>${dates}</td><td>${guests}</td>
            <td>${badge(pay, payTone[pay])}</td><td>${badge(status, statTone[status])}</td>
            <td class="text-end" style="font-weight:600">${peso(total)}</td>
            <td class="text-end"><button class="btn btn-ghost p-0" data-bs-toggle="dropdown"><i class="bi bi-three-dots"></i></button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#" data-action="confirm">Confirm booking</a></li>
                <li><a class="dropdown-item" href="#" onclick="event.preventDefault();dpToast('Modify form opens')">Modify booking</a></li>
                <li><a class="dropdown-item" href="#" onclick="event.preventDefault();dpToast('Reservation printed')">Print reservation</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item text-danger" href="#" data-action="cancel">Cancel booking</a></li>
              </ul>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>
  </div>
  <div class="d-flex flex-wrap justify-content-between align-items-center p-3 border-top border-line">
    <span class="muted" style="font-size:.74rem" data-row-count>7 results</span>
    <ul class="pagination pagination-sm mb-0">
      <li class="page-item disabled"><a class="page-link" href="#">‹</a></li>
      <li class="page-item active"><a class="page-link" href="#">1</a></li>
      <li class="page-item"><a class="page-link" href="#">2</a></li>
      <li class="page-item"><a class="page-link" href="#">184</a></li>
      <li class="page-item"><a class="page-link" href="#">›</a></li>
    </ul>
  </div>
</div>`,
  });

/* ----------------------------------------------------------------- calendar */
export const partnerCalendar = () =>
  appShell({
    title: "Booking calendar",
    subtitle: "March 2025 · 42 rooms · 82% occupancy",
    role: "partner",
    active: "partner-calendar.html",
    body: `
<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
  <div class="d-flex align-items-center gap-2">
    <div class="pill-group"><button class="pill" id="calPrev"><i class="bi bi-chevron-left"></i></button><button class="pill" id="calNext"><i class="bi bi-chevron-right"></i></button></div>
    <h2 class="h5 mb-0" id="calTitle">March 2025</h2>
    <span class="chip">Today · 15 Mar</span>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="block"><i class="bi bi-slash-circle me-1"></i>Block dates</button>
    <a class="btn btn-brand btn-sm" href="partner-reservations.html">Reservations</a>
  </div>
</div>

<div class="d-flex flex-wrap gap-3 align-items-center mb-2" style="font-size:.72rem">
  <span class="kicker">Occupancy</span>
  ${[["#e6f2ed", "Under 50%", "#172b36"], ["#bbdccb", "50–75%", "#172b36"], ["#6fb08f", "75–95%", "#fff"], ["#2d7374", "Sold out", "#fff"]]
    .map(([c, l, fg]) => `<span class="d-inline-flex align-items-center gap-1"><span style="width:10px;height:10px;border-radius:2px;background:${c};display:inline-block"></span>${l}</span>`).join("")}
</div>

<div class="cal mb-3" id="calendarGrid"></div>

<div class="row g-3">
  <div class="col-lg-7">
    <div class="card">
      <div class="d-flex justify-content-between p-3 border-bottom border-line">
        <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Arrivals · <span id="selectedDay">15 March</span></span>
        <a href="partner-reservations.html" style="font-size:.74rem;font-weight:600">Open day view</a>
      </div>
      <div class="p-3">
        ${[["Camille Reyes", "DGR 204", "2:00 PM"], ["Marco Lim", "OS 108", "2:30 PM"], ["Priya Nair", "DGR 210", "3:00 PM"], ["Tomás Ruiz", "CV 01", "3:30 PM"]]
          .map(([g, r, t]) => `<div class="d-flex align-items-center gap-2 py-2 border-bottom border-line" style="font-size:.8rem"><span class="avatar" style="width:24px;height:24px;font-size:.62rem">${g[0]}</span><span class="flex-grow-1">${g}</span><span class="muted">${r}</span><b>${t}</b></div>`).join("")}
      </div>
    </div>
  </div>
  <div class="col-lg-5">
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">This month</div>
      ${[["Occupancy", "82.4%", "var(--dp-success)"], ["Room nights sold", "1,038", ""], ["Arrivals", "68", ""], ["Departures", "64", ""], ["Maintenance blocks", "3 nights", "var(--dp-error)"]]
        .map(([l, v, c]) => `<div class="d-flex justify-content-between py-2 border-bottom border-line" style="font-size:.8rem"><span class="muted">${l}</span><b style="color:${c || "var(--dp-ink)"}">${v}</b></div>`).join("")}
    </div>
  </div>
</div>`,
  });

/* -------------------------------------------------------------------- rooms */
export const partnerRooms = () =>
  appShell({
    title: "Room management",
    subtitle: "6 room types · 42 rooms · 3 out of service",
    role: "partner",
    active: "partner-rooms.html",
    body: `
${toolbar("Search room type or number", `
  <div class="pill-group">${["All rooms", "Available", "Out of service"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>`)}
<div class="row g-3">
  ${[
    ["Deluxe Garden Room", "DGR · Rooms 101–116", "16 rooms", "2 guests", "1 king", 8450, "14 available", "hotel"],
    ["Ocean Suite", "OS · Rooms 201–210", "10 rooms", "3 guests", "1 king + sofa", 12900, "9 available", "hotel"],
    ["Cliff Villa · Plunge Pool", "CV · Villas 01–06", "6 villas", "3 guests", "1 king", 18600, "4 available", "hotel"],
    ["Family Loft", "FL · Rooms 301–306", "6 rooms", "5 guests", "2 queen + bunk", 9800, "6 available", "hotel"],
    ["Garden Bungalow", "GB · Bungalows 1–4", "4 bungalows", "2 guests", "1 queen", 6200, "2 out of service", "hotel"],
  ].map(([n, code, count, cap, bed, price, avail]) => `
    <div class="col-md-6 col-xl-4">
      <div class="card h-100 overflow-hidden">
        <div class="image-ph position-relative" style="height:130px">
          ${img(n)}
          <span class="badge-soft ${String(avail).includes("out") ? "badge-error" : "badge-success"}" style="position:absolute;top:10px;left:10px">${avail}</span>
        </div>
        <div class="p-3">
          <div class="d-flex justify-content-between align-items-start">
            <h4 class="mb-0" style="font-size:1rem">${n}</h4>
            <button class="btn btn-ghost p-0" data-bs-toggle="dropdown"><i class="bi bi-three-dots-vertical"></i></button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><a class="dropdown-item" href="#" data-action="save">Edit room</a></li>
              <li><a class="dropdown-item" href="#" data-action="save">Duplicate</a></li>
              <li><a class="dropdown-item" href="#" onclick="event.preventDefault();dpToast('Availability updated')">Update availability</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item text-danger" href="#" onclick="event.preventDefault();dpToast('Room archived')">Delete</a></li>
            </ul>
          </div>
          <div style="font-size:.7rem;color:var(--dp-muted)">${code} · ${count}</div>
          <div class="d-flex gap-3 mt-2" style="font-size:.72rem;color:var(--dp-charcoal)">
            <span><i class="bi bi-people me-1 text-teal"></i>${cap}</span><span><i class="bi bi-door-closed me-1 text-teal"></i>${bed}</span>
          </div>
          <div class="d-flex justify-content-between align-items-end pt-2 mt-2 border-top border-line">
            <div><span style="font-size:.95rem;font-weight:600;color:var(--dp-ink)">${peso(price)}</span> <small class="muted">base / night</small></div>
          </div>
          <div class="d-flex gap-2 mt-2">
            <button class="btn btn-brand btn-sm flex-fill" data-bs-toggle="modal" data-bs-target="#roomModal">Edit</button>
            <a class="btn btn-outline-ink btn-sm flex-fill" href="partner-pricing.html">Rates</a>
          </div>
        </div>
      </div>
    </div>`).join("")}
</div>

<div class="modal fade" id="roomModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header border-line"><h5 class="modal-title">Add a room type</h5><button class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">
        <div class="mb-3"><label class="form-label">Room type name</label><input class="form-control" value="Garden Bungalow"></div>
        <div class="mb-3"><label class="form-label">Base rate (PHP)</label><input class="form-control" value="6,200"></div>
        <div class="mb-1"><label class="form-label">Rooms in this type</label><input class="form-control is-invalid" value="4"><div class="invalid-feedback">Enter between 1 and 50</div></div>
      </div>
      <div class="modal-footer border-line">
        <button class="btn btn-outline-ink btn-sm" data-bs-dismiss="modal">Cancel</button>
        <button class="btn btn-brand btn-sm" data-bs-dismiss="modal" data-action="save">Save room</button>
      </div>
    </div>
  </div>
</div>`,
  });

/* ------------------------------------------------------------------ pricing */
export const partnerPricing = () =>
  appShell({
    title: "Inventory & pricing",
    subtitle: "Rates for 12–23 March 2025 · PHP",
    role: "partner",
    active: "partner-pricing.html",
    body: `
<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
  <div class="d-flex flex-wrap gap-2">
    <select class="form-select" style="width:auto"><option>All room types</option><option>Deluxe Garden Room</option><option>Ocean Suite</option></select>
    <div class="pill-group">${["Standard", "Seasonal", "Weekend", "Promotional"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" onclick="dpToast('Bulk update panel opens')">Bulk update</button>
    <button class="btn btn-brand btn-sm" data-action="save">Save changes</button>
  </div>
</div>

<div class="table-wrap mb-3">
  <div class="table-responsive">
    <table class="table-app" style="min-width:1000px">
      <thead>
        <tr>
          <th>Room type</th>
          ${["12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23"].map((d, i) => `<th class="text-center" style="${[3, 4, 10, 11].includes(i) ? "background:rgba(197,164,109,.12)" : ""}">${["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}<br><span style="color:var(--dp-ink)">${d}</span></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${[["Deluxe Garden Room", 8450], ["Ocean Suite", 12900], ["Cliff Villa", 18600], ["Family Loft", 9800], ["Garden Bungalow", 6200]]
          .map(([n, base]) => `
            <tr>
              <td><div style="font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.66rem;color:var(--dp-muted)">Base ${peso(base)} · min 2 nights</div></td>
              ${Array.from({ length: 12 }, (_, i) => {
                const peak = i >= 3 && i <= 5;
                const weekend = [2, 3, 9, 10].includes(i);
                const rate = Math.round((base * (peak ? 1.35 : weekend ? 1.18 : 1)) / 10) * 10;
                return `<td class="text-center" style="${peak ? "background:#fbebea" : weekend ? "background:rgba(197,164,109,.08)" : ""}">
                  <input class="form-control form-control-sm text-center border-0 bg-transparent p-0" value="${rate.toLocaleString("en-PH")}" style="font-size:.76rem;font-weight:600;color:${peak ? "var(--dp-error)" : "var(--dp-ink)"}">
                  <div style="font-size:.58rem;color:var(--dp-muted)">${peak ? "min 3" : "min 2"}</div></td>`;
              }).join("")}
            </tr>`).join("")}
      </tbody>
    </table>
  </div>
</div>

<div class="row g-3">
  <div class="col-lg-8">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Active rate rules</span><button class="btn btn-outline-ink btn-sm" onclick="dpToast('New rule form opens')">New rule</button></div>
      <div class="row g-0">
        ${[["Weekend uplift", "+18% · Fri & Sat", "Year round"], ["Peak season", "+35% · 15–17 Mar", "Holy Week 2025"], ["Early-bird", "−12% · 60 days out", "Until 31 Mar"], ["Long stay", "−8% · 5+ nights", "Year round"]]
          .map(([t, d, w]) => `<div class="col-md-3 p-3 border-end border-line"><span class="badge-soft badge-neutral mb-2">${t}</span><div style="font-size:.74rem;color:var(--dp-charcoal)">${d}</div><div style="font-size:.66rem;color:var(--dp-muted)">${w}</div></div>`).join("")}
      </div>
    </div>
  </div>
  <div class="col-lg-4">
    <div class="row g-2">
      ${[["Rooms available tonight", "34 of 42", "8 sold"], ["Minimum stay tonight", "2 nights", "peak rule"], ["Stop-sell dates", "None", "next 30 days"]]
        .map(([l, v, n]) => `<div class="col-12"><div class="kpi"><div class="lbl">${l}</div><div class="val" style="font-size:1.1rem">${v}</div><div class="note">${n}</div></div></div>`).join("")}
    </div>
  </div>
</div>`,
  });

/* ------------------------------------------------------------------- guests */
export const partnerGuests = () =>
  appShell({
    title: "Guests",
    subtitle: "2,148 guest profiles · 186 returning",
    role: "partner",
    active: "partner-guests.html",
    body: `
${toolbar("Search name, email or phone", `<div class="pill-group">${["All guests", "Returning", "VIP", "Has requests"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>`)}
<div class="table-wrap mb-3">
  <div class="table-responsive">
    <table class="table-app" id="mainTable">
      <thead><tr><th>Guest</th><th>Contact</th><th>Country</th><th>Stays</th><th>Total spend</th><th>Last stay</th><th></th></tr></thead>
      <tbody>
        ${[["Camille Reyes", "camille.reyes@gmail.com", "Philippines", 7, 148900, "12 Mar 2025", "VIP", "Repeat guest · ocean view · late check-out"],
           ["Marco Lim", "marco.lim@outlook.com", "Singapore", 4, 92400, "12 Mar 2025", "Returning", "High floor · quiet room"],
           ["Priya Nair", "priya.nair@gmail.com", "India", 2, 61200, "12 Mar 2025", "New", "Honeymoon · vegetarian breakfast"],
           ["Tomás Ruiz", "tomas.ruiz@gmail.com", "Spain", 1, 40900, "13 Mar 2025", "New", "Airport transfer requested"],
           ["Aya Tanaka", "aya.tanaka@gmail.com", "Japan", 3, 78600, "13 Mar 2025", "Returning", "Early check-in · no housekeeping day 1"],
           ["Daniel Okafor", "daniel.okafor@gmail.com", "Nigeria", 5, 58300, "14 Mar 2025", "VIP", "Dive packages · equipment storage"]]
          .map(([n, email, country, stays, spend, last, seg, prefs]) => `
            <tr>
              <td><div class="d-flex align-items-center gap-2"><span class="avatar">${n.split(" ").map((x) => x[0]).join("")}</span><div><div style="font-weight:600;color:var(--dp-ink)">${n} ${badge(seg, seg === "VIP" ? "warning" : seg === "Returning" ? "success" : "neutral")}</div><div style="font-size:.66rem;color:var(--dp-muted)">${prefs}</div></div></div></td>
              <td>${email}</td><td>${country}</td><td>${stays}</td>
              <td style="font-weight:600">${peso(spend)}</td><td class="muted">${last}</td>
              <td class="text-end"><button class="btn btn-ghost p-0" data-action="reply"><i class="bi bi-three-dots"></i></button></td>
            </tr>`).join("")}
      </tbody>
    </table>
  </div>
  <div class="p-3 border-top border-line d-flex justify-content-between align-items-center">
    <span class="muted" style="font-size:.74rem" data-row-count>6 results</span>
    <ul class="pagination pagination-sm mb-0"><li class="page-item disabled"><a class="page-link" href="#">‹</a></li><li class="page-item active"><a class="page-link" href="#">1</a></li><li class="page-item"><a class="page-link" href="#">2</a></li><li class="page-item"><a class="page-link" href="#">358</a></li><li class="page-item"><a class="page-link" href="#">›</a></li></ul>
  </div>
</div>

<div class="row g-3">
  <div class="col-lg-7">
    <div class="card p-3">
      <div class="d-flex align-items-center gap-3 mb-3">
        <span class="avatar avatar-lg" style="background:var(--dp-navy);color:var(--dp-gold)">CR</span>
        <div class="flex-grow-1"><div style="font-family:var(--dp-display);font-size:1.2rem">Camille Reyes</div><div style="font-size:.72rem;color:var(--dp-muted)">Manila, Philippines · member since 2022 · VIP</div></div>
        <button class="btn btn-brand btn-sm" data-action="reply"><i class="bi bi-chat-dots me-1"></i>Message</button>
      </div>
      <div class="row g-2 mb-3">
        ${[["Lifetime spend", peso(148900)], ["Stays", "7"], ["Avg. rating given", "9.4"], ["Nights", "24"]]
          .map(([l, v]) => `<div class="col-6 col-md-3"><div class="p-2 rounded-1" style="background:var(--dp-soft)"><div style="font-size:.62rem;color:var(--dp-muted)">${l}</div><b style="color:var(--dp-ink)">${v}</b></div></div>`).join("")}
      </div>
      <div class="kicker mb-2">Booking history</div>
      ${[["12–16 Mar 2025", "Deluxe Garden Room", "Confirmed"], ["28 Dec–02 Jan", "Ocean Suite", "Completed"], ["14–17 Aug 2024", "Cliff Villa", "Completed"]]
        .map(([d, r, s]) => `<div class="d-flex justify-content-between py-2 border-bottom border-line" style="font-size:.78rem"><span>${d}</span><span class="muted">${r}</span><b style="color:${s === "Confirmed" ? "var(--dp-success)" : "var(--dp-muted)"}">${s}</b></div>`).join("")}
    </div>
  </div>
  <div class="col-lg-5">
    <div class="card p-3 h-100">
      <div class="kicker mb-2">Communication history</div>
      ${[["envelope", "Confirmation sent", "12 Jan 2025 · camille.reyes@gmail.com"], ["chat-dots", "Message from guest", "10 Mar 2025 · asked about airport transfer"], ["reply", "Property reply", "10 Mar 2025 · transfer arranged, 2:00 PM pickup"], ["star", "Review received", "18 Mar 2024 · 9.8"]]
        .map(([ic, t, d]) => `<div class="d-flex gap-2 py-2 border-bottom border-line"><i class="bi bi-${ic} text-teal"></i><div><div style="font-size:.78rem;font-weight:600;color:var(--dp-ink)">${t}</div><div style="font-size:.7rem;color:var(--dp-muted)">${d}</div></div></div>`).join("")}
    </div>
  </div>
</div>`,
  });

/* ------------------------------------------------------------------ reviews */
export const partnerReviews = () =>
  appShell({
    title: "Reviews & reputation",
    subtitle: "312 reviews · 96% response rate",
    role: "partner",
    active: "partner-reviews.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Average rating", "9.2", "+0.3 vs last quarter", "up"], ["Total reviews", "312", "+28 this month", "up"], ["Response rate", "96%", "13 awaiting reply", "down"], ["Avg. response time", "4h 20m", "target under 12h", "up"]]
    .map(([l, v, n, t]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${t}">${n}</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-7">
    <div class="card p-3 h-100">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-3">Rating distribution</div>
      <div class="d-flex align-items-center gap-4 mb-3">
        <div class="display-font" style="font-size:2.6rem">9.2</div>
        <div><div>${"★".repeat(5)}</div><div style="font-size:.74rem;color:var(--dp-muted)">Exceptional · 312 reviews</div><div style="font-size:.72rem;color:var(--dp-success);font-weight:600">+0.3 in the last 90 days</div></div>
      </div>
      ${[[5, 242, 78], [4, 48, 15], [3, 14, 5], [2, 5, 1], [1, 3, 1]]
        .map(([s, c, p]) => `<div class="d-flex align-items-center gap-2 mb-2" style="font-size:.76rem"><span style="width:52px" class="muted">${s} stars</span><div class="progress flex-grow-1"><div class="progress-bar" style="width:${p}%"></div></div><span style="width:36px;text-align:right">${c}</span></div>`).join("")}
    </div>
  </div>
  <div class="col-lg-5">
    <div class="card p-3 h-100">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Category scores</div>
      ${[["Location", "9.6", 96], ["Cleanliness", "9.4", 94], ["Service", "9.1", 91], ["Value for money", "8.8", 88], ["Facilities", "8.9", 89]]
        .map(([l, v, p]) => `<div class="d-flex align-items-center gap-2 mb-2" style="font-size:.76rem"><span style="width:100px" class="muted">${l}</span><div class="progress flex-grow-1"><div class="progress-bar" style="width:${p}%;background:var(--dp-navy)"></div></div><b style="color:var(--dp-ink)">${v}</b></div>`).join("")}
      <div class="mt-2">${lineChart([7.8, 8.1, 8.0, 8.4, 8.5, 8.7, 8.9, 9.1, 9.2], { height: 90, grid: 0 })}</div>
      <div style="font-size:.66rem;color:var(--dp-muted)">Guest rating trend · last 9 months</div>
    </div>
  </div>
</div>

<div class="card">
  <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
    <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Recent reviews</span>
    <div class="pill-group">${["All (28)", "Unanswered (13)", "Reported (1)"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>
  </div>
  ${[["Camille Reyes", "Manila · 16 Mar 2025", "9.8", "We came for four nights and stayed six. The team moved us to a villa when our room's aircon failed, no fuss. Breakfast on the cliff terrace is the memory we brought home.", true],
     ["Daniel Okafor", "Singapore · 14 Mar 2025", "9.0", "Great snorkelling right off the beach and the dive shop is properly run. Wifi is fast enough to work. Only note: the road in is rough after rain.", false],
     ["Aya Tanaka", "Japan · 11 Mar 2025", "8.6", "The villa pool is worth the upgrade at sunset. Breakfast could start earlier for guests catching the 7:00 AM boat to Coron.", false]]
    .map(([n, meta, score, q, replied]) => `
      <div class="p-3 border-bottom border-line">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <div class="d-flex align-items-center gap-2"><span class="avatar">${n[0]}</span><div><div style="font-size:.8rem;font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.66rem;color:var(--dp-muted)">${meta}</div></div></div>
          <div class="d-flex gap-2 align-items-center"><span class="score-pill">${score}</span>${replied ? badge("Replied", "success") : ""}</div>
        </div>
        <p style="font-size:.84rem;line-height:1.7" class="mb-2">${q}</p>
        ${replied
          ? `<div class="p-2 rounded-1" style="background:var(--dp-soft)"><div style="font-size:.58rem;letter-spacing:.12em;color:var(--dp-muted);font-weight:700">YOUR REPLY · Ana Rivera, General manager</div><div style="font-size:.78rem">Thank you Camille — the villa was the least we could do. See you in December.</div></div>`
          : `<div class="d-flex gap-2 align-items-center"><button class="btn btn-brand btn-sm" data-action="reply">Reply</button><button class="btn btn-outline-ink btn-sm" data-action="reply">Thank guest</button><span class="muted" style="font-size:.7rem">Report review</span></div>`}
      </div>`).join("")}
</div>`,
  });

/* --------------------------------------------------------------- promotions */
export const partnerPromotions = () =>
  appShell({
    title: "Promotions",
    subtitle: "3 active · 148 redemptions this month",
    role: "partner",
    active: "partner-promotions.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Active promotions", "3", "2 scheduled"], ["Redemptions", "148", "+32 vs last month"], ["Revenue influenced", peso(412900), "18% of bookings"], ["Avg. discount", "11.4%", "within 15% cap"]]
    .map(([l, v, n]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note">${n}</div></div></div>`).join("")}
</div>

<div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
  <div class="d-flex flex-wrap gap-2 align-items-center">
    <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Active campaigns</span>
    <div class="pill-group">${["All", "Percentage", "Fixed PHP", "Early-bird"].map((t, i) => `<button class="pill ${i === 0 ? "active" : ""}">${t}</button>`).join("")}</div>
  </div>
  <button class="btn btn-brand btn-sm" data-bs-toggle="modal" data-bs-target="#promoModal"><i class="bi bi-plus-lg me-1"></i>Create promotion</button>
</div>

<div class="row g-3 mb-3">
  ${[
    ["Holy Week Escape", "PEAK25", "25% off", "4 nights min", "15 – 22 Apr 2025", "62 / 100", 62, true],
    ["Early-bird June", "EARLY12", "12% off", "60 days ahead", "Until 30 Apr", "41 / 80", 41, true],
    ["Long-stay 5+", "STAY8", "8% off", "5+ nights", "Year round", "45 / unlimited", 45, true],
    ["Rainy season deal", "JUNESEP", "20% off", "1 Jun – 30 Sep", "Starts 1 Jun", "0 / 120", 0, false],
  ].map(([n, code, off, rule, window, red, pct, active]) => `
    <div class="col-md-6 col-xl-3">
      <div class="card p-3 h-100">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div><div style="font-family:var(--dp-display);font-size:1.05rem">${n}</div><div style="font-size:.68rem;color:var(--dp-muted)">${window}</div></div>
          ${badge(active ? "Active" : "Scheduled", active ? "success" : "warning")}
        </div>
        <div class="mb-2"><span style="font-size:1.3rem;font-weight:600;color:var(--dp-ink)">${off}</span> <span class="muted" style="font-size:.72rem">· ${rule}</span></div>
        <div class="d-flex align-items-center gap-2 mb-2">
          <span class="kicker">CODE</span>
          <button class="chip" style="border-style:dashed;font-family:monospace;font-weight:700;letter-spacing:.08em" data-action="copy" data-copy="${code}">${code}</button>
        </div>
        <div class="d-flex justify-content-between" style="font-size:.68rem;color:var(--dp-muted)"><span>Redemptions</span><b style="color:var(--dp-ink)">${red}</b></div>
        <div class="progress my-1"><div class="progress-bar" style="width:${pct}%"></div></div>
        <div class="d-flex gap-2 mt-2">
          <button class="btn btn-brand btn-sm flex-fill" data-bs-toggle="modal" data-bs-target="#promoModal">Edit</button>
          <button class="btn btn-outline-ink btn-sm flex-fill" data-action="save">Duplicate</button>
        </div>
      </div>
    </div>`).join("")}
</div>

<div class="table-wrap">
  <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Campaign performance</span><span class="muted" style="font-size:.72rem">Last 90 days · demonstration data</span></div>
  <table class="table-app">
    <thead><tr><th>Promotion</th><th>Code</th><th>Redemptions</th><th>Revenue</th><th>Avg. booking</th><th>Conversion</th></tr></thead>
    <tbody>
      ${[["Holy Week Escape", "PEAK25", 62, 248600, 40100, "6.4%"], ["Early-bird June", "EARLY12", 41, 118400, 28900, "4.9%"], ["Long-stay 5+", "STAY8", 45, 45900, 52300, "7.1%"]]
        .map(([n, c, r, rev, avg, conv]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${n}</td><td><code>${c}</code></td><td>${r}</td><td style="font-weight:600">${peso(rev)}</td><td>${peso(avg)}</td><td style="color:var(--dp-success);font-weight:600">${conv}</td></tr>`).join("")}
    </tbody>
  </table>
</div>

<div class="modal fade" id="promoModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header border-line"><h5 class="modal-title">Create promotion</h5><button class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">
        <div class="mb-3"><label class="form-label">Promotion name</label><input class="form-control" placeholder="Summer escape"></div>
        <div class="row g-2 mb-3">
          <div class="col-6"><label class="form-label">Discount type</label><select class="form-select"><option>Percentage</option><option>Fixed PHP</option></select></div>
          <div class="col-6"><label class="form-label">Value</label><input class="form-control" placeholder="15"></div>
        </div>
        <div class="row g-2 mb-3">
          <div class="col-6"><label class="form-label">Starts</label><input type="date" class="form-control" value="2025-04-01"></div>
          <div class="col-6"><label class="form-label">Ends</label><input type="date" class="form-control" value="2025-05-31"></div>
        </div>
        <div><label class="form-label">Promo code</label><input class="form-control" value="SUMMER15"></div>
      </div>
      <div class="modal-footer border-line">
        <button class="btn btn-outline-ink btn-sm" data-bs-dismiss="modal">Cancel</button>
        <button class="btn btn-brand btn-sm" data-bs-dismiss="modal" data-action="save">Save promotion</button>
      </div>
    </div>
  </div>
</div>`,
  });

/* ---------------------------------------------------------------- analytics */
export const partnerAnalytics = () =>
  appShell({
    title: "Analytics",
    subtitle: "Demonstration data · DressPH Ocean Resort",
    role: "partner",
    active: "partner-analytics.html",
    body: `
<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
  <div class="pill-group">${["Today", "7 days", "30 days", "90 days", "This year", "Custom"].map((t, i) => `<button class="pill ${i === 2 ? "active" : ""}">${t}</button>`).join("")}</div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>CSV</button>
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-file-earmark-arrow-down me-1"></i>PDF</button>
    <button class="btn btn-outline-ink btn-sm" onclick="window.print()"><i class="bi bi-printer me-1"></i>Print</button>
  </div>
</div>

<div class="p-2 rounded-1 mb-3" style="background:#fbf1df;font-size:.74rem;color:#8a5f1a"><i class="bi bi-info-circle me-1"></i>All figures below are demonstration data for this prototype — not actual trading performance.</div>

<div class="row g-3 mb-3">
  ${[["Gross booking value", peso(4286400), "+12.4%"], ["Net revenue", peso(3772032), "+11.8%"], ["Occupancy rate", "82.4%", "-2.3%"], ["Average daily rate", peso(6940), "+4.7%"], ["RevPAR", peso(5718), "+6.1%"], ["Cancellation rate", "6.8%", "-1.2%"], ["Guest rating", "9.2", "+0.1"]]
    .map(([l, v, n]) => `<div class="col-6 col-md-4 col-xl"><div class="kpi" style="padding:.8rem"><div class="lbl" style="font-size:.66rem">${l}</div><div class="val" style="font-size:1.15rem">${v}</div><div class="note up">${n}</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-7">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line"><div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Revenue by month</div><div style="font-size:.7rem;color:var(--dp-muted)">Confirmed reservations · PHP, net of commission</div></div>
      <div class="p-3">${barChart([46, 58, 52, 74, 66, 92, 84, 112, 104, 128, 120, 142], { height: 190, labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"], highlightIndex: 11 })}</div>
    </div>
  </div>
  <div class="col-lg-5">
    <div class="card h-100">
      <div class="p-3 border-bottom border-line"><div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Occupancy & ADR trend</div><div style="font-size:.7rem;color:var(--dp-muted)">Rolling 30-day average</div></div>
      <div class="p-3">${lineChart([62, 66, 60, 72, 68, 78, 74, 82, 79, 85, 83, 88], { height: 190, labels: ["Apr", "Jun", "Aug", "Oct", "Dec", "Mar"] })}</div>
    </div>
  </div>
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-6">
    <div class="card h-100 p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-3">Booking conversion funnel</div>
      ${[["Property page views", 38420, 100], ["Room availability checked", 21180, 55], ["Guest details entered", 8940, 23], ["Payment completed", 6412, 17]]
        .map(([l, v, p]) => `
          <div class="mb-2">
            <div class="d-flex justify-content-between" style="font-size:.76rem"><span>${l}</span><span><b>${v.toLocaleString("en-PH")}</b> · ${p}%</span></div>
            <div class="progress mt-1"><div class="progress-bar" style="width:${p}%"></div></div>
          </div>`).join("")}
    </div>
  </div>
  <div class="col-lg-6">
    <div class="card h-100 p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-3">Revenue by room type</div>
      ${[["Deluxe Garden Room", 1482600, 39], ["Ocean Suite", 1196400, 31], ["Cliff Villa · Pool", 842800, 22], ["Family Loft", 306200, 8]]
        .map(([l, v, p]) => `
          <div class="mb-2">
            <div class="d-flex justify-content-between" style="font-size:.76rem"><span>${l}</span><span><b>${peso(v)}</b> · ${p}%</span></div>
            <div class="progress mt-1"><div class="progress-bar" style="width:${p}%;background:var(--dp-navy)"></div></div>
          </div>`).join("")}
      <div class="d-flex justify-content-between mt-3 pt-2 border-top border-line" style="font-size:.76rem"><span class="muted">RevPAR · ${peso(5718)}</span><b style="color:var(--dp-success)">+6.1% vs previous period</b></div>
    </div>
  </div>
</div>

<div class="card p-3" id="reports">
  <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Available reports</div>
  <div class="d-flex flex-wrap gap-2">
    ${["Revenue report", "Reservation report", "Occupancy report", "Financial report", "Guest report"]
      .map((t) => `<button class="chip" data-action="export"><i class="bi bi-file-earmark-text"></i> ${t}</button>`).join("")}
  </div>
</div>`,
  });

/* ----------------------------------------------------------------- payments */
export const partnerPayments = () =>
  appShell({
    title: "Payments & financials",
    subtitle: "Next payout 20 March 2025 · ₱612,480",
    role: "partner",
    active: "partner-payments.html",
    body: `
<div class="row g-3 mb-3">
  ${[["Gross booking value", peso(4286400), "+12.4% vs prev"], ["Platform commission", "−" + peso(514368), "12% of gross"], ["Net earnings", peso(3772032), "+11.8% vs prev"], ["Pending payout", peso(612480), "settles 20 Mar"]]
    .map(([l, v, n], i) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="lbl">${l}</div><div class="val">${v}</div><div class="note ${i === 3 ? "" : "up"}">${n}</div></div></div>`).join("")}
</div>

<div class="row g-3 mb-3">
  <div class="col-lg-5">
    <div class="card p-3 h-100" style="background:var(--dp-navy);border-color:var(--dp-navy)">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span style="font-size:.62rem;font-weight:700;letter-spacing:.16em;color:var(--dp-gold)">NEXT PAYOUT</span>
        <span class="badge-soft" style="background:rgba(255,255,255,.14);color:#fff">Scheduled</span>
      </div>
      <div class="display-font text-white" style="font-size:2rem">${peso(612480)}</div>
      <p style="color:#b9c4c6;font-size:.74rem">For reservations checked out 1 – 15 March · BDO account ending 4471</p>
      <div class="d-flex justify-content-between" style="font-size:.68rem;color:#8fa3a8"><span>Reconciliation</span><span>82% complete</span></div>
      <div class="progress my-1" style="background:rgba(255,255,255,.15)"><div class="progress-bar" style="width:82%;background:var(--dp-gold)"></div></div>
      <button class="btn btn-gold btn-sm mt-2 align-self-start" data-action="export">View payout statement</button>
    </div>
  </div>
  <div class="col-lg-7">
    <div class="card p-3 h-100">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Where the money goes</div>
      <div class="d-flex rounded-1 overflow-hidden mb-3" style="height:22px">
        <div style="width:88%;background:var(--dp-teal);color:#fff;font-size:.62rem;font-weight:700;display:flex;align-items:center;padding-left:.5rem">Partner net 88%</div>
        <div style="width:12%;background:var(--dp-gold);color:#172b36;font-size:.62rem;font-weight:700;display:flex;align-items:center;justify-content:center">12%</div>
      </div>
      ${[["Net earnings to property", peso(3772032), "var(--dp-teal)"], ["DRESSPH commission", peso(514368), "var(--dp-gold)"], ["Refunds issued", peso(42900), "var(--dp-line)"], ["Taxes collected", peso(459520), "var(--dp-soft)"]]
        .map(([l, v, c]) => `<div class="d-flex justify-content-between py-1" style="font-size:.78rem"><span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${c};margin-right:.4rem"></span>${l}</span><b style="color:var(--dp-ink)">${v}</b></div>`).join("")}
    </div>
  </div>
</div>

<div class="table-wrap">
  <div class="p-3 border-bottom border-line d-flex justify-content-between align-items-center">
    <span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Transaction history</span>
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>Download statement</button>
  </div>
  <table class="table-app">
    <thead><tr><th>Date</th><th>Reference</th><th>Guest</th><th>Gross</th><th>Commission</th><th>Net</th><th>Status</th></tr></thead>
    <tbody>
      ${[["16 Mar 2025", "DR-48213", "Camille Reyes", 37856, -4543, 33313, "Settled"],
         ["15 Mar 2025", "DR-48210", "Marco Lim", 27600, -3312, 24288, "Settled"],
         ["14 Mar 2025", "DR-48204", "Priya Nair", 52140, -6257, 45883, "Pending"],
         ["13 Mar 2025", "DR-48184", "Hannah Villanueva", -38100, 4572, -33528, "Refunded"],
         ["12 Mar 2025", "DR-48179", "Daniel Okafor", 19200, -2304, 16896, "Settled"]]
        .map(([d, ref, g, gross, comm, net, s]) => `
          <tr><td class="muted">${d}</td><td style="font-weight:600;color:var(--dp-ink)">${ref}</td><td>${g}</td>
          <td>${peso(gross)}</td><td class="muted">${peso(comm)}</td><td style="font-weight:600">${peso(net)}</td>
          <td>${badge(s, s === "Settled" ? "success" : s === "Refunded" ? "error" : "warning")}</td></tr>`).join("")}
    </tbody>
  </table>
</div>`,
  });

/* ----------------------------------------------------------------- settings */
export const partnerSettings = () =>
  appShell({
    title: "Property settings",
    subtitle: "DressPH Ocean Resort · El Nido, Palawan",
    role: "partner",
    active: "partner-settings.html",
    body: `
<ul class="nav nav-tabs mb-3">
  ${["Property profile", "Policies", "Payments", "Staff & roles", "Notifications", "Integrations"].map((t, i) => `<li class="nav-item"><button class="nav-link ${i === 0 ? "active" : ""}" data-bs-toggle="tab" data-bs-target="#set${i}">${t}</button></li>`).join("")}
</ul>

<div class="tab-content">
  <div class="tab-pane fade show active" id="set0">
    <div class="row g-3">
      <div class="col-lg-7">
        <div class="card mb-3">
          <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Property information</span><span class="badge-soft badge-success">All changes saved</span></div>
          <div class="p-3">
            <div class="mb-3"><label class="form-label">Property name</label><input class="form-control" value="DressPH Ocean Resort"></div>
            <div class="mb-3"><label class="form-label">Address</label><input class="form-control" value="Corong-Corong Beach, El Nido, Palawan 5313"></div>
            <div class="row g-3 mb-3">
              <div class="col-md-6"><label class="form-label">Contact email</label><input class="form-control" value="stay@dressphocean.ph"></div>
              <div class="col-md-6"><label class="form-label">Contact number</label><input class="form-control" value="+63 917 555 0148"></div>
            </div>
            <div class="row g-3">
              <div class="col-md-6"><label class="form-label">Check-in from</label><select class="form-select"><option>2:00 PM</option><option>3:00 PM</option></select></div>
              <div class="col-md-6"><label class="form-label">Check-out until</label><select class="form-select"><option>12:00 PM</option><option>11:00 AM</option></select></div>
            </div>
            <div class="mt-3"><label class="form-label">Property photographs</label>
              <div class="row g-2">
                ${[1, 2, 3, 4].map((i) => `<div class="col-3"><div class="image-ph" style="height:64px;border-radius:2px">${img("Photo " + i)}</div></div>`).join("")}
              </div>
            </div>
            <button class="btn btn-brand btn-sm mt-3" data-action="save">Save changes</button>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card mb-3">
          <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" id="staff">Staff accounts</span><button class="btn btn-brand btn-sm" data-action="invite">Invite</button></div>
          ${[["Ana Rivera", "General manager", "Now"], ["Jose Cruz", "Front desk", "4m ago"], ["Liza Mendoza", "Housekeeping", "1h ago"], ["Paolo Reyes", "Revenue manager", "Yesterday"]]
            .map(([n, r, t]) => `<div class="d-flex align-items-center gap-2 p-2 border-bottom border-line"><span class="avatar">${n[0]}</span><div class="flex-grow-1"><div style="font-size:.78rem;font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.66rem;color:var(--dp-muted)">${r}</div></div><span class="muted" style="font-size:.66rem">${t}</span></div>`).join("")}
        </div>
        <div class="card p-3">
          <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Role permissions</div>
          ${[["General manager", "Full access · pricing, staff, payouts"], ["Revenue manager", "Pricing, inventory, promotions"], ["Front desk", "Reservations, check-in, guests"], ["Housekeeping", "Room status only"]]
            .map(([r, d]) => `<div class="p-2 rounded-1 mb-2" style="background:var(--dp-soft)"><div style="font-size:.76rem;font-weight:600;color:var(--dp-ink)">${r}</div><div style="font-size:.68rem;color:var(--dp-muted)">${d}</div></div>`).join("")}
        </div>
      </div>
    </div>
  </div>

  <div class="tab-pane fade" id="set1">
    <div class="card">
      <div class="p-3 border-bottom border-line"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Policies & payment settings</span></div>
      <div class="p-3">
        ${[["Cancellation policy", "Free until 48 hours", "After that, one night is charged"],
           ["Payment collection", "Deposit 30%, balance on arrival", "Card, GCash, Maya, bank transfer"],
           ["Commission rate", "12% of gross booking value", "Set by DRESSPH platform agreement"],
           ["Tax handling", "12% VAT included in rate", "Shown in the price breakdown"]]
          .map(([l, v, n]) => `<div class="d-flex justify-content-between align-items-center py-3 border-bottom border-line"><div><div style="font-size:.82rem;font-weight:600;color:var(--dp-ink)">${l}</div><div style="font-size:.7rem;color:var(--dp-muted)">${n}</div></div><div class="d-flex align-items-center gap-2"><span style="font-size:.78rem">${v}</span><i class="bi bi-pencil text-teal"></i></div></div>`).join("")}
      </div>
    </div>
  </div>

  <div class="tab-pane fade" id="set2">
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Payment settings</div>
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label">Settlement bank</label><select class="form-select"><option>BDO · ending 4471</option><option>BPI · ending 2210</option></select></div>
        <div class="col-md-6"><label class="form-label">Payout schedule</label><select class="form-select"><option>Every 15 days</option><option>Monthly</option></select></div>
        <div class="col-md-6"><label class="form-label">Accepted methods</label><select class="form-select" multiple size="3"><option selected>Card</option><option selected>GCash</option><option selected>Maya</option><option>Bank transfer</option></select></div>
        <div class="col-md-6"><label class="form-label">Deposit required</label><select class="form-select"><option>30% at booking</option><option>Full payment</option><option>No deposit</option></select></div>
      </div>
      <button class="btn btn-brand btn-sm mt-3" data-action="save">Save payment settings</button>
    </div>
  </div>

  <div class="tab-pane fade" id="set3">
    <div class="card">
      <div class="p-3 border-bottom border-line d-flex justify-content-between"><span style="font-weight:600;font-size:.9rem;color:var(--dp-ink)">Staff & roles</span><button class="btn btn-brand btn-sm" data-action="invite">Invite staff</button></div>
      <table class="table-app">
        <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Last active</th><th>Status</th></tr></thead>
        <tbody>
          ${[["Ana Rivera", "General manager", "ana@dressphocean.ph", "Now", "Active"], ["Jose Cruz", "Front desk", "jose@dressphocean.ph", "4m ago", "Active"], ["Liza Mendoza", "Housekeeping", "liza@dressphocean.ph", "1h ago", "Active"], ["Paolo Reyes", "Revenue manager", "paolo@dressphocean.ph", "Yesterday", "Invited"]]
            .map(([n, r, e, t, s]) => `<tr><td style="font-weight:600;color:var(--dp-ink)">${n}</td><td>${r}</td><td class="muted">${e}</td><td class="muted">${t}</td><td>${badge(s, s === "Active" ? "success" : "warning")}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>

  <div class="tab-pane fade" id="set4">
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Notification preferences</div>
      ${[["New reservation", true], ["Cancellation", true], ["New review", true], ["Payout statement", true], ["Weekly summary", false]]
        .map(([l, on]) => `<div class="d-flex justify-content-between align-items-center py-2 border-bottom border-line"><span style="font-size:.8rem">${l}</span><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" ${on ? "checked" : ""}></div></div>`).join("")}
    </div>
  </div>

  <div class="tab-pane fade" id="set5">
    <div class="card p-3">
      <div style="font-weight:600;font-size:.9rem;color:var(--dp-ink)" class="mb-2">Integrations</div>
      ${[["Channel manager", "Sync rates and availability to Booking.com and Agoda", true], ["Payment gateway", "DRESSPH Pay · cards, GCash, Maya", true], ["Accounting export", "Send nightly revenue to Xero", false]]
        .map(([t, d, on]) => `<div class="d-flex justify-content-between align-items-center py-3 border-bottom border-line"><div><div style="font-size:.82rem;font-weight:600;color:var(--dp-ink)">${t}</div><div style="font-size:.7rem;color:var(--dp-muted)">${d}</div></div><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" ${on ? "checked" : ""}></div></div>`).join("")}
    </div>
  </div>
</div>`,
  });
