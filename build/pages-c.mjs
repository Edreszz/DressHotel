import { publicPage, authShell, img, stars, peso } from "./layout.mjs";

export const aboutPage = () =>
  publicPage({
    title: "About & contact",
    description: "DRESSPH Hotels — a Philippine company for Philippine travel. Our story, team, values and contact details.",
    active: "about.html",
    body: `
<section class="position-relative" style="background:var(--dp-navy)">
  <div class="position-absolute top-0 start-0 w-100 h-100">${img("Philippine islands from the air", "w-100 h-100", "object-fit:cover")}</div>
  <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(270deg,rgba(14,31,39,.1),rgba(14,31,39,.94))"></div>
  <div class="container container-wide position-relative" style="padding:80px 0 72px">
    <div class="eyebrow eyebrow-gold mb-2">About DRESSPH Hotels</div>
    <h1 class="text-white mb-0" style="max-width:20ch">A Philippine company, for Philippine travel.</h1>
  </div>
</section>

<section class="section-tight">
  <div class="container container-wide">
    <div class="row g-5 align-items-center">
      <div class="col-lg-6">
        <div class="eyebrow mb-2">Our story</div>
        <h2 class="mb-3">We started with one question: why is it so hard to book a good stay in your own country?</h2>
        <p>DRESSPH began in 2019 with eight properties in El Nido and a spreadsheet. Six years later we work with 480 verified hotels, resorts and island camps across twelve destinations — still with the same rule: if we haven't walked the property, it doesn't go on the site.</p>
        <p>We are a Filipino team of 34 in Manila, Cebu and Siargao. Rates are quoted in pesos with taxes included, cancellations are stated in plain language, and support is answered by people who can name the boatman.</p>
        <div class="row g-3 mt-4">
          ${[["34", "Team members"], ["480+", "Verified properties"], ["12", "Destinations"], ["2 min", "Average reply"]]
            .map(([v, l]) => `<div class="col-6 col-md-3"><div class="p-3 rounded-1" style="background:var(--dp-soft)"><div class="display-font" style="font-size:1.5rem">${v}</div><div style="font-size:.7rem;color:var(--dp-muted)">${l}</div></div></div>`).join("")}
        </div>
      </div>
      <div class="col-lg-5 offset-lg-1">
        <div class="image-ph" style="aspect-ratio:4/3;border-radius:3px;overflow:hidden">${img("Our team in El Nido")}</div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-surface">
  <div class="container container-wide">
    <h2 class="mb-4">What we hold ourselves to</h2>
    <div class="row g-4">
      ${[["compass", "Mission", "Make Philippine hospitality easy to book, honestly priced and genuinely local — for travellers and for the families who run these properties."],
         ["eye", "Vision", "A country where a small inn in Camiguin can compete for the same guest as a city hotel, on service rather than marketing budget."],
         ["hand-thumbs-up", "Values", "Verify in person. Quote the real price. Answer quickly. Never sell a room we cannot confirm."]]
        .map(([ic, t, d]) => `
          <div class="col-md-4">
            <div class="icon-box mb-3"><i class="bi bi-${ic}"></i></div>
            <h4>${t}</h4>
            <p style="font-size:.86rem;line-height:1.8;color:var(--dp-muted)">${d}</p>
          </div>`).join("")}
    </div>
  </div>
</section>

<section class="section" id="team">
  <div class="container container-wide">
    <div class="eyebrow mb-2">The team</div>
    <h2 class="mb-4">The people behind the bookings</h2>
    <div class="row g-4">
      ${[["Mika Reyes", "Head of guest experience"], ["Paolo Dizon", "Destinations lead, Palawan"], ["Ana Rivera", "Partner operations"], ["Joel Santos", "Co-founder & product"]]
        .map(([n, r]) => `
          <div class="col-6 col-lg-3">
            <div class="image-ph mb-2" style="aspect-ratio:1;border-radius:2px;display:grid;place-items:center">
              ${img(n)}
              <span class="display-font" style="position:absolute;font-size:2rem;color:var(--dp-muted)">${n.split(" ").map((x) => x.charAt(0)).join("")}</span>
            </div>
            <div style="font-size:.85rem;font-weight:600;color:var(--dp-ink)">${n}</div>
            <div style="font-size:.75rem;color:var(--dp-muted)">${r}</div>
          </div>`).join("")}
    </div>
  </div>
</section>

<section class="section bg-surface" id="contact">
  <div class="container container-wide">
    <div class="row g-5">
      <div class="col-lg-7">
        <div class="eyebrow mb-2">Contact us</div>
        <h2 class="mb-2">Tell us what you need</h2>
        <p class="lead-sm mb-4">Reservations, group bookings, or a property you think we should list — we read every message.</p>
        <form onsubmit="event.preventDefault();dpToast('Message sent — we reply within a day','envelope-check');this.reset();">
          <div class="row g-3">
            <div class="col-md-6"><label class="form-label">Full name</label><input class="form-control" required placeholder="Camille Reyes"></div>
            <div class="col-md-6"><label class="form-label">Email address</label><input type="email" class="form-control" required placeholder="you@email.com"></div>
            <div class="col-12"><label class="form-label">What is this about?</label>
              <select class="form-select"><option>An existing reservation</option><option>A new booking</option><option>Listing my property</option><option>Press & partnerships</option></select>
            </div>
            <div class="col-12"><label class="form-label">Message</label><textarea class="form-control" rows="4" required placeholder="We are arriving on the 1:30 PM flight and would like to arrange a transfer…"></textarea></div>
          </div>
          <button class="btn btn-brand mt-3" type="submit">Send message <i class="bi bi-arrow-right ms-1"></i></button>
        </form>
      </div>
      <aside class="col-lg-5">
        <div class="card card-pad mb-3 bg-soft border-0">
          <h4 class="mb-3" style="font-size:1.1rem">Reach us directly</h4>
          ${[["telephone", "Reservations", "+63 2 8888 0000"], ["envelope", "Email", "stay@dressphhotels.ph"], ["chat-dots", "Support chat", "6:00 AM – 12:00 MN daily"], ["geo-alt", "Office", "12F One Bonifacio High Street, Taguig"]]
            .map(([ic, l, v]) => `
              <div class="d-flex gap-2 py-2">
                <i class="bi bi-${ic} text-teal"></i>
                <div><div style="font-size:.68rem;color:var(--dp-muted)">${l}</div><div style="font-size:.82rem;font-weight:600;color:var(--dp-ink)">${v}</div></div>
              </div>`).join("")}
        </div>
        <div class="card" id="faq">
          <div class="p-3 border-bottom border-line"><h5 class="mb-0" style="font-size:.95rem">Common questions</h5></div>
          <div class="accordion accordion-flush" id="faqAcc">
            ${[["Can I change a confirmed booking?", "Contact support up to 48 hours before arrival — most changes are free."],
               ["Do you charge a booking fee?", "Never. The price you see includes taxes and fees."],
               ["How do I list my property?", "Apply through the partner portal; verification takes 5–7 days."],
               ["Is my payment secure?", "Card, GCash and Maya payments are encrypted and PCI-DSS compliant."]]
              .map(([q, a], i) => `
                <div class="accordion-item">
                  <h2 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${i}">${q}</button></h2>
                  <div id="faq${i}" class="accordion-collapse collapse ${i ? "" : "show"}" data-bs-parent="#faqAcc"><div class="accordion-body" style="font-size:.82rem">${a}</div></div>
                </div>`).join("")}
          </div>
        </div>
        <div class="card card-pad mt-3">
          <div style="font-size:.85rem;font-weight:600;color:var(--dp-ink)">Listing a property?</div>
          <p style="font-size:.78rem;color:var(--dp-muted)" class="mb-2">Create a partner account and submit your documents — approval usually takes under a week.</p>
          <a class="btn btn-outline-ink btn-sm" href="partner.html">Open partner portal</a>
        </div>
      </aside>
    </div>
  </div>
</section>`,
  });

