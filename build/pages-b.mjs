import { publicPage, sectionHead, img, stars, badge, peso, themePanel } from "./layout.mjs";
import { HOTELS, searchBar, stayCard } from "./pages-a.mjs";

const AMENITY_LIST = ["Beachfront", "Swimming pool", "Free breakfast", "Free Wi-Fi", "Air conditioning", "Parking", "Pet friendly"];

/* ------------------------------------------------------------ search results */
export const hotelsPage = () =>
  publicPage({
    title: "Hotels in El Nido",
    description: "38 verified stays in El Nido, Palawan. Filter by price, star rating and amenities.",
    active: "hotels.html",
    body: `
<div class="py-4" style="background:var(--dp-navy)">
  <div class="container container-wide">
    <div class="row g-3 align-items-center mb-3">
      <div class="col-lg-8">
        <div class="eyebrow eyebrow-gold mb-1">Search results</div>
        <h1 class="text-white h3 mb-0">38 stays in El Nido, Palawan</h1>
        <div style="color:#8fa3a8;font-size:.75rem">12 – 16 March 2025 · 4 nights · Prices per night in PHP</div>
      </div>
      <div class="col-lg-4 text-lg-end">
        <a class="btn btn-outline-light-ink btn-sm" href="index.html"><i class="bi bi-sliders me-1"></i> Modify search</a>
      </div>
    </div>
    <form class="row g-2" action="hotels.html">
      <div class="col-md-3"><input class="form-control" value="El Nido, Palawan" aria-label="Destination"></div>
      <div class="col-md-2"><input type="date" class="form-control" value="2025-03-12" aria-label="Check in"></div>
      <div class="col-md-2"><input type="date" class="form-control" value="2025-03-16" aria-label="Check out"></div>
      <div class="col-md-3"><select class="form-select" aria-label="Guests"><option>2 adults · 1 room</option></select></div>
      <div class="col-md-2"><button class="btn btn-teal w-100" type="submit">Search</button></div>
    </form>
  </div>
</div>

<div class="container container-wide py-4">
  <div class="row g-4">
    <aside class="col-lg-3">
      <div class="card card-pad position-sticky" style="top:96px">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="mb-0" style="font-size:.95rem">Filters</h5>
          <button class="btn btn-ghost p-0" style="font-size:.72rem" onclick="location.reload()">Reset</button>
        </div>

        <div class="kicker mb-2">Price per night</div>
        <input type="range" class="form-range" id="priceRange" min="2000" max="25000" step="500" value="25000">
        <div class="d-flex justify-content-between" style="font-size:.72rem;color:var(--dp-muted)">
          <span>₱2,000</span><span id="priceLabel">Up to ₱25,000</span>
        </div>

        <hr class="hr-line my-3">
        <div class="kicker mb-2">Star rating</div>
        ${[5, 4, 3].map((s) => `
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="star${s}" data-filter-star="${s}">
            <label class="form-check-label" for="star${s}" style="font-size:.8rem">${s} stars <span class="muted">(${[14, 18, 6][5 - s]})</span></label>
          </div>`).join("")}

        <hr class="hr-line my-3">
        <div class="kicker mb-2">Amenities</div>
        ${AMENITY_LIST.map((a) => `
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="am-${a.replace(/\s/g, "")}" data-filter-amenity="${a}">
            <label class="form-check-label" for="am-${a.replace(/\s/g, "")}" style="font-size:.8rem">${a}</label>
          </div>`).join("")}

        <hr class="hr-line my-3">
        <div class="kicker mb-2">Booking policy</div>
        ${["Free cancellation", "Pay at property"].map((p) => `
          <div class="form-check"><input class="form-check-input" type="checkbox" id="p-${p.replace(/\s/g, "")}"><label class="form-check-label" for="p-${p.replace(/\s/g, "")}" style="font-size:.8rem">${p}</label></div>`).join("")}

        <a class="btn btn-brand w-100 mt-4" href="#hotelList">Show <span id="resultCount">${HOTELS.length}</span> stays</a>
      </div>
    </aside>

    <div class="col-lg-9">
      <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
        <div class="d-flex gap-2 flex-wrap">
          <input class="form-control" id="hotelSearch" placeholder="Search a property" style="max-width:230px" aria-label="Search hotels">
          <span class="chip">Beachfront</span><span class="chip active">Free cancellation</span>
        </div>
        <div class="d-flex gap-2 align-items-center">
          <select class="form-select form-select-sm" id="sortSelect" style="width:auto" aria-label="Sort results">
            <option value="recommended">Sort: Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Guest rating</option>
            <option value="name">Name A–Z</option>
          </select>
          <div class="pill-group">
            <button class="pill active" data-layout="grid" title="Grid view"><i class="bi bi-grid-3x3-gap"></i></button>
            <button class="pill" data-layout="list" title="List view"><i class="bi bi-list"></i></button>
          </div>
        </div>
      </div>

      <div class="row g-4" id="hotelList">
        ${HOTELS.map((h) => `
          <div class="col-md-6" data-hotel data-name="${h.name}" data-price="${h.price}" data-stars="${h.stars}" data-score="${h.score}" data-amenities="${h.amenities.join(",")}">
            ${stayCard(h)}
          </div>`).join("")}
      </div>

      <div class="empty-state d-none" id="emptyState">
        <i class="bi bi-search"></i>
        <h5>No stays match those filters</h5>
        <p class="mb-3">Try widening the price range or removing an amenity.</p>
        <button class="btn btn-outline-ink btn-sm" onclick="location.reload()">Clear filters</button>
      </div>

      <nav class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top border-line" aria-label="Pagination">
        <span style="font-size:.75rem;color:var(--dp-muted)">Showing 1–8 of 38 properties</span>
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item disabled"><a class="page-link" href="#">‹</a></li>
          <li class="page-item active"><a class="page-link" href="#">1</a></li>
          <li class="page-item"><a class="page-link" href="#">2</a></li>
          <li class="page-item"><a class="page-link" href="#">3</a></li>
          <li class="page-item"><a class="page-link" href="#">5</a></li>
          <li class="page-item"><a class="page-link" href="#">›</a></li>
        </ul>
      </nav>
    </div>
  </div>
</div>`,
  });

