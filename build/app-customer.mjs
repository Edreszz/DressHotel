import { appShell, img, stars, badge, kpi, peso } from "./layout.mjs";
import { HOTELS } from "./pages-a.mjs";

/* --------------------------------------------------------------- customer */
export const customerDashboard = () =>
  appShell({
    title: "Overview",
    subtitle: "Your next stay is in 12 days — El Nido, Palawan",
    role: "customer",
    active: "account.html",
    body: `
<div class="position-relative rounded-3 overflow-hidden mb-4" style="min-height:250px;background:var(--dp-navy)">
  <div class="position-absolute top-0 start-0 w-100 h-100">${img("DressPH Ocean Resort")}</div>
  <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(270deg,rgba(23,43,54,.15),rgba(14,31,39,.92))"></div>
  <div class="position-relative p-4 d-flex flex-column justify-content-between h-100" style="min-height:250px">
    <div>
      <div style="font-size:.62rem;font-weight:700;letter-spacing:.18em;color:var(--dp-gold)">YOUR NEXT STAY · IN 12 DAYS</div>
      <h2 class="text-white mt-1 mb-1">DressPH Ocean Resort</h2>
      <div style="font-size:.8rem;color:#d5d0c3">Wed, 12 Mar – Sun, 16 Mar 2025 · 4 nights · 2 adults</div>
    </div>
    <div class="d-flex flex-wrap gap-2 align-items-end justify-content-between">
      <div class="d-flex gap-2 flex-wrap">
        ${[["RESERVATION", "DR-48213"], ["ROOM", "Deluxe Garden"], ["STATUS", "Confirmed"]]
          .map(([l, v]) => `<div class="px-2 py-1" style="background:rgba(255,255,255,.12);border-radius:2px"><div style="font-size:.5rem;letter-spacing:.14em;color:#b9c4c6">${l}</div><div style="font-size:.72rem;font-weight:600;color:#fff">${v}</div></div>`).join("")}
      </div>
      <div class="d-flex gap-2">
        <a class="btn btn-light-solid btn-sm" href="account-reservations.html">View booking</a>
        <a class="btn btn-outline-light-ink btn-sm" href="booking.html">Manage</a>
      </div>
    </div>
  </div>
</div>

<div class="row g-3 mb-4">
  ${[["suitcase", "Trips taken", "7", "Since 2022"], ["moon-stars", "Nights stayed", "24", "Across 5 islands"], ["heart", "Saved stays", "12", "3 on Palawan"], ["award", "Loyalty tier", "Gold", "8 nights to Platinum"]]
    .map(([ic, l, v, n]) => `<div class="col-6 col-lg-3"><div class="kpi"><div class="d-flex justify-content-between"><span class="lbl">${l}</span><i class="bi bi-${ic}" style="color:var(--dp-line)"></i></div><div class="val">${v}</div><div class="note">${n}</div></div></div>`).join("")}
</div>

<div class="d-flex justify-content-between align-items-center mb-2">
  <h2 class="h5 mb-0" style="font-family:var(--dp-font);font-weight:600;font-size:.95rem">Recent bookings</h2>
  <a href="account-reservations.html" style="font-size:.76rem;font-weight:600">View all reservations</a>
</div>
<div class="table-wrap mb-4">
  <table class="table-app">
    <thead><tr><th>Property</th><th>Dates</th><th>Guests</th><th>Status</th><th class="text-end">Total</th></tr></thead>
    <tbody>
      ${[["DressPH Ocean Resort", "DR-48213", "12–16 Mar 2025", "2 adults", "Upcoming", "success", "₱37,856"],
         ["Azure Coast Resort", "DR-47822", "28 Dec–02 Jan", "2 adults", "Completed", "neutral", "₱61,000"],
         ["Bohol Tropical Haven", "DR-47220", "14–17 Aug 2024", "4 guests", "Completed", "neutral", "₱28,400"],
         ["Tagaytay Ridge Hotel", "DR-46990", "02–03 May 2024", "2 adults", "Cancelled", "error", "₱8,900"]]
        .map(([n, ref, d, g, s, tone, t]) => `
          <tr>
            <td><div class="d-flex align-items-center gap-2"><div class="image-ph" style="width:30px;height:30px;border-radius:2px">${img(n)}</div><div><div style="font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.68rem;color:var(--dp-muted)">${ref}</div></div></div></td>
            <td>${d}</td><td>${g}</td><td>${badge(s, tone)}</td><td class="text-end" style="font-weight:600">${t}</td>
          </tr>`).join("")}
    </tbody>
  </table>
</div>

<div class="d-flex justify-content-between align-items-center mb-2" id="history">
  <h2 class="h5 mb-0" style="font-family:var(--dp-font);font-weight:600;font-size:.95rem">Saved & recommended</h2>
  <a href="account-saved.html" style="font-size:.76rem;font-weight:600">See all 12 saved</a>
</div>
<div class="row g-3">
  ${HOTELS.slice(0, 3).map((h) => `
    <div class="col-md-4">
      <div class="stay-card">
        <div class="stay-media" style="aspect-ratio:16/9">${img(h.name)}<button class="stay-fav" data-fav="${h.id}"><i class="bi bi-heart"></i></button></div>
        <div class="stay-body py-2">
          <div style="font-family:var(--dp-display);font-size:1rem">${h.name}</div>
          <div style="font-size:.7rem;color:var(--dp-muted)">${h.loc}</div>
          <div class="d-flex justify-content-between align-items-center mt-1">
            <span style="font-size:.8rem;font-weight:600;color:var(--dp-ink)">${peso(h.price)}</span>
            <a href="hotel.html" style="font-size:.7rem;font-weight:600">View</a>
          </div>
        </div>
      </div>
    </div>`).join("")}
</div>`,
  });