/* ---------------------------------------------------------------- auth pages */
const field = (label, type, value, extra = "") => `
  <div class="mb-3">
    <label class="form-label">${label}</label>
    <input class="form-control" type="${type}" value="${value}" ${extra}>
  </div>`;

const socialRow = () => `
  <div class="d-flex align-items-center gap-2 my-3">
    <hr class="hr-line flex-grow-1"><span style="font-size:.7rem;color:var(--dp-muted)">or continue with</span><hr class="hr-line flex-grow-1">
  </div>
  <div class="d-flex gap-2">
    <button class="btn btn-outline-ink flex-fill" data-action="reply"><i class="bi bi-google me-1"></i> Google</button>
    <button class="btn btn-outline-ink flex-fill" data-action="reply"><i class="bi bi-facebook me-1"></i> Facebook</button>
  </div>`;

export const loginPage = () =>
  authShell({
    title: "Sign in",
    body: `
<div style="width:100%;max-width:392px">
  <a class="brandmark mb-4" href="index.html"><span class="mark">D</span><span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span></a>
  <h2 class="mb-1">Sign in to your account</h2>
  <p class="lead-sm mb-4">Manage reservations, saved stays and travel details.</p>
  <form onsubmit="event.preventDefault();window.location.href='account.html'">
    ${field("Email address", "email", "camille.reyes@gmail.com", "required")}
    <div class="mb-3">
      <label class="form-label">Password</label>
      <div class="input-group">
        <input class="form-control" type="password" value="dressph2025" required id="pw">
        <button class="btn btn-outline-ink" type="button" onclick="const i=document.getElementById('pw');i.type=i.type==='password'?'text':'password'"><i class="bi bi-eye"></i></button>
      </div>
    </div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div class="form-check"><input class="form-check-input" type="checkbox" id="remember" checked><label class="form-check-label" for="remember" style="font-size:.78rem">Remember me</label></div>
      <a href="forgot-password.html" style="font-size:.78rem;font-weight:600">Forgot password?</a>
    </div>
    <button class="btn btn-brand w-100" type="submit">Sign in</button>
  </form>
  ${socialRow()}
  <p class="text-center mt-4 mb-1" style="font-size:.78rem">New to DRESSPH? <a href="register.html" style="font-weight:600">Create an account</a></p>
  <p class="text-center" style="font-size:.68rem;color:var(--dp-muted)">Demo: sign in with any values — you'll land on the customer dashboard.</p>
  <div class="d-flex justify-content-center gap-3 mt-3" style="font-size:.7rem">
    <a href="partner.html" class="muted">Partner portal</a><span class="muted">·</span><a href="admin.html" class="muted">Admin console</a>
  </div>
</div>`,
  });