/* ------------------------------------------------------------ hotel detail */
export const hotelPage = () => {
  const h = HOTELS[0];
  return publicPage({
    title: "DressPH Ocean Resort",
    description: "DressPH Ocean Resort, El Nido — rooms, rates, reviews and policies.",
    active: "hotels.html",
    body: `
<div class="border-bottom border-line bg-surface">
  <div class="container container-wide py-2">
    <nav aria-label="breadcrumb"><ol class="breadcrumb mb-0" style="font-size:.72rem">
      <li class="breadcrumb-item"><a href="index.html" class="muted">Home</a></li>
      <li class="breadcrumb-item"><a href="destinations.html" class="muted">Palawan</a></li>
      <li class="breadcrumb-item"><a href="destination-el-nido.html" class="muted">El Nido</a></li>
      <li class="breadcrumb-item active">DressPH Ocean Resort</li>
    </ol></nav>
  </div>
</div>

<section class="container container-wide py-4">
  <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-3">
    <div>
      <div class="mb-1">${stars(5)} <span class="eyebrow" style="color:var(--dp-gold)">5-star island resort</span></div>
      <h1 class="mb-1">DressPH Ocean Resort</h1>
      <div class="d-flex align-items-center gap-2" style="font-size:.8rem;color:var(--dp-muted)">
        <i class="bi bi-geo-alt"></i> Corong-Corong Beach, El Nido, Palawan · 8 min walk to town
      </div>
    </div>
    <div class="d-flex align-items-center gap-3">
      <div class="score-pill" style="font-size:1rem;padding:.6rem .8rem">9.2</div>
      <div>
        <div style="font-weight:600;color:var(--dp-ink);font-size:.85rem">Exceptional</div>
        <div style="font-size:.72rem;color:var(--dp-muted)">312 verified reviews</div>
      </div>
      <button class="btn-icon" data-fav="dressph" aria-label="Save"><i class="bi bi-heart"></i></button>
      <button class="btn-icon" aria-label="Share" data-action="copy"><i class="bi bi-share"></i></button>
    </div>
  </div>

  <div class="row g-2 mb-4">
    <div class="col-lg-7">
      <div class="image-ph position-relative" style="height:340px;border-radius:3px;overflow:hidden">
        ${img("DressPH Ocean Resort — pool and beach")}
        <span class="tag" style="position:absolute;top:14px;left:14px;background:rgba(14,31,39,.7);color:#fff;font-size:.6rem;letter-spacing:.14em;padding:.3rem .55rem;border-radius:2px">PHOTO 1 / 42</span>
      </div>
    </div>
    <div class="col-lg-5">
      <div class="row g-2 h-100">
        ${["Garden villa", "Ocean suite", "Cliff terrace"].map((t) => `
          <div class="col-4 col-lg-12" style="height:108px">
            <div class="image-ph position-relative h-100" style="border-radius:3px;overflow:hidden">
              ${img(t)}
              <span style="position:absolute;bottom:8px;left:8px;background:rgba(23,43,54,.85);color:#fff;font-size:.6rem;padding:.2rem .4rem;border-radius:2px">${t}</span>
            </div>
          </div>`).join("")}
      </div>
    </div>
  </div>

  <div class="row g-5">
    <div class="col-lg-8">
      <h3 class="mb-3">About the stay</h3>
      <p>A low-rise resort set into the limestone cliffs of Corong-Corong, ten minutes from the bars of El Nido town but far enough that the only sound is the water. Forty-two rooms and villas face west over Bacuit Bay, so every evening ends with the sun dropping behind Helicopter Island.</p>
      <p>The kitchen works with the morning catch and the dive shop runs two boats daily to Dilumacad and Matinloc.</p>
      <div class="row g-3 my-4">
        ${[["water", "Beachfront", "Private 180m shoreline"], ["cup-hot", "Breakfast", "Included in all rates"], ["wifi", "Fast Wi-Fi", "Fibre, 60 Mbps"], ["sparkles", "Housekeeping", "Daily, turndown on request"]]
          .map(([ic, t, d]) => `
            <div class="col-6 col-md-3">
              <div class="icon-box mb-2"><i class="bi bi-${ic}"></i></div>
              <div style="font-size:.8rem;font-weight:600;color:var(--dp-ink)">${t}</div>
              <div style="font-size:.72rem;color:var(--dp-muted)">${d}</div>
            </div>`).join("")}
      </div>

      <h3 class="mb-3">Facilities & amenities</h3>
      <div class="row g-2 mb-4">
        ${["Beachfront access", "Infinity pool", "Restaurant & bar", "Free Wi-Fi", "Airport transfer", "Fitness centre", "Spa & massage", "Dive centre"]
          .map((a) => `<div class="col-6 col-md-3 d-flex align-items-center gap-2" style="font-size:.8rem"><i class="bi bi-check2 text-teal"></i>${a}</div>`).join("")}
      </div>

      <h3 class="mb-3">Rooms & rates</h3>
      <p class="lead-sm mb-3">12–16 March 2025 · 4 nights · 2 guests</p>
      ${[["Deluxe Garden Room", "2 guests · 1 king bed · 32 m²", "8,450", "Free cancellation until 10 Mar"],
         ["Ocean Suite", "2 guests · 1 king + sofa bed · 52 m²", "12,900", "Breakfast included · Free cancellation"],
         ["Cliff Villa · Plunge Pool", "3 guests · 1 king · 78 m² · private pool", "18,600", "Non-refundable · Save 12%"]]
        .map(([n, m, p, pol]) => `
          <div class="d-flex flex-wrap gap-3 py-3 border-bottom border-line align-items-center">
            <div class="image-ph" style="width:150px;height:104px;border-radius:2px;flex:none">${img(n)}</div>
            <div class="flex-grow-1">
              <h5 class="mb-1">${n}</h5>
              <div style="font-size:.78rem;color:var(--dp-muted)">${m}</div>
              <div style="font-size:.74rem;color:var(--dp-success);font-weight:500">${pol}</div>
            </div>
            <div class="text-end">
              <div class="price">${peso(p.replace(",", ""))}</div>
              <div style="font-size:.68rem;color:var(--dp-muted)">per night · excl. taxes</div>
              <a class="btn btn-brand btn-sm mt-2" href="rooms.html">Select room</a>
            </div>
          </div>`).join("")}

      <h3 class="mt-5 mb-3">Guest reviews</h3>
      <div class="card card-pad bg-soft border-0 mb-3">
        <div class="row g-3 align-items-center">
          <div class="col-auto text-center pe-4">
            <div class="display-font" style="font-size:2.6rem;color:var(--dp-ink)">9.2</div>
            <div style="font-size:.72rem;color:var(--dp-muted)">312 reviews</div>
          </div>
          <div class="col">
            ${[["Location", 96, "9.6"], ["Cleanliness", 94, "9.4"], ["Service", 91, "9.1"], ["Value", 88, "8.8"]]
              .map(([l, p, v]) => `
                <div class="d-flex align-items-center gap-2 mb-1" style="font-size:.74rem">
                  <span style="width:82px;color:var(--dp-muted)">${l}</span>
                  <div class="progress flex-grow-1"><div class="progress-bar" style="width:${p}%"></div></div>
                  <span style="font-weight:600;color:var(--dp-ink)">${v}</span>
                </div>`).join("")}
          </div>
        </div>
      </div>
      ${[["Camille Reyes", "Manila · stayed March 2025", "9.8", "We came for four nights and stayed six. The team moved us to a villa when our room's aircon failed, no fuss. Breakfast on the cliff terrace is the memory we brought home."],
         ["Daniel Okafor", "Singapore · stayed February 2025", "9.0", "Great snorkelling right off the beach and the dive shop is properly run. Wifi is fast enough to work. Only note: the road in is rough after rain."]]
        .map(([n, m, s, q]) => `
          <div class="py-3 border-bottom border-line">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <div class="d-flex align-items-center gap-2">
                <span class="avatar">${n.charAt(0)}</span>
                <div><div style="font-size:.82rem;font-weight:600;color:var(--dp-ink)">${n}</div><div style="font-size:.68rem;color:var(--dp-muted)">${m}</div></div>
              </div>
              <span class="score-pill">${s}</span>
            </div>
            <p class="mb-0" style="font-size:.86rem;line-height:1.75">${q}</p>
          </div>`).join("")}
      <a class="btn btn-outline-ink btn-sm mt-3" href="#reviews">Read all 312 reviews</a>

      <h3 class="mt-5 mb-3">Location</h3>
      <div class="image-ph d-flex align-items-center justify-content-center" style="height:240px;border-radius:3px">
        ${img("Map of Corong-Corong, El Nido")}
        <span class="position-absolute" style="background:var(--dp-navy);color:var(--dp-gold);width:44px;height:44px;border-radius:50%;display:grid;place-items:center"><i class="bi bi-geo-alt"></i></span>
      </div>

      <h3 class="mt-5 mb-3">Policies & information</h3>
      <div class="accordion" id="policies">
        ${[["Check-in & check-out", "Check-in from 2:00 PM · Check-out until 12:00 PM. Early check-in subject to availability."],
           ["Cancellation", "Free cancellation until 48 hours before arrival. Within 48 hours, one night is charged."],
           ["Children & extra beds", "Children under 6 stay free using existing bedding. Extra beds ₱1,200 per night."],
           ["Payment", "Card, GCash, Maya or bank transfer. The property never charges a booking fee."]]
          .map(([t, d], i) => `
            <div class="accordion-item">
              <h2 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#pol${i}">${t}</button></h2>
              <div id="pol${i}" class="accordion-collapse collapse ${i ? "" : "show"}" data-bs-parent="#policies"><div class="accordion-body" style="font-size:.86rem">${d}</div></div>
            </div>`).join("")}
      </div>
    </div>

    <aside class="col-lg-4">
      <div class="card position-sticky" style="top:96px;padding:0;overflow:hidden">
        <div class="p-3 border-bottom border-line">
          <div class="kicker mb-1">From</div>
          <div class="d-flex justify-content-between align-items-end">
            <div><span style="font-size:1.6rem;font-weight:600;color:var(--dp-ink)">${peso(8450)}</span> <small class="muted">per night</small></div>
            <span class="badge-soft badge-success">9.2 Exceptional</span>
          </div>
        </div>
        <div class="p-3">
          <div class="row g-2 mb-2">
            <div class="col-6"><label class="form-label">Check-in</label><input type="date" class="form-control" value="2025-03-12"></div>
            <div class="col-6"><label class="form-label">Check-out</label><input type="date" class="form-control" value="2025-03-16"></div>
          </div>
          <div class="row g-2 mb-3">
            <div class="col-6"><label class="form-label">Guests</label><select class="form-select"><option>2 adults</option><option>3 adults</option></select></div>
            <div class="col-6"><label class="form-label">Rooms</label><select class="form-select"><option>1 room</option><option>2 rooms</option></select></div>
          </div>
          <div class="d-flex justify-content-between py-1" style="font-size:.8rem"><span class="muted">₱8,450 × 4 nights</span><span>₱33,800</span></div>
          <div class="d-flex justify-content-between py-1" style="font-size:.8rem"><span class="muted">Taxes & service (12%)</span><span>₱4,056</span></div>
          <div class="d-flex justify-content-between py-1 mb-2" style="font-size:.8rem"><span class="muted">Booking fee</span><span>₱0</span></div>
          <div class="d-flex justify-content-between pt-2 border-top border-line mb-3">
            <span style="font-weight:600;color:var(--dp-ink)">Total</span>
            <span style="font-size:1.15rem;font-weight:600;color:var(--dp-ink)">₱37,856</span>
          </div>
          <a class="btn btn-brand w-100" href="rooms.html">Reserve now</a>
          <p class="text-center mt-2 mb-0" style="font-size:.68rem;color:var(--dp-muted)">You won't be charged yet — payment is taken at the next step.</p>
          <div class="d-flex justify-content-center gap-3 mt-2" style="font-size:.66rem;color:var(--dp-muted)">
            <span><i class="bi bi-check2 text-success"></i> Free cancellation</span><span><i class="bi bi-check2 text-success"></i> No booking fees</span>
          </div>
        </div>
      </div>
      <div class="card card-pad mt-3 bg-soft border-0">
        <div style="font-size:.85rem;font-weight:600;color:var(--dp-ink)">Questions about this stay?</div>
        <p style="font-size:.78rem;color:var(--dp-muted)" class="mb-2">Our El Nido team answers in minutes, 6am–12mn daily.</p>
        <a class="btn btn-outline-ink btn-sm" href="#" onclick="event.preventDefault();document.getElementById('chatFab').click()"><i class="bi bi-chat-dots me-1"></i> Message the property</a>
      </div>
    </aside>
  </div>
</section>`,
  });
};

