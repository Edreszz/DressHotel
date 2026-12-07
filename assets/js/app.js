/* ==========================================================================
   DRESSPH HOTELS — app.js
   Theme, chat, back to top, favourites, filters, booking wizard, calendar
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");

  function toast(message, icon = "check-circle") {
    let stack = $(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = `<i class="bi bi-${icon}"></i><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      setTimeout(() => el.remove(), 250);
    }, 2600);
  }
  window.dpToast = toast;

  /* ------------------------------------------------------------------ theme */
  const THEME_KEY = "dp-theme";
  const PRESET_KEY = "dp-preset";

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(mode) {
    const resolved = mode === "auto" ? systemTheme() : mode;
    document.body.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-bs-theme", resolved);
    document.body.setAttribute("data-theme-mode", mode);
    localStorage.setItem(THEME_KEY, mode);
    $$("[data-theme-label]").forEach((el) => {
      el.textContent = mode.charAt(0).toUpperCase() + mode.slice(1);
    });
    $$("[data-theme-option]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeOption === mode);
      btn.classList.toggle("btn-brand", btn.dataset.themeOption === mode);
    });
    const icon = $("#themeIcon");
    if (icon) {
      icon.className =
        "bi " + (resolved === "dark" ? "bi-sun" : "bi-moon-stars");
    }
  }

  function applyPreset(name) {
    document.body.setAttribute("data-preset", name);
    localStorage.setItem(PRESET_KEY, name);
    $$("[data-preset-option]").forEach((b) =>
      b.classList.toggle("active", b.dataset.presetOption === name)
    );
  }

  function initTheme() {
    const mode = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(mode);
    applyPreset(localStorage.getItem(PRESET_KEY) || "ivory");

    $$("[data-theme-option]").forEach((btn) =>
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeOption);
        toast("Appearance set to " + btn.dataset.themeOption);
      })
    );
    $$("[data-preset-option]").forEach((btn) =>
      btn.addEventListener("click", () => {
        applyPreset(btn.dataset.presetOption);
        toast("Theme: " + btn.dataset.presetOption);
      })
    );
    const toggle = $("#themeToggle");
    const panel = $("#themePanel");
    if (toggle && panel) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        panel.classList.toggle("open");
      });
      document.addEventListener("click", (e) => {
        if (!panel.contains(e.target) && !toggle.contains(e.target))
          panel.classList.remove("open");
      });
    }
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => {
        if (document.body.getAttribute("data-theme-mode") === "auto")
          applyTheme("auto");
      });
  }

  /* --------------------------------------------------------------- images */
  function initImages() {
    $$("img").forEach((img) => {
      const mark = () => {
        if (img.dataset.fallback === "1") return;
        img.dataset.fallback = "1";
        img.style.color = "transparent";
        img.style.fontSize = "0";
        img.style.color = "transparent";
        img.style.fontSize = "0";
        const wrap = img.parentElement;
        if (!wrap) return;
        wrap.classList.add("image-ph");
        const fb = document.createElement("div");
        fb.className = "img-fallback";
        fb.innerHTML = `<i class="bi bi-image"></i><span>${img.alt || "Image"}</span>`;
        wrap.appendChild(fb);
      };
      img.addEventListener("error", mark);
      img.addEventListener("load", () => {
        if (img.naturalWidth === 0) mark();
      });
      if (!img.getAttribute("src")) mark();
    });
  }

  /* ------------------------------------------------------------ back to top */
  function initBackToTop() {
    const btn = $("#backToTop");
    if (!btn) return;
    const onScroll = () => btn.classList.toggle("show", window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* ------------------------------------------------------------------ chat */
  const CHAT_REPLIES = {
    availability:
      "DressPH Ocean Resort has the Deluxe Garden Room at ₱8,450 and the Ocean Suite at ₱12,900 for 12–16 March. Shall I hold one for you?",
    transfer:
      "Airport transfers from Lio (ENI) are ₱1,200 each way for up to 4 guests. I can add it to your reservation.",
    cancellation:
      "Most stays are free to cancel until 48 hours before arrival — the exact policy is shown on every room rate.",
    default:
      "Thanks! A destination specialist will reply here in about 2 minutes. You can also call +63 2 8888 0000.",
  };

  function chatBubble(text, side, meta) {
    const el = document.createElement("div");
    el.className = "msg " + side;
    el.innerHTML = `${text}<span class="time">${meta}</span>`;
    return el;
  }

  function initChat() {
    const fab = $("#chatFab");
    const panel = $("#chatPanel");
    if (!fab || !panel) return;
    const body = $("#chatBody");
    const close = $("#chatClose");
    const form = $("#chatForm");
    const input = $("#chatInput");

    fab.addEventListener("click", () => {
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) input && input.focus();
    });
    close &&
      close.addEventListener("click", () => panel.classList.remove("open"));

    const now = () =>
      new Date().toLocaleTimeString("en-PH", {
        hour: "numeric",
        minute: "2-digit",
      });

    function reply(key, userText) {
      body.appendChild(chatBubble(userText, "out", now()));
      body.scrollTop = body.scrollHeight;
      setTimeout(() => {
        body.appendChild(
          chatBubble(
            CHAT_REPLIES[key] || CHAT_REPLIES.default,
            "in",
            "Mika · " + now()
          )
        );
        body.scrollTop = body.scrollHeight;
      }, 600);
    }

    $$("[data-quick]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const key = btn.dataset.quick;
        reply(key, btn.textContent.trim());
      })
    );

    form &&
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const value = input.value.trim();
        if (!value) return;
        input.value = "";
        reply("default", value);
      });
  }

  /* ------------------------------------------------------------ favourites */
  function initFavourites() {
    const KEY = "dp-favourites";
    let saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    $$("[data-fav]").forEach((btn) => {
      const id = btn.dataset.fav;
      if (saved.includes(id)) btn.classList.add("active");
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const on = btn.classList.toggle("active");
        saved = on ? [...new Set([...saved, id])] : saved.filter((x) => x !== id);
        localStorage.setItem(KEY, JSON.stringify(saved));
        toast(on ? "Saved to your list" : "Removed from saved", "heart");
      });
    });
    $$("[data-saved-count]").forEach((el) => (el.textContent = saved.length));
  }

  /* -------------------------------------------------------------- hotels list */
  function initHotelFilters() {
    const list = $("#hotelList");
    if (!list) return;
    const cards = $$("[data-hotel]", list);
    const countEl = $("#resultCount");
    const emptyEl = $("#emptyState");
    const priceEl = $("#priceRange");
    const priceLabel = $("#priceLabel");
    const sortEl = $("#sortSelect");
    const searchEl = $("#hotelSearch");
    const amenityBoxes = $$("[data-filter-amenity]");
    const starBoxes = $$("[data-filter-star]");
    const layoutBtns = $$("[data-layout]");

    function apply() {
      const maxPrice = priceEl ? Number(priceEl.value) : 25000;
      const q = searchEl ? searchEl.value.trim().toLowerCase() : "";
      const amenityFilter = amenityBoxes
        .filter((b) => b.checked)
        .map((b) => b.dataset.filterAmenity);
      const starFilter = starBoxes
        .filter((b) => b.checked)
        .map((b) => Number(b.dataset.filterStar));

      let visible = 0;
      cards.forEach((card) => {
        const price = Number(card.dataset.price);
        const stars = Number(card.dataset.stars);
        const amenities = (card.dataset.amenities || "").split(",");
        const matchesSearch =
          !q || card.dataset.name.toLowerCase().includes(q) || card.textContent.toLowerCase().includes(q);
        const matchesPrice = price <= maxPrice;
        const matchesStars = !starFilter.length || starFilter.includes(stars);
        const matchesAmenities = amenityFilter.every((a) => amenities.includes(a));
        const show = matchesSearch && matchesPrice && matchesStars && matchesAmenities;
        card.classList.toggle("d-none", !show);
        if (show) visible++;
      });

      if (priceLabel) priceLabel.textContent = "Up to " + peso(maxPrice);
      if (countEl) countEl.textContent = visible;
      if (emptyEl) emptyEl.classList.toggle("d-none", visible !== 0);

      if (sortEl) {
        const by = sortEl.value;
        const sorted = [...cards].sort((a, b) => {
          if (by === "price-asc") return Number(a.dataset.price) - Number(b.dataset.price);
          if (by === "price-desc") return Number(b.dataset.price) - Number(a.dataset.price);
          if (by === "rating") return Number(b.dataset.score) - Number(a.dataset.score);
          return a.dataset.name.localeCompare(b.dataset.name);
        });
        sorted.forEach((c) => list.appendChild(c));
      }
    }

    [priceEl, sortEl, searchEl].forEach((el) => el && el.addEventListener("input", apply));
    amenityBoxes.concat(starBoxes).forEach((b) => b.addEventListener("change", apply));

    layoutBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        layoutBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const grid = btn.dataset.layout === "grid";
        cards.forEach((c) => {
          c.classList.toggle("col-12", !grid);
          c.classList.toggle("col-md-6", grid);
        });
      })
    );

    apply();
  }

  /* ---------------------------------------------------------------- booking */
  function initBooking() {
    const wizard = $("#bookingWizard");
    if (!wizard) return;
    const panels = $$("[data-step-panel]");
    const steps = $$("[data-step]");
    let current = 1;

    function show(step) {
      current = step;
      panels.forEach((p) =>
        p.classList.toggle("d-none", Number(p.dataset.stepPanel) !== step)
      );
      steps.forEach((s) => {
        const n = Number(s.dataset.step);
        s.classList.toggle("active", n === step);
        s.classList.toggle("done", n < step);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (step === 4) {
        const ref = "DR-" + Math.floor(48000 + Math.random() * 900);
        $$("[data-booking-ref]").forEach((el) => (el.textContent = ref));
      }
    }

    $$("[data-next]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.next);
        if (target > current) {
          const form = $(`[data-validate-step="${current}"]`);
          if (form && !validate(form)) return;
        }
        show(target);
      })
    );
    $$("[data-prev]").forEach((btn) =>
      btn.addEventListener("click", () => show(Number(btn.dataset.prev)))
    );

    function validate(scope) {
      let ok = true;
      $$("[required]", scope).forEach((field) => {
        const invalid =
          !field.value || (field.type === "checkbox" && !field.checked);
        field.classList.toggle("is-invalid", invalid);
        if (invalid) ok = false;
      });
      const email = $('input[type="email"]', scope);
      if (email && email.value && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email.value)) {
        email.classList.add("is-invalid");
        ok = false;
      }
      if (!ok) toast("Please complete the highlighted fields", "exclamation-circle");
      return ok;
    }
    $$("input, select, textarea").forEach((f) =>
      f.addEventListener("input", () => f.classList.remove("is-invalid"))
    );

    $$("[data-pay-method]").forEach((btn) =>
      btn.addEventListener("click", () => {
        $$("[data-pay-method]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $$("[data-pay-form]").forEach((f) =>
          f.classList.toggle(
            "d-none",
            f.dataset.payForm !== btn.dataset.payMethod
          )
        );
      })
    );

    // price summary from the room chosen on rooms.html
    const chosen = JSON.parse(sessionStorage.getItem("dp-room") || "null");
    if (chosen) {
      $$("[data-room-name]").forEach((el) => (el.textContent = chosen.room));
      $$("[data-room-rate]").forEach((el) => (el.textContent = peso(chosen.rate)));
      $$("[data-room-total]").forEach((el) => (el.textContent = peso(chosen.total)));
      $$("[data-room-line]").forEach(
        (el) => (el.textContent = `${peso(chosen.rate)} × ${chosen.nights} nights`)
      );
      $$("[data-pay-label]").forEach(
        (el) => (el.textContent = "PAY " + peso(chosen.total))
      );
    }
    show(1);
  }

  /* ------------------------------------------------------------ room select */
  function initRoomSelect() {
    $$("[data-select-room]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const room = btn.dataset.room;
        const rate = Number(btn.dataset.rate);
        const nights = 4;
        const taxes = Math.round(rate * nights * 0.12);
        sessionStorage.setItem(
          "dp-room",
          JSON.stringify({
            room,
            rate,
            nights,
            taxes,
            total: rate * nights + taxes,
          })
        );
        toast(room + " added — continuing to checkout");
        setTimeout(() => (window.location.href = "booking.html"), 500);
      })
    );
  }

  /* ------------------------------------------------------- partner calendar */
  function initCalendar() {
    const grid = $("#calendarGrid");
    if (!grid) return;
    const title = $("#calTitle");
    let cursor = new Date(2025, 2, 1);
    const occupancy = [96, 92, 74, 68, 55, 64, 89, 97, 81, 94, 99, 76, 84, 88, 91, 67, 72, 80, 93, 95, 86, 78, 69, 74, 82, 88, 90, 72, 65, 71, 79];

    function occClass(p) {
      if (p >= 95) return "occ-hi";
      if (p >= 75) return "occ-mid";
      if (p >= 50) return "occ-low";
      return "occ-none";
    }

    function render() {
      const year = cursor.getFullYear();
      const month = cursor.getMonth();
      const first = new Date(year, month, 1);
      const days = new Date(year, month + 1, 0).getDate();
      title.textContent = first.toLocaleString("en-PH", {
        month: "long",
        year: "numeric",
      });
      const rows = ['<div class="dow">Sun</div><div class="dow">Mon</div><div class="dow">Tue</div><div class="dow">Wed</div><div class="dow">Thu</div><div class="dow">Fri</div><div class="dow">Sat</div>'];
      for (let i = 0; i < first.getDay(); i++)
        rows.push('<div class="day muted"></div>');
      for (let d = 1; d <= days; d++) {
        const p = occupancy[(d - 1) % occupancy.length];
        const today = d === 15 && month === 2 ? " today" : "";
        rows.push(
          `<div class="day${today}" data-day="${d}">
             <div class="num">${d}</div>
             <div class="occ ${occClass(p)}">${p}% · ${Math.round(42 * p / 100)}/42</div>
           </div>`
        );
      }
      grid.innerHTML = rows.join("");
      $$(".day", grid).forEach((day) =>
        day.addEventListener("click", () => {
          const n = day.dataset.day;
          if (!n) return;
          const label = $("#selectedDay");
          if (label)
            label.textContent = `${cursor.toLocaleString("en-PH", {
              month: "long",
            })} ${n}, 2025`;
          toast("Showing arrivals for " + n + " " + cursor.toLocaleString("en-PH", { month: "long" }));
        })
      );
    }
    $("#calPrev")?.addEventListener("click", () => {
      cursor.setMonth(cursor.getMonth() - 1);
      render();
    });
    $("#calNext")?.addEventListener("click", () => {
      cursor.setMonth(cursor.getMonth() + 1);
      render();
    });
    render();
  }

  /* ---------------------------------------------------------- table search */
  function initTableSearch() {
    $$("[data-table-search]").forEach((input) => {
      const table = document.querySelector(input.dataset.tableSearch);
      if (!table) return;
      input.addEventListener("input", () => {
        const q = input.value.toLowerCase();
        let visible = 0;
        $$("tbody tr", table).forEach((row) => {
          const show = row.textContent.toLowerCase().includes(q);
          row.classList.toggle("d-none", !show);
          if (show) visible++;
        });
        const note = document.querySelector("[data-row-count]");
        if (note) note.textContent = visible + " result" + (visible === 1 ? "" : "s");
      });
    });
  }

  /* ------------------------------------------------------- generic actions */
  function initActions() {
    $$("[data-action]").forEach((el) =>
      el.addEventListener("click", (e) => {
        const action = el.dataset.action;
        if (el.tagName === "A" && el.getAttribute("href") === "#") e.preventDefault();
        const map = {
          save: ["Changes saved", "check-circle"],
          confirm: ["Booking confirmed", "check-circle"],
          cancel: ["Reservation cancelled — refund issued", "x-circle"],
          reply: ["Reply sent to guest", "send"],
          copy: ["Copied to clipboard", "clipboard-check"],
          approve: ["Property approved and published", "check-circle"],
          reject: ["Application rejected", "x-circle"],
          invite: ["Invitation sent", "envelope"],
          export: ["Export queued — check your email", "download"],
          block: ["Dates blocked for maintenance", "calendar-x"],
          "mark-resolved": ["Ticket resolved", "check2-circle"],
        };
        const [msg, icon] = map[action] || ["Done", "check-circle"];
        toast(msg, icon);
        if (action === "copy") {
          const text = el.dataset.copy || "";
          navigator.clipboard && navigator.clipboard.writeText(text);
        }
      })
    );
  }

  /* --------------------------------------------------------------- boot */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initImages();
    initBackToTop();
    initChat();
    initFavourites();
    initHotelFilters();
    initBooking();
    initRoomSelect();
    initCalendar();
    initTableSearch();
    initActions();
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