export const registerPage = () =>
  authShell({
    title: "Create account",
    body: `
<div style="width:100%;max-width:420px">
  <a class="brandmark mb-4" href="index.html"><span class="mark">D</span><span><span class="name d-block">DRESSPH</span><span class="sub d-block">HOTELS</span></span></a>
  <h2 class="mb-1">Create your account</h2>
  <p class="lead-sm mb-4">One account for bookings, saved stays and member rates.</p>
  <form onsubmit="event.preventDefault();window.location.href='account.html'">
    <div class="row g-2">
      <div class="col-6"><label class="form-label">First name</label><input class="form-control" required placeholder="Camille"></div>
      <div class="col-6"><label class="form-label">Last name</label><input class="form-control" required placeholder="Reyes"></div>
    </div>
    <div class="mb-3 mt-3"><label class="form-label">Email address</label><input type="email" class="form-control" required placeholder="you@email.com"></div>
    <div class="mb-3"><label class="form-label">Mobile number</label><input class="form-control" required placeholder="+63 917 555 0148"></div>
    <div class="mb-1"><label class="form-label">Password</label>
      <div class="input-group"><input class="form-control" type="password" required placeholder="8+ characters"><button class="btn btn-outline-ink" type="button"><i class="bi bi-eye"></i></button></div>
    </div>
    <div class="d-flex gap-1 mb-2">
      ${[1, 2, 3, 4].map((i) => `<span style="flex:1;height:4px;border-radius:2px;background:${i < 4 ? "var(--dp-success)" : "var(--dp-line)"}"></span>`).join("")}
    </div>
    <div style="font-size:.68rem;color:var(--dp-muted)" class="mb-3">Strong password · 8+ characters, one number</div>
    <div class="form-check mb-3">
      <input class="form-check-input" type="checkbox" id="acc" required>
      <label class="form-check-label" for="acc" style="font-size:.74rem">I accept the Terms of Service and Privacy Policy.</label>
    </div>
    <button class="btn btn-brand w-100" type="submit">Create account</button>
  </form>
  ${socialRow()}
  <p class="text-center mt-4 mb-0" style="font-size:.78rem">Already a member? <a href="login.html" style="font-weight:600">Sign in</a></p>
</div>`,
  });