/* ------------------------------------------------------------ room selection */
export const roomsPage = () => {
  const rooms = [
    ["Deluxe Garden Room", "1 king bed · 32 m² · Garden view · Sleeps 2", "Wi-Fi · Air conditioning · Balcony · Kettle", 8450, "Available"],
    ["Ocean Suite", "1 king + sofa bed · 52 m² · Ocean view · Sleeps 3", "Wi-Fi · Air conditioning · Balcony · Minibar · Bathtub", 12900, "Available"],
    ["Cliff Villa with Plunge Pool", "1 king · 78 m² · Private pool · Sleeps 3", "Wi-Fi · Air conditioning · Private pool · Outdoor shower", 18600, "1 left"],
  ];
  return publicPage({
    title: "Choose your room",
    description: "Room and rate options at DressPH Ocean Resort, El Nido.",
    active: "hotels.html",
    body: `
<div class="bg-surface border-bottom border-line">
  <div class="container container-wide py-3 d-flex flex-wrap justify-content-between align-items-center gap-3">
    <div class="d-flex align-items-center gap-3" style="font-size:.78rem">
      <a href="hotel.html" class="muted"><i class="bi bi-arrow-left me-1"></i> Back to hotel</a>
      <span class="text-muted">|</span>
      <span style="font-weight:600;color:var(--dp-ink)">DressPH Ocean Resort · El Nido</span>
    </div>
    <div class="d-flex gap-3 align-items-center" style="font-size:.72rem;color:var(--dp-muted)">
      <span>12 Mar → 16 Mar</span><span>2 adults · 1 room</span>
      <a class="btn btn-outline-ink btn-sm" href="hotels.html">Edit search</a>
    </div>
  </div>
</div>

<section class="section-tight">
  <div class="container container-wide">
    <h1 class="mb-1">Choose your room</h1>
    <p class="lead-sm mb-4">3 room types available for your dates · rates are per night for 2 adults with breakfast unless noted.</p>

    ${rooms.map(([n, m, a, p, avail], i) => `
      <div class="card mb-3">
        <div class="row g-0">
          <div class="col-md-3 image-ph" style="min-height:180px">${img(n)}</div>
          <div class="col-md-5 p-3">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <h4 class="mb-1">${n}</h4>
              <span class="badge-soft ${avail === "1 left" ? "badge-warning" : "badge-success"}"><span class="badge-dot"></span>${avail}</span>
            </div>
            <div style="font-size:.78rem;color:var(--dp-charcoal)">${m}</div>
            <div style="font-size:.74rem;color:var(--dp-muted);margin-top:.35rem">${a}</div>
            <div class="d-flex gap-3 mt-3" style="font-size:.72rem">
              <a href="#" onclick="event.preventDefault();dpToast('Photo gallery opens here')" class="text-teal">View photos (8)</a>
              <a href="hotel.html" class="text-teal">Room details</a>
              <a href="#policies" class="text-teal">Cancellation policy</a>
            </div>
          </div>
          <div class="col-md-4 p-3">
            <div class="row g-2">
              <div class="col-6">
                <div class="border border-line rounded-1 p-2 h-100 d-flex flex-column">
                  <div style="font-size:.56rem;font-weight:700;letter-spacing:.1em;color:var(--dp-success)">FREE CANCELLATION</div>
                  <div style="font-size:.74rem;font-weight:600;color:var(--dp-ink)">Breakfast included</div>
                  <div style="font-size:.66rem;color:var(--dp-muted)">Cancel free until 10 Mar</div>
                  <div class="mt-auto pt-2">
                    <div class="price">${peso(p)}</div>
                    <div style="font-size:.62rem;color:var(--dp-muted)">per night</div>
                    <button class="btn btn-brand btn-sm w-100 mt-2" data-select-room data-room="${n}" data-rate="${p}">Select</button>
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="border border-line rounded-1 p-2 h-100 d-flex flex-column" style="background:var(--dp-soft)">
                  <div style="font-size:.56rem;font-weight:700;letter-spacing:.1em;color:var(--dp-warning)">SAVE 12%</div>
                  <div style="font-size:.74rem;font-weight:600;color:var(--dp-ink)">Room only, prepaid</div>
                  <div style="font-size:.66rem;color:var(--dp-muted)">No changes or refunds</div>
                  <div class="mt-auto pt-2">
                    <div class="price">${peso(Math.round(p * 0.88))}</div>
                    <div style="font-size:.62rem;color:var(--dp-muted)">per night</div>
                    <button class="btn btn-outline-ink btn-sm w-100 mt-2" data-select-room data-room="${n} (non-refundable)" data-rate="${Math.round(p * 0.88)}">Select</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`).join("")}

    <div class="p-3 rounded-1 d-flex gap-2 align-items-start" style="background:var(--dp-soft)">
      <i class="bi bi-info-circle" style="color:var(--dp-muted)"></i>
      <p class="mb-0" style="font-size:.76rem">All rates include 12% government taxes and service charge. The total is shown before payment — DRESSPH adds no booking fee.</p>
    </div>
  </div>
</section>`,
  });
};