export const customerReservations = () =>
  appShell({
    title: "My reservations",
    subtitle: "2 upcoming · 4 completed · 1 cancelled",
    role: "customer",
    active: "account-reservations.html",
    body: `
<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
  <div>
    <h1 class="h4 mb-1">Your reservations</h1>
    <p class="lead-sm mb-0">Everything you have booked with DRESSPH, newest first.</p>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" data-action="export"><i class="bi bi-download me-1"></i>Download all</button>
    <a class="btn btn-brand btn-sm" href="hotels.html">Book another stay</a>
  </div>
</div>

<ul class="nav nav-tabs mb-3">
  <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tab-all">All <span class="muted">7</span></button></li>
  <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-upcoming">Upcoming <span class="muted">2</span></button></li>
  <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-completed">Completed <span class="muted">4</span></button></li>
  <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-cancelled">Cancelled <span class="muted">1</span></button></li>
</ul>

<div class="tab-content">
  ${[["tab-all", null], ["tab-upcoming", "Upcoming"], ["tab-completed", "Completed"], ["tab-cancelled", "Cancelled"]]
    .map(([id, filter]) => `
      <div class="tab-pane fade ${id === "tab-all" ? "show active" : ""}" id="${id}">
        ${[
          ["DR-48213", "DressPH Ocean Resort", "El Nido, Palawan", "12 – 16 Mar 2025", "4 nights", "Deluxe Garden Room", "2 adults", 37856, "Upcoming"],
          ["DR-47822", "Highlands Retreat", "Baguio, Benguet", "28 Feb – 02 Mar 2025", "2 nights", "Pine Suite", "2 adults", 9600, "Upcoming"],
          ["DR-47220", "Bohol Tropical Haven", "Panglao, Bohol", "14 – 17 Aug 2024", "3 nights", "Garden Villa", "4 guests", 28400, "Completed"],
          ["DR-46990", "Tagaytay Ridge Hotel", "Tagaytay, Cavite", "02 – 03 May 2024", "1 night", "Ridge Room", "2 adults", 8900, "Cancelled"],
        ]
          .filter((r) => !filter || r[8] === filter)
          .map(([ref, name, loc, dates, nights, room, guests, total, status]) => `
            <div class="card mb-3">
              <div class="row g-0">
                <div class="col-md-2 image-ph" style="min-height:130px">${img(name)}</div>
                <div class="col-md-7 p-3">
                  <div class="d-flex justify-content-between align-items-center gap-2">
                    <div>
                      <h3 class="mb-0" style="font-size:1.1rem">${name}</h3>
                      <div style="font-size:.74rem;color:var(--dp-muted)">${loc} · ${room}</div>
                    </div>
                    ${badge(status, status === "Upcoming" ? "success" : status === "Cancelled" ? "error" : "neutral")}
                  </div>
                  <div class="d-flex flex-wrap gap-4 mt-3" style="font-size:.72rem">
                    ${[["DATES", dates], ["NIGHTS", nights], ["GUESTS", guests], ["REFERENCE", ref]]
                      .map(([l, v]) => `<div><div style="font-size:.56rem;letter-spacing:.12em;color:var(--dp-muted);font-weight:700">${l}</div><div style="font-weight:600;color:var(--dp-ink)">${v}</div></div>`).join("")}
                  </div>
                  <div class="mt-2" style="font-size:.72rem;color:var(--dp-success)"><i class="bi bi-check-circle me-1"></i>Paid in full · ${peso(total)}</div>
                </div>
                <div class="col-md-3 p-3 text-md-end border-start border-line">
                  <div style="font-size:1.1rem;font-weight:600;color:var(--dp-ink)">${peso(total)}</div>
                  <div style="font-size:.66rem;color:var(--dp-muted)">total · taxes included</div>
                  <div class="d-grid gap-1 mt-2">
                    <a class="btn ${status === "Upcoming" ? "btn-brand" : "btn-outline-ink"} btn-sm" href="booking.html">${status === "Upcoming" ? "View booking" : "View receipt"}</a>
                    ${status === "Upcoming" ? `<button class="btn btn-ghost btn-sm text-danger" data-bs-toggle="modal" data-bs-target="#cancelModal">Cancel reservation</button>` : ""}
                  </div>
                </div>
              </div>
            </div>`).join("")}
      </div>`).join("")}
</div>

<div class="modal fade" id="cancelModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header border-line">
        <div>
          <h5 class="modal-title mb-0">Cancel DR-48213?</h5>
          <div style="font-size:.72rem;color:var(--dp-success)">Free cancellation until 10 Mar 2025, 2:00 PM</div>
        </div>
        <button class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        <p style="font-size:.82rem">You will receive a full refund of ₱37,856 to your original payment method within 5–7 business days. This cannot be undone.</p>
        <label class="d-flex gap-2 align-items-center p-2 border border-line rounded-1 mb-2" style="font-size:.8rem"><input type="radio" name="cancelMode"> Change dates instead</label>
        <label class="d-flex gap-2 align-items-center p-2 border rounded-1" style="border-color:var(--dp-error);font-size:.8rem"><input type="radio" name="cancelMode" checked> Cancel and refund</label>
      </div>
      <div class="modal-footer border-line">
        <button class="btn btn-outline-ink btn-sm" data-bs-dismiss="modal">Keep booking</button>
        <button class="btn btn-danger-soft btn-sm" data-bs-dismiss="modal" data-action="cancel">Confirm cancellation</button>
      </div>
    </div>
  </div>
</div>`,
  });