export const forgotPage = () =>
  authShell({
    title: "Reset password",
    body: `
<div style="width:100%;max-width:392px">
  <div class="mb-3" style="width:52px;height:52px;border-radius:50%;background:var(--dp-soft);display:grid;place-items:center"><i class="bi bi-key" style="color:var(--dp-teal);font-size:1.2rem"></i></div>
  <h2 class="mb-1">Reset your password</h2>
  <p class="lead-sm mb-4">Enter the email on your account and we'll send a secure reset link. The link stays valid for 30 minutes.</p>
  <form onsubmit="event.preventDefault();this.nextElementSibling.classList.remove('d-none');this.reset();">
    <label class="form-label">Email address</label>
    <input type="email" class="form-control mb-3" required placeholder="camille.reyes@gmail.com">
    <button class="btn btn-brand w-100" type="submit">Send reset link</button>
  </form>
  <div class="d-none p-3 rounded-1 mt-3" style="background:#e6f2ed;font-size:.78rem;color:#1d7355">
    <i class="bi bi-envelope-check me-1"></i> If an account exists for that address, a reset link has been sent. Check your spam folder too.
  </div>
  <div class="text-center mt-4"><a href="login.html" style="font-size:.78rem"><i class="bi bi-arrow-left me-1"></i>Back to sign in</a></div>
</div>`,
  });

export const otpPage = () =>
  authShell({
    title: "Two-factor verification",
    body: `
<div style="width:100%;max-width:392px">
  <div class="mb-3" style="width:52px;height:52px;border-radius:50%;background:var(--dp-soft);display:grid;place-items:center"><i class="bi bi-shield-check" style="color:var(--dp-teal);font-size:1.2rem"></i></div>
  <h2 class="mb-1">Two-step verification</h2>
  <p class="lead-sm mb-4">We sent a 6-digit code to +63 917 ••• 0148. Enter it below to finish signing in.</p>
  <form onsubmit="event.preventDefault();window.location.href='account.html'">
    <div class="d-flex gap-2 mb-3">
      ${[4, 8, 2, "", "", ""].map((v) => `<input class="form-control text-center" maxlength="1" value="${v}" style="height:54px;font-size:1.2rem;font-weight:600" aria-label="Code digit">`).join("")}
    </div>
    <button class="btn btn-brand w-100" type="submit">Verify and continue</button>
  </form>
  <div class="d-flex justify-content-between mt-3" style="font-size:.72rem">
    <span class="muted">Resend code in 0:24</span><a href="#" onclick="event.preventDefault();dpToast('Code resent')">Use another method</a>
  </div>
  <p class="text-center mt-4" style="font-size:.68rem;color:var(--dp-muted)">Never share this code. DRESSPH will never ask for it by phone or email.</p>
</div>`,
  });