/* ---------------------------------------------------------------- checkout */
export const bookingPage = () => {
  const steps = ["Reservation", "Guest details", "Payment", "Confirmation"];
  return publicPage({
    title: "Checkout",
    description: "Complete your DressPH reservation in four steps.",
    active: "hotels.html",
    body: `
<div class="bg-surface border-bottom border-line">
  <div class="container container-wide d-flex justify-content-between align-items-center py-3">
    <a class="brandmark" href="index.html"><span class="mark">D</span><span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span></a>
    <div class="d-flex gap-4 align-items-center" style="font-size:.72rem">
      <span class="text-success"><i class="bi bi-lock me-1"></i> Secure checkout</span>
      <a href="about.html#contact" class="muted">Need help? +63 2 8888 0000</a>
    </div>
  </div>
</div>

<div class="bg-surface border-bottom border-line py-3">
  <div class="container container-wide">
    <div class="steps">
      <div class="step active" data-step="1"><span class="num">1</span><span class="lbl">Reservation</span></div>
      <span class="step-line"></span>
      <div class="step" data-step="2"><span class="num">2</span><span class="lbl">Guest details</span></div>
      <span class="step-line"></span>
      <div class="step" data-step="3"><span class="num">3</span><span class="lbl">Payment</span></div>
      <span class="step-line"></span>
      <div class="step" data-step="4"><span class="num">4</span><span class="lbl">Confirmation</span></div>
    </div>
  </div>
</div>

<section class="section-tight" id="bookingWizard">
  <div class="container container-wide">
    <div class="row g-4">
      <div class="col-lg-8">
        <!-- STEP 1 -->
        <div data-step-panel="1">
          <div class="card mb-3">
            <div class="d-flex justify-content-between align-items-center p-3 border-bottom border-line">
              <h5 class="mb-0" style="font-size:.95rem">Your reservation</h5>
              <a href="rooms.html" class="text-teal" style="font-size:.74rem">Modify dates</a>
            </div>
            <div class="p-3">
              <div class="d-flex gap-3 mb-3">
                <div class="image-ph" style="width:130px;height:96px;border-radius:2px;flex:none">${img("DressPH Ocean Resort")}</div>
                <div>
                  <h4 class="mb-1">DressPH Ocean Resort</h4>
                  <div style="font-size:.76rem;color:var(--dp-muted)">Corong-Corong Beach, El Nido, Palawan</div>
                  <div style="font-size:.76rem;color:var(--dp-charcoal);margin-top:.3rem">${stars(5)} <span class="muted">5-star resort · 9.2 Exceptional (312)</span></div>
                </div>
              </div>
              <div class="row g-2">
                ${[["Check-in", "Wed, 12 Mar 2025 · 2:00 PM"], ["Check-out", "Sun, 16 Mar 2025 · 12:00 PM"], ["Guests", "2 adults"], ["Room", "<span data-room-name>Deluxe Garden Room</span> · 1 king bed"]]
                  .map(([l, v]) => `<div class="col-sm-3"><div class="p-2 rounded-1" style="background:var(--dp-soft)"><div style="font-size:.56rem;letter-spacing:.1em;font-weight:700;color:var(--dp-muted)">${l.toUpperCase()}</div><div style="font-size:.76rem;font-weight:600;color:var(--dp-ink)">${v}</div></div></div>`).join("")}
              </div>
              <div class="d-flex gap-2 align-items-start p-2 mt-3 rounded-1" style="background:#e6f2ed">
                <i class="bi bi-shield-check text-success"></i>
                <div style="font-size:.76rem;color:#1d7355"><strong>Free cancellation until 10 March.</strong> Cancel before 2:00 PM on 10 Mar 2025 for a full refund.</div>
              </div>
            </div>
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <a href="rooms.html" class="muted" style="font-size:.78rem">← Back to rooms</a>
            <button class="btn btn-brand" data-next="2">Continue to guest details <i class="bi bi-arrow-right ms-1"></i></button>
          </div>
        </div>

        <!-- STEP 2 -->
        <div data-step-panel="2" class="d-none">
          <form data-validate-step="2" novalidate>
            <div class="card mb-3">
              <div class="d-flex justify-content-between align-items-center p-3 border-bottom border-line">
                <h5 class="mb-0" style="font-size:.95rem">Lead guest</h5>
                <span style="font-size:.7rem;color:var(--dp-muted)">Step 2 of 4</span>
              </div>
              <div class="p-3">
                <div class="row g-3">
                  <div class="col-md-6"><label class="form-label">First name</label><input class="form-control" required value="Camille"></div>
                  <div class="col-md-6"><label class="form-label">Last name</label><input class="form-control" required value="Reyes"></div>
                  <div class="col-md-6"><label class="form-label">Email address</label><input type="email" class="form-control" required value="camille.reyes@gmail.com"></div>
                  <div class="col-md-6"><label class="form-label">Mobile number</label><input class="form-control" required value="+63 917 555 0148"></div>
                </div>
                <div class="invalid-feedback d-block mt-2" style="font-size:.7rem">Your confirmation and e-receipt are sent to this address.</div>
              </div>
            </div>
            <div class="card mb-3">
              <div class="p-3 border-bottom border-line"><h5 class="mb-0" style="font-size:.95rem">Stay details <span class="muted" style="font-size:.7rem;font-weight:400">Optional</span></h5></div>
              <div class="p-3">
                <div class="row g-3">
                  <div class="col-md-6"><label class="form-label">Nationality</label><select class="form-select"><option>Philippines</option><option>Singapore</option><option>United States</option><option>Japan</option></select></div>
                  <div class="col-md-6"><label class="form-label">Estimated arrival</label><select class="form-select"><option>3:00 PM – 4:00 PM</option><option>2:00 PM – 3:00 PM</option><option>After 6:00 PM</option></select></div>
                  <div class="col-12"><label class="form-label">Special requests</label><textarea class="form-control" rows="3">Celebrating our honeymoon — a quiet room away from the bar would be wonderful. Arriving on the 1:30 PM flight from Manila.</textarea>
                  <div style="font-size:.68rem;color:var(--dp-muted)">Requests are passed to the property and cannot be guaranteed.</div></div>
                  <div class="col-12">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="terms" required checked>
                      <label class="form-check-label" for="terms" style="font-size:.76rem">I accept the booking conditions and the property's cancellation policy, and confirm I am 18 or older.</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <button class="muted btn btn-ghost p-0" data-prev="1" type="button">← Back to reservation</button>
              <button class="btn btn-brand" data-next="3" type="button">Continue to payment <i class="bi bi-arrow-right ms-1"></i></button>
            </div>
          </form>
        </div>

        <!-- STEP 3 -->
        <div data-step-panel="3" class="d-none">
          <div class="card mb-3">
            <div class="p-3 border-bottom border-line"><h5 class="mb-0" style="font-size:.95rem">Payment method</h5></div>
            <div class="p-3">
              <div class="row g-2 mb-3">
                ${[["card", "credit-card-2-front", "Credit / debit card"], ["gcash", "phone", "GCash"], ["maya", "wallet2", "Maya"], ["bank", "bank", "Bank transfer"]]
                  .map(([id, ic, label], i) => `<div class="col-3"><button class="pay-method ${i === 0 ? "active" : ""}" data-pay-method="${id}" type="button"><i class="bi bi-${ic}"></i><span>${label}</span></button></div>`).join("")}
              </div>
              <div class="p-2 rounded-1 mb-3" style="background:#fbf1df;font-size:.72rem;color:#8a5f1a">
                <i class="bi bi-info-circle me-1"></i> Demonstration interface — sample details only. No real payment is processed.
              </div>
              <div data-pay-form="card">
                <div class="row g-3">
                  <div class="col-12"><label class="form-label">Card number</label><input class="form-control" value="4242 4242 4242 4242" required></div>
                  <div class="col-12"><label class="form-label">Name on card</label><input class="form-control" value="CAMILLE M REYES" required></div>
                  <div class="col-6"><label class="form-label">Expiry date</label><input class="form-control" value="03 / 28" required></div>
                  <div class="col-6"><label class="form-label">CVC</label><input class="form-control" value="•••" required></div>
                </div>
              </div>
              <div data-pay-form="gcash" class="d-none">
                <label class="form-label">GCash mobile number</label>
                <input class="form-control mb-2" value="+63 917 555 0148">
                <p style="font-size:.74rem;color:var(--dp-muted)">You will receive a payment request in the GCash app. Approve it within 10 minutes.</p>
              </div>
              <div data-pay-form="maya" class="d-none">
                <label class="form-label">Maya account</label>
                <input class="form-control mb-2" value="camille.reyes@gmail.com">
                <p style="font-size:.74rem;color:var(--dp-muted)">A one-time payment link is emailed to this address.</p>
              </div>
              <div data-pay-form="bank" class="d-none">
                <div class="p-2 rounded-1" style="background:var(--dp-soft);font-size:.76rem">
                  <strong>BPI · DRESSPH Hotels Inc.</strong><br>
                  Account 0012-3456-7890 · Reference: your reservation number.
                </div>
              </div>
            </div>
          </div>
          <div class="card mb-3">
            <div class="p-3 border-bottom border-line"><h5 class="mb-0" style="font-size:.95rem">Billing information</h5></div>
            <div class="p-3">
              <div class="row g-3">
                <div class="col-md-6"><label class="form-label">Country</label><select class="form-select"><option>Philippines</option></select></div>
                <div class="col-md-6"><label class="form-label">City</label><input class="form-control" value="Quezon City"></div>
                <div class="col-12"><label class="form-label">Billing address</label><input class="form-control" value="42 Sct. Borromeo St., Barangay Sacred Heart"></div>
                <div class="col-md-4"><label class="form-label">Postal code</label><input class="form-control" value="1103"></div>
              </div>
            </div>
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <button class="muted btn btn-ghost p-0" data-prev="2" type="button">← Back to guest details</button>
            <button class="btn btn-brand" data-next="4" type="button" data-pay-label>Pay ₱37,856</button>
          </div>
        </div>

        <!-- STEP 4 -->
        <div data-step-panel="4" class="d-none">
          <div class="card text-center p-4">
            <div class="mx-auto mb-3" style="width:60px;height:60px;border-radius:50%;background:#e6f2ed;display:grid;place-items:center">
              <i class="bi bi-check-lg" style="font-size:1.6rem;color:var(--dp-success)"></i>
            </div>
            <div class="eyebrow mb-1" style="color:var(--dp-success)">Reservation confirmed</div>
            <h2 class="mb-2">You are booked, Camille.</h2>
            <p class="lead-sm mx-auto" style="max-width:52ch">A confirmation and e-receipt are on their way to camille.reyes@gmail.com. The property has been notified and will have your room ready from 2:00 PM.</p>
            <div class="d-flex flex-wrap justify-content-center gap-4 p-3 my-3 rounded-1" style="background:var(--dp-soft)">
              <div><div class="kicker">Reservation</div><div style="font-weight:700;color:var(--dp-ink)" data-booking-ref>DR-48213</div></div>
              <div><div class="kicker">Payment</div><div style="font-weight:600;color:var(--dp-success)">Paid in full · ₱37,856</div></div>
              <div><div class="kicker">Paid with</div><div style="font-weight:600;color:var(--dp-ink)">Visa ···· 4242</div></div>
            </div>
            <div class="d-flex gap-3 align-items-center p-3 border border-line rounded-1 text-start">
              <div class="image-ph" style="width:96px;height:72px;border-radius:2px;flex:none">${img("DressPH Ocean Resort")}</div>
              <div class="flex-grow-1">
                <div style="font-family:var(--dp-display);font-size:1.15rem">DressPH Ocean Resort</div>
                <div style="font-size:.74rem;color:var(--dp-muted)"><span data-room-name>Deluxe Garden Room</span> · 2 adults · Corong-Corong, El Nido</div>
              </div>
              <div class="text-end"><div style="font-size:.78rem;font-weight:600">12 – 16 Mar 2025</div><div style="font-size:.7rem;color:var(--dp-muted)">4 nights</div></div>
            </div>
            <div class="row g-2 mt-3">
              ${[["envelope", "Confirmation email", "Forward it to your travel companion in one tap."], ["calendar-check", "Add to calendar", "Check-in 2:00 PM, 12 Mar 2025."], ["chat-dots", "Message the property", "Arrange the Lio airport transfer."]]
                .map(([ic, t, d]) => `
                  <div class="col-md-4 text-start"><div class="p-2 rounded-1 h-100" style="background:var(--dp-soft)">
                    <i class="bi bi-${ic} text-teal"></i>
                    <div style="font-size:.76rem;font-weight:600;color:var(--dp-ink);margin-top:.2rem">${t}</div>
                    <div style="font-size:.7rem;color:var(--dp-muted)">${d}</div>
                  </div></div>`).join("")}
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center mt-4">
              <a class="btn btn-brand" href="account-reservations.html"><i class="bi bi-download me-1"></i> Manage booking</a>
              <a class="btn btn-outline-ink" href="#" onclick="event.preventDefault();window.print()"><i class="bi bi-printer me-1"></i> Print reservation</a>
              <a class="btn btn-outline-ink" href="index.html">Return to homepage</a>
            </div>
          </div>
        </div>
      </div>

      <!-- SUMMARY -->
      <aside class="col-lg-4">
        <div class="card position-sticky" style="top:96px">
          <div class="p-3 border-bottom border-line"><h5 class="mb-0" style="font-size:.95rem">Price summary</h5></div>
          <div class="p-3">
            <div class="d-flex justify-content-between py-1" style="font-size:.8rem"><span class="muted" data-room-line>₱8,450 × 4 nights</span><span>₱33,800</span></div>
            <div class="d-flex justify-content-between py-1" style="font-size:.8rem"><span class="muted">Taxes & service (12%)</span><span>₱4,056</span></div>
            <div class="d-flex justify-content-between py-1" style="font-size:.8rem"><span class="muted">Booking fee</span><span>₱0</span></div>
            <div class="d-flex justify-content-between align-items-end pt-2 mt-2 border-top border-line">
              <div><div style="font-weight:600;color:var(--dp-ink)">Total payable</div><div style="font-size:.68rem;color:var(--dp-muted)">PHP · all taxes included</div></div>
              <div style="font-size:1.4rem;font-weight:600;color:var(--dp-ink)" data-room-total>₱37,856</div>
            </div>
            <ul class="list-tick mt-3 mb-0">
              <li><i class="bi bi-check2"></i> Free cancellation until 10 Mar</li>
              <li><i class="bi bi-check2"></i> No booking fees</li>
              <li><i class="bi bi-check2"></i> Instant confirmation</li>
            </ul>
          </div>
        </div>
        <p class="mt-2" style="font-size:.68rem;color:var(--dp-muted)">Your reservation is held for 20 minutes while you complete checkout.</p>
      </aside>
    </div>
  </div>
</section>`,
  });
};
