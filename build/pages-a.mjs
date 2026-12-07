import { publicPage, sectionHead, img, stars, badge, peso } from "./layout.mjs";

/* ------------------------------------------------------------------ data */
export const HOTELS = [
  { id: "dressph", name: "DressPH Ocean Resort", loc: "El Nido, Palawan", price: 8450, stars: 5, score: 9.2, reviews: 312, tag: "GUEST FAVOURITE", amenities: ["Beachfront", "Swimming pool", "Free breakfast", "Free Wi-Fi", "Air conditioning", "Parking"], blurb: "Forty-two rooms and villas facing west over Bacuit Bay, ten minutes from El Nido town." },
  { id: "azure", name: "Azure Coast Resort", loc: "Boracay, Aklan", price: 12200, stars: 5, score: 9.0, reviews: 486, tag: "BEACHFRONT", amenities: ["Beachfront", "Swimming pool", "Free breakfast", "Free Wi-Fi", "Air conditioning"], blurb: "White Beach station one, with a long pool deck and a reef you can swim to." },
  { id: "highlands", name: "Highlands Retreat", loc: "Baguio, Benguet", price: 4800, stars: 4, score: 8.8, reviews: 174, tag: "MOUNTAIN", amenities: ["Free breakfast", "Free Wi-Fi", "Parking", "Pet friendly"], blurb: "Pine-forest cabins above the fog line, twenty minutes from Session Road." },
  { id: "siargao", name: "Siargao Palm Escape", loc: "General Luna, Siargao", price: 6900, stars: 4, score: 8.9, reviews: 208, tag: "NEW", amenities: ["Swimming pool", "Free Wi-Fi", "Air conditioning"], blurb: "Six villas behind Cloud 9, a short walk from the surf break." },
  { id: "lagen", name: "Lagen Cliff Villas", loc: "Lagen Island, Palawan", price: 14200, stars: 5, score: 9.4, reviews: 184, tag: "LUXURY", amenities: ["Beachfront", "Swimming pool", "Free breakfast", "Free Wi-Fi"], blurb: "Private cove, twelve cliff villas, all-inclusive dining." },
  { id: "garden", name: "El Nido Garden Inn", loc: "El Nido town, Palawan", price: 3150, stars: 3, score: 8.6, reviews: 421, tag: "GREAT VALUE", amenities: ["Swimming pool", "Free Wi-Fi", "Air conditioning"], blurb: "Simple, spotless rooms in the middle of town — walk to everything." },
  { id: "bacuit", name: "Bacuit Bay Lookout", loc: "Corong-Corong, El Nido", price: 6800, stars: 4, score: 8.9, reviews: 208, tag: "SEA VIEW", amenities: ["Free breakfast", "Free Wi-Fi", "Air conditioning", "Parking"], blurb: "Balconies over the bay, the best sunset in Corong-Corong." },
  { id: "bohol", name: "Bohol Tropical Haven", loc: "Panglao, Bohol", price: 5600, stars: 4, score: 8.7, reviews: 264, tag: "FAMILY", amenities: ["Beachfront", "Swimming pool", "Free breakfast", "Free Wi-Fi"], blurb: "Family villas with kitchens, five minutes from Alona Beach." },
];

export const DESTINATIONS = [
  { name: "El Nido", region: "Palawan · Luzon", stays: 116, island: "Luzon", season: "Nov – May", slug: "destination-el-nido.html" },
  { name: "Boracay", region: "Aklan · Visayas", stays: 204, island: "Visayas", season: "Nov – Apr", slug: "hotels.html" },
  { name: "Siargao", region: "Surigao del Norte · Mindanao", stays: 88, island: "Mindanao", season: "Mar – Oct", slug: "hotels.html" },
  { name: "Coron", region: "Palawan · Luzon", stays: 64, island: "Luzon", season: "Dec – May", slug: "hotels.html" },
  { name: "Cebu", region: "Cebu · Visayas", stays: 142, island: "Visayas", season: "Year round", slug: "hotels.html" },
  { name: "Panglao", region: "Bohol · Visayas", stays: 96, island: "Visayas", season: "Nov – May", slug: "hotels.html" },
  { name: "Baguio", region: "Benguet · Luzon", stays: 78, island: "Luzon", season: "Nov – Feb", slug: "hotels.html" },
  { name: "Tagaytay", region: "Cavite · Luzon", stays: 62, island: "Luzon", season: "Oct – Mar", slug: "hotels.html" },
  { name: "Puerto Galera", region: "Oriental Mindoro · Luzon", stays: 48, island: "Luzon", season: "Nov – May", slug: "hotels.html" },
  { name: "Camiguin", region: "Camiguin · Mindanao", stays: 34, island: "Mindanao", season: "Mar – Sep", slug: "hotels.html" },
  { name: "La Union", region: "La Union · Luzon", stays: 52, island: "Luzon", season: "Oct – Feb", slug: "hotels.html" },
  { name: "General Luna", region: "Siargao · Mindanao", stays: 54, island: "Mindanao", season: "Mar – Oct", slug: "hotels.html" },
];