/* --------------------------------------------------------------- sitemap */
export const sitemapPage = () => {
  const groups = [
    ["Public website", [["index.html", "Homepage"], ["destinations.html", "Destinations index"], ["destination-el-nido.html", "Destination details — El Nido"], ["hotels.html", "Hotel search results"], ["hotel.html", "Hotel details"], ["rooms.html", "Room selection"], ["booking.html", "Checkout (4 steps)"], ["guides.html", "Travel guides & experiences"], ["about.html", "About & contact"]]],
    ["Authentication", [["login.html", "Sign in"], ["register.html", "Create account"], ["forgot-password.html", "Reset password"], ["verify.html", "Two-factor verification"]]],
    ["Customer account", [["account.html", "Dashboard overview"], ["account-reservations.html", "My reservations"], ["account-saved.html", "Saved hotels"]]],
    ["Hotel partner portal", [["partner.html", "Dashboard"], ["partner-reservations.html", "Reservations"], ["partner-calendar.html", "Booking calendar"], ["partner-rooms.html", "Room management"], ["partner-pricing.html", "Inventory & pricing"], ["partner-guests.html", "Guest management"], ["partner-reviews.html", "Reviews & reputation"], ["partner-promotions.html", "Promotions"], ["partner-analytics.html", "Analytics & reports"], ["partner-payments.html", "Payments & financials"], ["partner-settings.html", "Property settings & staff"]]],
    ["Super admin console", [["admin.html", "Platform overview"], ["admin-users.html", "User management"], ["admin-approvals.html", "Hotel partner approval"], ["admin-reservations.html", "Platform reservations"], ["admin-commissions.html", "Commissions & revenue"], ["admin-content.html", "Destinations & content"], ["admin-reviews.html", "Reviews moderation"], ["admin-promotions.html", "Promotions"], ["admin-support.html", "Support center"], ["admin-settings.html", "System settings & audit logs"]]],
  ];
  return publicPage({
    title: "Prototype map",
    description: "Every page in the DRESSPH prototype, linked.",
    active: "",
    body: `
<section class="section-tight bg-surface border-bottom border-line">
  <div class="container container-wide">
    <div class="eyebrow mb-2">Prototype map</div>
    <h1 class="mb-2">Every screen, connected.</h1>
    <p class="lead-sm max-60 mb-0">39 pages across four products. Every navigation item, table action and call to action on this site leads somewhere real.</p>
  </div>
</section>
<section class="section">
  <div class="container container-wide">
    <div class="row g-4">
      ${groups.map(([title, links]) => `
        <div class="col-md-6 col-lg-4">
          <div class="card card-pad h-100">
            <h5 class="mb-3" style="font-size:.95rem">${title}</h5>
            <ul class="list-unstyled d-grid gap-2 mb-0">
              ${links.map(([href, label]) => `<li><a href="${href}" style="font-size:.82rem"><i class="bi bi-arrow-up-right me-1" style="font-size:.65rem"></i>${label}</a></li>`).join("")}
            </ul>
          </div>
        </div>`).join("")}
    </div>
  </div>
</section>`,
  });
};

export const notFoundPage = () =>
  publicPage({
    title: "Page not found",
    description: "That page does not exist.",
    active: "",
    body: `
<section class="section text-center" style="padding:120px 0">
  <div class="container">
    <div class="display-font" style="font-size:5rem;color:var(--dp-line)">404</div>
    <h1 class="mb-2">That page has checked out.</h1>
    <p class="lead-sm mb-4">The link may be old, or the stay may no longer be listed.</p>
    <div class="d-flex gap-2 justify-content-center">
      <a class="btn btn-brand" href="index.html">Back to homepage</a>
      <a class="btn btn-outline-ink" href="sitemap.html">See all pages</a>
    </div>
  </div>
</section>`,
  });
