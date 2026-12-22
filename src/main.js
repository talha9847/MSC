import "./styles/tailwind.css";
import "./styles/main.css";
import "./styles/components.css";
import "./styles/responsive.css";
import {
  createIcons,
  Bath,
  Boxes,
  CalendarClock,
  Clock,
  Award,
  CookingPot,
  HandHeart,
  Truck,
  Info,
  Landmark,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShoppingBasket,
  SprayCan,
  Store,
  WashingMachine,
} from "lucide";
import { business } from "./config/business.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const setText = (field, text) => $$(`[data-field="${field}"]`).forEach((el) => (el.textContent = text));

/* ── Contact values ─────────────────────────────────────── */
const phoneDial = business.phoneDial.replace(/[^\d+]/g, "");
const waNumber = business.whatsappNumber.replace(/\D/g, "");
const hasPhone = phoneDial.length >= 6;
const hasWhatsApp = waNumber.length >= 8;
const waLink = (msg) => `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
const phoneText = business.phoneDisplay || phoneDial;

/* ── Hours helpers ──────────────────────────────────────── */
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_SHORT = { monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat", sunday: "Sun" };
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const hours = business.hours || {};
const toMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const fmtTime = (hhmm) => {
  let [h, m] = hhmm.split(":").map(Number);
  const ap = h >= 12 && h < 24 ? "PM" : "AM";
  h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
};
const fmtRange = (r) => `${fmtTime(r[0])} – ${fmtTime(r[1])}`;
const sameRange = (a, b) => (a && b ? a[0] === b[0] && a[1] === b[1] : a === b);

// Group consecutive days with identical hours, wrapping the week so a run like Sat–Thu stays together.
function hoursGroups() {
  const closedIdx = DAYS.findIndex((d) => !hours[d]);
  const start = closedIdx >= 0 ? (closedIdx + 1) % 7 : 0;
  const order = DAYS.map((_, i) => DAYS[(start + i) % 7]);
  const groups = [];
  for (const d of order) {
    const last = groups[groups.length - 1];
    if (last && sameRange(last.range, hours[d])) last.days.push(d);
    else groups.push({ days: [d], range: hours[d] });
  }
  return groups;
}
const dayLabel = (days) => (days.length === 1 ? DAY_SHORT[days[0]] : `${DAY_SHORT[days[0]]} – ${DAY_SHORT[days[days.length - 1]]}`);

// Current weekday and minutes in the shop's time zone
function shopNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: business.timeZone || "Asia/Kolkata", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return { day: get("weekday").toLowerCase(), min: Number(get("hour")) * 60 + Number(get("minute")) };
}

function openStatus() {
  const { day, min } = shopNow();
  const today = hours[day];
  if (today && min >= toMin(today[0]) && min < toMin(today[1])) {
    return { open: true, text: `Open now · until ${fmtTime(today[1])}`, badge: "Open now" };
  }
  if (today && min < toMin(today[0])) return { open: false, text: `Closed · opens today at ${fmtTime(today[0])}`, badge: "Closed now" };
  const idx = DAYS.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const d = DAYS[(idx + i) % 7];
    if (hours[d]) {
      const when = i === 1 ? "tomorrow" : cap(d);
      return { open: false, text: `Closed · opens ${when} at ${fmtTime(hours[d][0])}`, badge: "Closed now" };
    }
  }
  return { open: false, text: "Opening hours", badge: "" };
}

/* ── Fill contact details ───────────────────────────────── */
function setupContact() {
  const a = business.address || {};
  const shortLoc = [business.landmark, a.area].filter(Boolean).join(", ");

  // Directions
  $$("[data-directions]").forEach((el) => (el.href = business.mapsUrl));

  // Phone
  if (hasPhone) {
    $$("[data-call-link]").forEach((el) => {
      el.href = `tel:${phoneDial}`;
      el.hidden = false;
      if (!el.getAttribute("aria-label") && !el.closest(".hero-call")) el.setAttribute("aria-label", `Call Milan Soap Centre on ${phoneText}`);
    });
    $$("[data-call-wrap]").forEach((el) => (el.hidden = false));
    setText("phone-text", phoneText);
  }

  // WhatsApp
  if (hasWhatsApp) {
    const url = waLink(business.whatsappMessage);
    $$("[data-wa], [data-wa-float]").forEach((el) => {
      el.href = url;
      el.hidden = false;
    });
    $$("[data-wa-bulk]").forEach((el) => {
      el.href = waLink(business.whatsappBulkMessage || business.whatsappMessage);
      el.hidden = false;
    });
    $$("[data-wa-delivery]").forEach((el) => {
      el.href = waLink(business.whatsappDeliveryMessage || business.whatsappMessage);
      el.hidden = false;
    });
    const cta = $("[data-header-cta]");
    cta.href = url;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.textContent = "WhatsApp us";
  } else {
    // No WhatsApp: point the bulk / delivery buttons at the contact section instead
    $$("[data-wa-bulk], [data-wa-delivery]").forEach((el) => {
      el.href = "#visit";
      el.removeAttribute("target");
      el.textContent = el.matches("[data-wa-bulk]") ? "Contact us about bulk" : "Contact us to order";
      el.hidden = false;
    });
  }

  // Shop story, delivery, brands, bulk
  if (business.since) {
    setText("since", String(business.since));
    setText("years", `${new Date().getFullYear() - business.since}+`);
  }
  setText("name-local", business.nameLocal || "");
  const d = business.delivery || {};
  if (d.minOrder) setText("min-order", `₹${d.minOrder.toLocaleString("en-IN")}`);
  if (d.radiusKm) setText("radius", `${d.radiusKm} km`);
  if (business.owner) {
    setText("owner", business.owner);
    const initials = business.owner.split(/\s+/).filter((w) => !/^(mohd|md|mohammed|mr|shri)\.?$/i.test(w)).map((w) => w[0]).join("").slice(0, 2);
    $$("[data-owner-initials]").forEach((el) => (el.textContent = initials));
  } else {
    $$(".owner").forEach((el) => (el.hidden = true));
  }
  const fillList = (sel, items) =>
    $$(sel).forEach((ul) => {
      ul.textContent = "";
      (items || []).forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        ul.append(li);
      });
    });
  fillList("[data-brands]", business.brands);
  if (!business.brands?.length) $$(".brands").forEach((el) => (el.hidden = true));
  fillList("[data-bulk-customers]", business.bulkCustomers);
  const bp = business.bulkProducts || [];
  setText("bulk-products", bp.map((p, i) => (i ? p.toLowerCase() : p)).join(", "));
  if (business.openThroughLunch) $$("[data-lunch-note]").forEach((el) => (el.hidden = false));

  // Google rating
  if (business.rating) {
    setText("rating", business.rating.toFixed(1));
    setText("review-count", String(business.reviewCount || ""));
    $$("[data-rating]").forEach((el) => {
      el.href = business.mapsUrl;
      el.setAttribute("aria-label", `Rated ${business.rating.toFixed(1)} out of 5 on Google from ${business.reviewCount} reviews. Opens Google Maps.`);
      el.hidden = false;
    });
    $$("[data-rating-stars]").forEach((el) => {
      el.style.setProperty("--rating", String(business.rating));
    });
  }

  // Address
  const line1 = a.street || "[ADD FULL SHOP ADDRESS]";
  const line2 = [a.area, [a.city, a.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  setText("landmark", business.landmark || a.area || "");
  setText("short-address", shortLoc);
  setText("landmark-short", shortLoc);
  $$('[data-field="address-lines"]').forEach((el) => {
    el.textContent = "";
    el.append(line1, document.createElement("br"), line2);
  });
  $$('[data-field="address-full"]').forEach((el) => {
    el.textContent = "";
    el.append(line1, document.createElement("br"), line2, document.createElement("br"), a.region || "");
  });
  setText("footer-address", [line1, line2].join(", "));

  // Hours
  const groups = hoursGroups();
  const openGroups = groups.filter((g) => g.range);
  const closedDays = DAYS.filter((d) => !hours[d]);
  setText("hours-summary", openGroups.map((g) => `${dayLabel(g.days)}, ${fmtRange(g.range)}`).join(" · "));
  setText("hours-closed", [closedDays.length ? `Closed on ${closedDays.map(cap).join(", ")}` : "Open every day", business.openThroughLunch ? "open through lunch" : ""].filter(Boolean).join(" · "));
  setText("hours-summary-full", `${openGroups.map((g) => `${dayLabel(g.days)} ${fmtRange(g.range)}`).join(" · ")}${closedDays.length ? ` · ${closedDays.map((d) => DAY_SHORT[d]).join(", ")} closed` : ""}`);
  const openCount = DAYS.length - closedDays.length;
  setText("days-open", openCount === 7 ? "Open every day" : `Open ${openCount} days a week`);
  setText("hours-range", openGroups.length === 1 ? fmtRange(openGroups[0].range) : "See opening hours");

  const tbody = $("[data-hours-table]");
  if (tbody) {
    tbody.textContent = "";
    DAYS.forEach((d) => {
      const tr = document.createElement("tr");
      tr.dataset.day = d;
      if (!hours[d]) tr.className = "is-closed-day";
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = cap(d);
      const td = document.createElement("td");
      td.textContent = hours[d] ? fmtRange(hours[d]) : "Closed";
      tr.append(th, td);
      tbody.append(tr);
    });
  }

  // Map
  const iframe = $("#map-iframe");
  if (Number.isFinite(business.mapLat) && Number.isFinite(business.mapLng)) {
    iframe.src = `https://maps.google.com/maps?q=${business.mapLat},${business.mapLng}&z=17&output=embed`;
  } else {
    iframe.closest(".map-frame").hidden = true;
  }

  // Structured data — only confirmed facts
  const ld = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: business.name,
    url: location.origin + "/",
    hasMap: business.mapsUrl,
    description: "Retail shop for soaps, detergents, personal-care products and household cleaning essentials. Retail and bulk.",
  };
  if (a.street) {
    ld.address = { "@type": "PostalAddress", streetAddress: a.street, addressLocality: [a.area, a.city].filter(Boolean).join(", "), addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country };
  }
  if (Number.isFinite(business.mapLat)) ld.geo = { "@type": "GeoCoordinates", latitude: business.mapLat, longitude: business.mapLng };
  if (business.nameLocal) ld.alternateName = business.nameLocal;
  if (business.since) ld.foundingDate = String(business.since);
  if (business.owner) ld.founder = { "@type": "Person", name: business.owner };
  if (d.radiusKm && Number.isFinite(business.mapLat)) {
    ld.areaServed = { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: business.mapLat, longitude: business.mapLng }, geoRadius: d.radiusKm * 1000 };
  }
  if (business.brands?.length) ld.brand = business.brands.map((name) => ({ "@type": "Brand", name }));
  if (hasPhone) ld.telephone = phoneDial;
  const spec = groups.filter((g) => g.range).map((g) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: g.days.map(cap), opens: g.range[0], closes: g.range[1] }));
  if (spec.length) ld.openingHoursSpecification = spec;
  $("#ld-json").textContent = JSON.stringify(ld);
}