/* ------------------------------------------------------------------ parts */
export const searchBar = () => `
<form class="search-card" action="hotels.html">
  <div class="row g-0 align-items-end">
    <div class="col-lg-3 col-md-6">
      <div class="search-field">
        <div class="lbl">Destination</div>
        <select class="form-select border-0 p-0 bg-transparent fw-semibold" name="destination" aria-label="Destination">
          ${DESTINATIONS.map((d) => `<option>${d.name}, ${d.region.split(" · ")[0]}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="col-lg-2 col-md-6">
      <div class="search-field">
        <div class="lbl">Check-in</div>
        <input type="date" class="form-control border-0 p-0 bg-transparent fw-semibold" name="checkin" value="2025-03-12" aria-label="Check in">
      </div>
    </div>
    <div class="col-lg-2 col-md-6">
      <div class="search-field">
        <div class="lbl">Check-out</div>
        <input type="date" class="form-control border-0 p-0 bg-transparent fw-semibold" name="checkout" value="2025-03-16" aria-label="Check out">
      </div>
    </div>
    <div class="col-lg-2 col-md-6">
      <div class="search-field">
        <div class="lbl">Guests</div>
        <select class="form-select border-0 p-0 bg-transparent fw-semibold" name="guests" aria-label="Guests">
          <option>2 adults · 0 children</option>
          <option>1 adult</option>
          <option>2 adults · 1 child</option>
          <option>4 adults</option>
        </select>
      </div>
    </div>
    <div class="col-lg-1 col-md-6">
      <div class="search-field">
        <div class="lbl">Rooms</div>
        <select class="form-select border-0 p-0 bg-transparent fw-semibold" name="rooms" aria-label="Rooms">
          <option>1</option><option>2</option><option>3</option>
        </select>
      </div>
    </div>
    <div class="col-lg-2 col-12 p-2">
      <button class="btn btn-teal w-100" type="submit"><i class="bi bi-search me-2"></i>Search hotels</button>
    </div>
  </div>
</form>`;

export const stayCard = (h) => `
<article class="stay-card">
  <div class="stay-media">
    ${img(h.name + " — " + h.loc)}
    <span class="tag">${h.tag}</span>
    <button class="stay-fav" data-fav="${h.id}" aria-label="Save ${h.name}"><i class="bi bi-heart"></i></button>
  </div>
  <div class="stay-body">
    <div class="d-flex justify-content-between align-items-start gap-2">
      <h4 class="mb-0">${h.name}</h4>
      <span class="score-pill">${h.score.toFixed(1)}</span>
    </div>
    <div class="d-flex align-items-center gap-1 mb-2">
      <i class="bi bi-geo-alt" style="font-size:.7rem;color:var(--dp-muted)"></i>
      <span style="font-size:.75rem;color:var(--dp-muted)">${h.loc}</span>
    </div>
    <div class="d-flex align-items-center gap-2 mb-3">
      ${stars(h.stars)}<span style="font-size:.7rem;color:var(--dp-muted)">(${h.reviews} reviews)</span>
    </div>
    <div class="d-flex justify-content-between align-items-end pt-2 border-top border-line">
      <div><span class="price">${peso(h.price)}</span> <small class="muted">/ night</small></div>
      <a class="btn btn-ghost p-0" href="hotel.html" style="font-size:.72rem">View stay <i class="bi bi-arrow-right"></i></a>
    </div>
  </div>
</article>`;

/* ------------------------------------------------------------------- home */
export const home = () =>
  publicPage({
    title: "Discover the Philippines",
    description: "Handpicked hotels, resorts and island stays across 12 Philippine destinations. Book direct with honest peso rates.",
    active: "index.html",
    body: `