export const customerSaved = () =>
  appShell({
    title: "Saved stays",
    subtitle: "12 saved properties across 5 islands",
    role: "customer",
    active: "account-saved.html",
    body: `
<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
  <div>
    <h1 class="h4 mb-1">Your saved stays</h1>
    <p class="lead-sm mb-0">Prices update automatically when rates change — we'll flag anything that drops.</p>
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink btn-sm" onclick="dpToast('Compare view opens here')">Compare selected</button>
    <a class="btn btn-brand btn-sm" href="hotels.html">Book a stay</a>
  </div>
</div>

<div class="d-flex flex-wrap gap-2 mb-3">
  ${["All saved (12)", "Resorts (6)", "Hotels (4)", "Islands (2)"].map((t, i) => `<button class="chip ${i === 0 ? "active" : ""}">${t}</button>`).join("")}
</div>

<div class="row g-3">
  ${HOTELS.map((h, i) => `
    <div class="col-md-6 col-xl-4">
      <div class="stay-card">
        <div class="stay-media">
          ${img(h.name)}
          ${i < 2 ? '<span class="tag" style="background:var(--dp-success);color:#fff">PRICE DROP</span>' : ""}
          <button class="stay-fav active" data-fav="${h.id}"><i class="bi bi-heart-fill"></i></button>
        </div>
        <div class="stay-body">
          <div class="d-flex justify-content-between align-items-start">
            <h4 class="mb-0" style="font-size:1.02rem">${h.name}</h4>
            <span class="score-pill">${h.score.toFixed(1)}</span>
          </div>
          <div style="font-size:.72rem;color:var(--dp-muted)">${h.loc}</div>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <div><span class="price" style="font-size:.95rem">${peso(h.price)}</span> <small class="muted">/ night</small></div>
            <span style="font-size:.68rem;color:var(--dp-success)">${i < 2 ? "was " + peso(h.price + 1200) : "best rate"}</span>
          </div>
          <div class="d-flex gap-2 mt-2">
            <a class="btn btn-brand btn-sm flex-fill" href="hotel.html">View stay</a>
            <button class="btn btn-outline-ink btn-sm flex-fill" onclick="dpToast('Added to comparison')">Compare</button>
          </div>
        </div>
      </div>
    </div>`).join("")}
</div>

<div class="d-flex justify-content-between align-items-center p-3 rounded-2 mt-4" style="background:var(--dp-navy);color:#c9d3d5;font-size:.8rem">
  <span><i class="bi bi-images me-2" style="color:var(--dp-gold)"></i>2 stays selected — compare rates, rooms and cancellation side by side.</span>
  <button class="btn btn-gold btn-sm" onclick="dpToast('Comparison table opens here')">Compare stays</button>
</div>`,
  });