/* ── Live "Open now" status ─────────────────────────────── */
function updateStatus() {
  const s = openStatus();
  const { day } = shopNow();
  $$("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", s.open);
    el.classList.toggle("is-closed", !s.open);
  });
  $$("[data-status-text]").forEach((el) => (el.textContent = s.text));
  $$("[data-status-badge]").forEach((el) => {
    el.textContent = s.badge;
    el.classList.toggle("is-open", s.open);
    el.classList.toggle("is-closed", !s.open && !!s.badge);
  });
  $$("[data-hours-table] tr").forEach((tr) => tr.classList.toggle("is-today", tr.dataset.day === day));
}

/* ── Header: sticky state, mobile menu, current section ── */
function setupHeader() {
  const header = $("#site-header");
  const toggle = $("#menu-toggle");
  const nav = $("#nav");
  const mq = window.matchMedia("(max-width: 900px)");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    // Start the menu panel right under the header, wherever it currently sits
    if (open) nav.style.setProperty("--nav-top", `${Math.round(header.getBoundingClientRect().bottom)}px`);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a")?.focus();
  };
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  nav.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") {
      setOpen(false);
      toggle.focus();
    }
    // Keep keyboard focus inside the open menu (toggle + menu links)
    if (e.key === "Tab" && mq.matches) {
      const items = [toggle, ...$$("a", nav)];
      const i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    }
  });
  mq.addEventListener("change", () => setOpen(false));

  const links = $$(".nav-list a");
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.removeAttribute("aria-current"));
        byId.get(en.target.id)?.setAttribute("aria-current", "location");
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["home", ...byId.keys()].forEach((id) => {
    const s = document.getElementById(id);
    s && io.observe(s);
  });
}

/* ── Reveal on scroll (progressive enhancement) ────────── */
function setupReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const items = $$(".cat, .about-points li, .info-block, .map-panel, .facts li");
  items.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const sibs = [...e.target.parentElement.children];
        e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 5) * 60}ms`;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

setupContact();
updateStatus();
setInterval(updateStatus, 60_000);
setupHeader();
createIcons({ icons: { Award, Truck, Bath, Boxes, CalendarClock, Clock, CookingPot, HandHeart, Info, Landmark, Layers, MapPin, MessageCircle, Navigation, Phone, ShoppingBasket, SprayCan, Store, WashingMachine } });
setupReveal();
$("#year").textContent = new Date().getFullYear();