<section class="hero">
  <div class="hero-media">${img("El Nido limestone lagoon at sunrise", "w-100 h-100", "object-fit:cover")}</div>
  <div class="hero-overlay"></div>
  <div class="container container-wide hero-inner">
    <div class="row">
      <div class="col-lg-7">
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="hero-rule"></span>
          <span class="eyebrow eyebrow-gold">Philippine hospitality, reimagined</span>
        </div>
        <h1 class="mb-3">Discover the Philippines.<br>Stay Extraordinary.</h1>
        <p class="mb-4 max-46" style="font-size:1rem">Handpicked resorts, island hideaways and city suites across 12 Philippine destinations — booked with honest rates, local knowledge and genuine care.</p>
        <div class="d-flex gap-3 flex-wrap">
          <a class="btn btn-light-solid" href="destinations.html">Explore destinations <i class="bi bi-arrow-right ms-1"></i></a>
          <a class="btn btn-outline-light-ink" href="guides.html"><i class="bi bi-play-fill me-1"></i> Watch the film</a>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="container container-wide" style="margin-top:-56px;position:relative;z-index:5">${searchBar()}</div>

<section class="section">
  <div class="container container-wide">
    ${sectionHead("Explore the archipelago", "Twelve destinations.<br>One extraordinary country.", "From limestone lagoons in Palawan to pine ridges in Benguet — every stay is chosen by people who have walked the shoreline.", { href: "destinations.html", label: "All destinations" })}
    <div class="row g-3">
      ${DESTINATIONS.slice(0, 3).map((d) => `
        <div class="col-md-4">
          <a class="dest-card" href="${d.slug}">
            ${img(d.name + ", " + d.region)}
            <span class="shade"></span>
            <div class="meta">
              <div class="region">${d.region}</div>
              <h3>${d.name}</h3>
              <div class="count">${d.stays} stays</div>
            </div>
          </a>
        </div>`).join("")}
    </div>
    <div class="d-flex flex-wrap align-items-center gap-2 mt-4">
      <span class="kicker">Also explore</span>
      ${DESTINATIONS.slice(3).map((d) => `<a class="chip" href="${d.slug}">${d.name}</a>`).join("")}
    </div>
  </div>
</section>

<section class="section bg-surface">
  <div class="container container-wide">
    ${sectionHead("Hand-picked stays", "Places our travellers return to.", "", { href: "hotels.html", label: "See all 480 stays" })}
    <div class="row g-4">
      ${HOTELS.slice(0, 4).map((h) => `<div class="col-md-6 col-xl-3">${stayCard(h)}</div>`).join("")}
    </div>
  </div>
</section>

<section class="section bg-navy position-relative">
  <div class="container container-wide position-relative">
    <div class="row gy-4 mb-5">
      <div class="col-lg-6">
        <div class="eyebrow eyebrow-gold mb-3">Why book with DRESSPH</div>
        <h2 class="text-white mb-0">Booking direct should<br>feel personal.</h2>
      </div>
      <div class="col-lg-5 offset-lg-1">
        <p style="color:#b9c4c6;font-size:.92rem;line-height:1.8">We are a Philippine team working with Philippine property owners. No call centres, no hidden mark-ups — just people who know the islands and answer when you write.</p>
      </div>
    </div>
    <div class="row g-4">
      ${[
        ["badge-check", "Locally verified stays", "Every property is inspected by our team before it is listed — from 12-room boutique inns to island resorts."],
        ["receipt", "Transparent PHP pricing", "Rates in Philippine pesos with taxes and fees shown up front. What you see at checkout is what you pay."],
        ["arrow-repeat", "Flexible cancellation", "Most stays offer free cancellation up to 48 hours before arrival, clearly marked on every room rate."],
        ["headset", "Filipino hospitality", "Manila-based support from 6am to midnight daily, with on-island contacts for every destination."],
      ].map(([ic, t, d]) => `
        <div class="col-md-6 col-lg-3">
          <div class="icon-box mb-3" style="background:rgba(255,255,255,.06);color:var(--dp-gold)"><i class="bi bi-${ic}"></i></div>
          <h5 class="text-white mb-2" style="font-family:var(--dp-font);font-size:.95rem;font-weight:600">${t}</h5>
          <p style="color:#a8b6b8;font-size:.82rem;line-height:1.75">${d}</p>
        </div>`).join("")}
    </div>
    <div class="stat-strip row g-3 mt-5 pt-4">
      ${[["12", "Destinations"], ["480+", "Verified stays"], ["96%", "Guest satisfaction"], ["₱0", "Booking fees"], ["6am–12mn", "Daily support"]]
        .map(([v, l]) => `<div class="col-6 col-md"><div class="stat"><div class="v">${v}</div><div class="l">${l}</div></div></div>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="container container-wide">
    ${sectionHead("Exclusive local experiences", "See the islands the way locals do.", "", { href: "guides.html", label: "All experiences" })}
    <div class="row g-4">
      <div class="col-lg-7">
        <a class="dest-card" href="guides.html" style="aspect-ratio:16/11">
          ${img("Bacuit Bay island hopping at first light")}
          <span class="shade"></span>
          <div class="meta">
            <div class="region">Palawan · 8 hours</div>
            <h3>Bacuit Bay island hopping at first light</h3>
            <div class="count">From ₱2,400 per person · boat, lunch and guide included</div>
          </div>
        </a>
      </div>
      <div class="col-lg-5">
        ${[
          ["Sunrise freediving in Siargao", "General Luna · 4 hours · From ₱1,850"],
          ["Coffee farm trail in Benguet", "Sagada · Full day · From ₱2,150"],
          ["Sandbar dinner in Bohol", "Panglao · Evening · From ₱3,200"],
        ].map(([t, m]) => `
          <a class="d-flex gap-3 align-items-center py-3 border-bottom border-line text-decoration-none" href="guides.html">
            <div class="image-ph" style="width:96px;height:74px;border-radius:2px;flex:none">${img(t)}</div>
            <div class="flex-grow-1">
              <h4 class="mb-1" style="font-size:1.05rem">${t}</h4>
              <div style="font-size:.75rem;color:var(--dp-muted)">${m}</div>
            </div>
            <i class="bi bi-arrow-up-right text-teal"></i>
          </a>`).join("")}
      </div>
    </div>
  </div>
</section>

<section class="section bg-surface">
  <div class="container container-wide">
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
      <div>
        <div class="eyebrow mb-2">Guest stories</div>
        <h2 class="mb-0">2,847 travellers.<br>The same first reaction.</h2>
      </div>
      <div class="text-end">
        <div class="mb-1">${stars(5)}</div>
        <div style="font-size:.78rem;color:var(--dp-muted)">4.9 average guest rating</div>
      </div>
    </div>
    <div class="row g-4">
      ${[
        ["We booked three islands in one week and every transfer was already arranged when we arrived. The team even moved our Siargao dates after a flight change — no fee, no fuss.", "Camille & Paulo Reyes", "Manila · Honeymoon in Siargao", "October 2024"],
        ["The rate on DressPH was ₱1,900 lower than the resort's own site for the same room, and breakfast was included. I have stopped comparing anywhere else.", "Hannah Villanueva", "Cebu City · Weekend in Bohol", "January 2025"],
        ["As a family of five we need two connecting rooms and a kitchen. Their consultant found us a Tagaytay house in an afternoon.", "Miguel Santos", "Quezon City · Family trip to Tagaytay", "December 2024"],
      ].map(([q, n, d, s]) => `
        <div class="col-md-4">
          <article class="card card-pad h-100 d-flex flex-column">
            <i class="bi bi-quote" style="color:var(--dp-gold);font-size:1.4rem"></i>
            <p class="mt-2" style="font-size:.86rem;line-height:1.8">${q}</p>
            <div class="mt-auto pt-3 border-top border-line">
              <div style="font-size:.8rem;font-weight:600;color:var(--dp-ink)">${n}</div>
              <div style="font-size:.74rem;color:var(--dp-muted)">${d}</div>
              <div style="font-size:.68rem;color:var(--dp-muted);margin-top:.2rem">${s}</div>
            </div>
          </article>
        </div>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="container container-wide">
    ${sectionHead("Travel guides", "Notes from the islands.", "", { href: "guides.html", label: "Read the journal" })}
    <div class="row g-4">
      ${[
        ["GUIDE · PALAWAN", "The best five days in El Nido, without the crowds", "Which lagoons to visit at which hour, where to eat in town, and the one boatman we send every guest to.", "destination-el-nido.html"],
        ["SEASONAL · VISAYAS", "When to book Boracay for calm water and fewer people", "A month-by-month look at weather, room rates and the festivals that fill the island.", "guides.html"],
        ["ROAD TRIP · LUZON", "A slow drive through Benguet's coffee country", "Three days of mountain roads, roadside strawberry stands and a farm stay above the clouds.", "guides.html"],
      ].map(([k, t, d, href]) => `
        <div class="col-md-4">
          <a class="d-block text-decoration-none" href="${href}">
            <div class="image-ph" style="aspect-ratio:16/10;border-radius:3px;overflow:hidden;position:relative">${img(t)}</div>
            <div class="pt-3">
              <div class="eyebrow" style="color:var(--dp-gold)">${k}</div>
              <h4 class="mt-1 mb-2">${t}</h4>
              <p style="font-size:.82rem;line-height:1.7;color:var(--dp-muted)">${d}</p>
              <span class="btn btn-ghost p-0" style="font-size:.75rem">Read article <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>`).join("")}
    </div>
  </div>
</section>

<section style="background:var(--dp-teal)" class="section-tight py-5">
  <div class="container container-wide">
    <div class="row g-4 align-items-center">
      <div class="col-lg-6">
        <div class="eyebrow mb-2" style="color:#9fd0ce">The DRESSPH letter</div>
        <h3 class="text-white mb-0" style="max-width:26ch">Island openings, quiet-season rates and one good guide each month.</h3>
      </div>
      <div class="col-lg-5 offset-lg-1">
        <form class="d-flex gap-2 bg-white rounded-1 p-1" onsubmit="event.preventDefault();dpToast('You are subscribed — welcome aboard','envelope-check');this.reset();">
          <input type="email" required class="form-control border-0" placeholder="your@email.com" aria-label="Email address" style="background:transparent">
          <button class="btn btn-brand" type="submit">Subscribe</button>
        </form>
        <small style="color:#a9d3d1">One email a month. Unsubscribe anytime — we never share your details.</small>
      </div>
    </div>
  </div>
</section>`,
  });

/* ------------------------------------------------------------- destinations */
export const destinationsPage = () =>
  publicPage({
    title: "Destinations",
    description: "Browse all twelve DRESSPH destinations across Luzon, Visayas and Mindanao.",
    active: "destinations.html",
    body: `
<section class="position-relative" style="background:var(--dp-navy)">
  <div class="position-absolute top-0 start-0 w-100 h-100">${img("Philippine islands from the air", "w-100 h-100", "object-fit:cover")}</div>
  <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(270deg,rgba(14,31,39,.05),rgba(14,31,39,.92))"></div>
  <div class="container container-wide position-relative" style="padding:88px 0">
    <div class="eyebrow eyebrow-gold mb-2">12 destinations · 480 verified stays</div>
    <h1 class="text-white mb-2" style="max-width:18ch">Where the Philippines is at its best.</h1>
    <p style="color:#cfd8d9;max-width:52ch">Island groups, seasons and the character of every shore — pick a region, then a stay.</p>
  </div>
</section>

<div class="bg-surface border-bottom border-line">
  <div class="container container-wide py-3 d-flex flex-wrap gap-3 justify-content-between align-items-center">
    <div class="d-flex flex-wrap gap-2" id="islandFilters">
      <button class="chip active" data-island="all">All destinations</button>
      <button class="chip" data-island="Luzon">Luzon</button>
      <button class="chip" data-island="Visayas">Visayas</button>
      <button class="chip" data-island="Mindanao">Mindanao</button>
    </div>
    <div class="d-flex gap-2">
      <input class="form-control" id="destSearch" placeholder="Search a destination" style="max-width:240px" aria-label="Search destinations">
      <select class="form-select" style="max-width:170px" aria-label="Sort">
        <option>Most booked</option><option>Best season</option><option>A – Z</option>
      </select>
    </div>
  </div>
</div>

<section class="section">
  <div class="container container-wide">
    <div class="row g-3" id="destGrid">
      ${DESTINATIONS.map((d) => `
        <div class="col-6 col-lg-3" data-island="${d.island}" data-name="${d.name.toLowerCase()}">
          <a class="dest-card" href="${d.slug}" style="aspect-ratio:4/4.4">
            ${img(d.name + " — " + d.region)}
            <span class="shade"></span>
            <span class="tag" style="position:absolute;top:12px;left:12px;background:rgba(255,255,255,.9);color:#172b36;font-size:.55rem;font-weight:700;letter-spacing:.14em;padding:.3rem .5rem;border-radius:2px">${d.island.toUpperCase()}</span>
            <div class="meta">
              <div class="region">${d.region}</div>
              <h3 style="font-size:1.45rem">${d.name}</h3>
              <div class="count">${d.stays} stays · best ${d.season}</div>
            </div>
          </a>
        </div>`).join("")}
    </div>
    <div class="empty-state d-none" id="destEmpty">
      <i class="bi bi-compass"></i>
      No destinations match that search — try “Palawan” or clear the filter.
    </div>
  </div>
</section>

<section class="section bg-surface">
  <div class="container container-wide">
    <div class="row g-4 align-items-center">
      <div class="col-lg-5">
        <div class="eyebrow mb-2">Not sure where to start?</div>
        <h2 class="mb-3">Tell us how you like to travel.</h2>
        <p class="lead-sm mb-4">Answer three questions and our destination specialists will send a shortlist within a day — no obligation, no booking fee.</p>
        <a class="btn btn-brand" href="about.html#contact">Ask a specialist <i class="bi bi-arrow-right ms-1"></i></a>
      </div>
      <div class="col-lg-7">
        <div class="row g-3">
          ${[["water", "Beach & diving", "El Nido, Coron, Panglao"], ["tree", "Mountains & cool air", "Baguio, Sagada, Tagaytay"], ["surfboard", "Surf & nightlife", "Siargao, La Union"], ["people", "Family & long stays", "Boracay, Cebu, Bohol"]]
            .map(([ic, t, d]) => `
              <div class="col-sm-6">
                <div class="card card-pad h-100">
                  <div class="icon-box mb-3"><i class="bi bi-${ic}"></i></div>
                  <h5 style="font-family:var(--dp-display);font-size:1.05rem">${t}</h5>
                  <p class="mb-0" style="font-size:.8rem;color:var(--dp-muted)">${d}</p>
                </div>
              </div>`).join("")}
        </div>
      </div>
    </div>
  </div>
</section>`,
    scripts: `<script>
      const chips = document.querySelectorAll('[data-island]');
      const cards = () => document.querySelectorAll('#destGrid [data-island]');
      let island = 'all', q = '';
      function apply(){
        let n = 0;
        cards().forEach(c => {
          const ok = (island === 'all' || c.dataset.island === island) && c.dataset.name.includes(q);
          c.classList.toggle('d-none', !ok); if (ok) n++;
        });
        document.getElementById('destEmpty').classList.toggle('d-none', n > 0);
      }
      document.getElementById('islandFilters').addEventListener('click', e => {
        const b = e.target.closest('[data-island]'); if (!b) return;
        document.querySelectorAll('#islandFilters .chip').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); island = b.dataset.island; apply();
      });
      document.getElementById('destSearch').addEventListener('input', e => { q = e.target.value.toLowerCase(); apply(); });
    </script>`,
  });

/* ------------------------------------------------------- destination detail */
export const destinationDetail = () => {
  const hotels = HOTELS.slice(0, 3);
  return publicPage({
    title: "El Nido, Palawan",
    description: "El Nido travel guide — attractions, best season, getting there and 116 verified stays.",
    active: "destinations.html",
    body: `
<section class="position-relative" style="min-height:460px;display:flex;align-items:flex-end;background:var(--dp-navy)">
  <div class="position-absolute top-0 start-0 w-100 h-100">${img("El Nido limestone cliffs and lagoon", "w-100 h-100", "object-fit:cover")}</div>
  <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(180deg,rgba(14,31,39,.55),rgba(14,31,39,.35) 40%,rgba(14,31,39,.92))"></div>
  <div class="container container-wide position-relative" style="padding:40px 0 48px">
    <nav aria-label="breadcrumb" class="mb-3"><ol class="breadcrumb mb-0" style="font-size:.72rem">
      <li class="breadcrumb-item"><a href="destinations.html" style="color:#dcd6c8">Destinations</a></li>
      <li class="breadcrumb-item active" style="color:#fff">Palawan · El Nido</li>
    </ol></nav>
    <div class="eyebrow eyebrow-gold mb-2">Luzon · Palawan</div>
    <h1 class="text-white mb-2">El Nido</h1>
    <p style="color:#dcd6c8;max-width:56ch" class="mb-3">Limestone towers over turquoise water, 45 islands in Bacuit Bay, and a town that still closes early enough for you to hear the sea.</p>
    <div class="d-flex flex-wrap gap-2">
      ${["116 verified stays", "Best Nov – May", "2h 10m from Manila", "5 islands to hop"].map((t) => `<span class="chip" style="border-color:rgba(255,255,255,.35);color:#fff">${t}</span>`).join("")}
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container container-wide">
    <div class="row g-5">
      <div class="col-lg-8">
        <div class="eyebrow mb-2">About El Nido</div>
        <h2 class="mb-3">A bay of forty-five islands</h2>
        <p>El Nido sits at the northern tip of Palawan, where the limestone karst of Bacuit Bay breaks into 45 islands and islets. The draw is the water: Big Lagoon and Small Lagoon at sunrise, Secret Beach through a crack in the rock, and reefs that start metres from the sand.</p>
        <p>The town itself is small and walkable, with Corong-Corong a quieter strip of beachfront stays a ten-minute tricycle ride south. Peak season runs from November to May, when the northeast monsoon keeps the bay flat and the island-hopping routes open.</p>

        <h3 class="mt-4 mb-3">Popular attractions</h3>
        <div class="row g-3 mb-4">
          ${[["Big Lagoon", "Boat · 25 min"], ["Small Lagoon", "Kayak · 30 min"], ["Secret Beach", "Boat · 40 min"], ["Nacpan Beach", "Tricycle · 45 min"]]
            .map(([t, m]) => `
              <div class="col-sm-6">
                <div class="card overflow-hidden h-100">
                  <div class="image-ph" style="height:150px">${img(t)}</div>
                  <div class="card-pad py-2">
                    <h5 class="mb-0" style="font-size:1rem">${t}</h5>
                    <div style="font-size:.72rem;color:var(--dp-muted)">${m}</div>
                  </div>
                </div>
              </div>`).join("")}
        </div>

        <h3 class="mb-3">Where to stay in El Nido</h3>
        <div class="row g-3">
          ${hotels.map((h) => `<div class="col-md-4">${stayCard(h)}</div>`).join("")}
        </div>

        <h3 class="mt-5 mb-3">Getting there</h3>
        ${[["airplane", "Fly to Lio Airport (ENI)", "1h 20m from Manila or Cebu. 4 flights daily, seasonal. Airport transfers 15–25 min to Corong-Corong."],
           ["airplane-fill", "Fly to Puerto Princesa (PPS)", "Then a 5–6 hour van ride north. Cheaper fares, longer day — most travellers take the 7:00 AM shuttle."],
           ["water", "Boat from Coron", "Fast ferry, 3h 30m, twice weekly. Only runs in calm season; check the schedule a week ahead."]]
          .map(([ic, t, d]) => `
            <div class="d-flex gap-3 align-items-start py-3 border-bottom border-line">
              <div class="icon-box" style="width:36px;height:36px"><i class="bi bi-${ic}"></i></div>
              <div><div style="font-weight:600;color:var(--dp-ink);font-size:.88rem">${t}</div>
              <div style="font-size:.82rem;color:var(--dp-muted)">${d}</div></div>
            </div>`).join("")}
      </div>

      <aside class="col-lg-4">
        <div class="card card-pad mb-3 bg-soft border-0">
          <h5 class="mb-3" style="font-size:1rem">Travel essentials</h5>
          ${[["Best time to visit", "November – May"], ["Average stay", "4 – 6 nights"], ["Currency", "Philippine peso (₱)"], ["Language", "Filipino · English"], ["Airport", "Lio (ENI) · 20 min"]]
            .map(([l, v]) => `<div class="d-flex justify-content-between py-2 border-bottom border-line" style="font-size:.8rem"><span class="muted">${l}</span><span style="font-weight:600;color:var(--dp-ink)">${v}</span></div>`).join("")}
        </div>
        <div class="card card-pad mb-3">
          <h5 class="mb-2" style="font-size:1rem">Weather in March</h5>
          <p style="font-size:.72rem;color:var(--dp-muted)">Typical conditions · demonstration data</p>
          <div class="row g-2 text-center">
            ${[["Tue", "sun", "31°"], ["Wed", "sun", "32°"], ["Thu", "cloud-sun", "30°"], ["Fri", "cloud-rain", "29°"], ["Sat", "sun", "31°"]]
              .map(([d, ic, t]) => `<div class="col"><div class="p-2 rounded-1" style="background:var(--dp-soft)"><div style="font-size:.65rem;color:var(--dp-muted)">${d}</div><i class="bi bi-${ic}" style="color:var(--dp-gold)"></i><div style="font-size:.78rem;font-weight:600">${t}</div></div></div>`).join("")}
          </div>
        </div>
        <div class="card card-pad bg-navy border-0 mb-3">
          <h5 class="text-white mb-2" style="font-size:1.1rem">Plan an El Nido stay</h5>
          <p style="color:#b9c4c6;font-size:.78rem">Enter your dates and we'll hold the best available rates across 116 verified properties.</p>
          <label class="form-label" style="color:#8fa3a8;font-size:.65rem">CHECK-IN</label>
          <input type="date" class="form-control mb-2" value="2025-03-12">
          <label class="form-label" style="color:#8fa3a8;font-size:.65rem">CHECK-OUT</label>
          <input type="date" class="form-control mb-3" value="2025-03-16">
          <a class="btn btn-gold w-100" href="hotels.html">Search stays <i class="bi bi-arrow-right ms-1"></i></a>
        </div>
        <div class="card card-pad">
          <h5 class="mb-3" style="font-size:1rem">Nearby destinations</h5>
          ${[["Coron", "Palawan · 64 stays"], ["Puerto Princesa", "Palawan · 38 stays"], ["San Vicente", "Palawan · 22 stays"]]
            .map(([n, m]) => `<a class="d-flex gap-3 align-items-center py-2 text-decoration-none" href="hotels.html">
              <div class="image-ph" style="width:52px;height:44px;border-radius:2px;flex:none">${img(n)}</div>
              <div class="flex-grow-1"><div style="font-family:var(--dp-display);font-size:.98rem;color:var(--dp-ink)">${n}</div><div style="font-size:.68rem;color:var(--dp-muted)">${m}</div></div>
              <i class="bi bi-chevron-right" style="font-size:.7rem;color:var(--dp-muted)"></i></a>`).join("")}
        </div>
      </aside>
    </div>
  </div>
</section>`,
  });
};

/* ----------------------------------------------------------------- guides */
export const guidesPage = () =>
  publicPage({
    title: "Travel guides & experiences",
    description: "Philippine travel guides, seasonal advice and island experiences curated by DRESSPH.",
    active: "guides.html",
    body: `
<section class="section-tight bg-surface border-bottom border-line">
  <div class="container container-wide">
    <div class="eyebrow mb-2">The journal</div>
    <h1 class="mb-2" style="max-width:20ch">Notes from the islands.</h1>
    <p class="lead-sm max-60 mb-0">Practical guides written by the people who verify our stays — seasons, boats, roads and where to eat.</p>
  </div>
</section>

<section class="section">
  <div class="container container-wide">
    <div class="d-flex flex-wrap gap-2 mb-4">
      ${["All", "Destination guides", "Seasons", "Food", "Road trips", "Experiences"].map((t, i) => `<button class="chip ${i === 0 ? "active" : ""}">${t}</button>`).join("")}
    </div>
    <div class="row g-4">
      ${[
        ["GUIDE · PALAWAN", "The best five days in El Nido, without the crowds", "Which lagoons to visit at which hour, where to eat in town, and the one boatman we send every guest to.", "destination-el-nido.html", "9 min read"],
        ["SEASONAL · VISAYAS", "When to book Boracay for calm water and fewer people", "A month-by-month look at weather, room rates and the festivals that fill the island.", "hotels.html", "7 min read"],
        ["ROAD TRIP · LUZON", "A slow drive through Benguet's coffee country", "Three days of mountain roads, roadside strawberry stands and a farm stay above the clouds.", "hotels.html", "11 min read"],
        ["EXPERIENCE · SIARGAO", "Freediving before the surfers wake up", "Where to learn, who to dive with, and why sunrise is the only time that matters.", "hotels.html", "6 min read"],
        ["FOOD · CEBU", "Lechon, sutukil and the market breakfasts worth waking for", "A eating itinerary that starts at 6am and ends with mangoes.", "hotels.html", "8 min read"],
        ["GUIDE · BOHOL", "Panglao with children: what actually works", "Nap-friendly boat times, shallow reefs, and the two resorts with real kitchens.", "hotels.html", "7 min read"],
      ].map(([k, t, d, href, read]) => `
        <div class="col-md-6 col-lg-4">
          <a class="d-block text-decoration-none h-100" href="${href}">
            <div class="image-ph" style="aspect-ratio:16/10;border-radius:3px;overflow:hidden">${img(t)}</div>
            <div class="pt-3">
              <div class="eyebrow" style="color:var(--dp-gold)">${k}</div>
              <h4 class="mt-1 mb-2">${t}</h4>
              <p style="font-size:.82rem;line-height:1.7;color:var(--dp-muted)">${d}</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="btn btn-ghost p-0" style="font-size:.75rem">Read article <i class="bi bi-arrow-right"></i></span>
                <small class="muted">${read}</small>
              </div>
            </div>
          </a>
        </div>`).join("")}
    </div>
  </div>
</section>

<section class="section bg-navy">
  <div class="container container-wide">
    <div class="row g-4 align-items-center">
      <div class="col-lg-7">
        <div class="eyebrow eyebrow-gold mb-2">Experiences</div>
        <h2 class="text-white mb-3">Book the day, not just the bed.</h2>
        <p style="color:#b9c4c6;max-width:52ch">Island hopping, freediving, coffee trails and sandbar dinners — run by the same people who look after your stay.</p>
      </div>
      <div class="col-lg-5">
        <div class="d-grid gap-2">
          ${[["Bacuit Bay island hopping", "Palawan · 8 hours", "₱2,400"], ["Sunrise freediving", "Siargao · 4 hours", "₱1,850"], ["Coffee farm trail", "Benguet · Full day", "₱2,150"]]
            .map(([t, m, p]) => `
              <a class="card card-pad d-flex justify-content-between align-items-center text-decoration-none" href="hotels.html" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)">
                <div><div style="color:#fff;font-size:.9rem;font-weight:600">${t}</div><div style="color:#8fa3a8;font-size:.72rem">${m}</div></div>
                <span style="color:var(--dp-gold);font-weight:600">${p}</span>
              </a>`).join("")}
        </div>
      </div>
    </div>
  </div>
</section>`,
  });
