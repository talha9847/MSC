// ─────────────────────────────────────────────────────────────
//  Milan Soap Centre — business details
//  This is the ONE place to update shop information.
//  Leave a value as "" until it is confirmed: the site will show a
//  clear placeholder and will NOT create phone/WhatsApp links.
// ─────────────────────────────────────────────────────────────
export const business = {
  name: "Milan Soap Centre",
  nameLocal: "मिलन साबण केंद्र",
  owner: "Mohd. Rafik Taibani",
  since: 2000,

  // Google rating, copied from the Google Maps listing. Update it now and then
  // (or set rating to null to hide it).
  rating: 4.3,
  reviewCount: 16,

  // Home delivery
  delivery: { minOrder: 500, radiusKm: 5 },

  // Brands confirmed as stocked (shown as plain text, never logos)
  brands: ["Lux", "Lifebuoy", "Dettol", "Surf Excel", "Vim", "Harpic"],

  // Bulk supply
  bulkCustomers: ["Shops", "Hotels", "Hospitals", "Housing societies"],
  bulkProducts: ["Phenyl", "Liquid soap", "Loose detergent", "Handwash"],

  // Shown to visitors, e.g. "+91 98765 43210"
  phoneDisplay: "+91 90295 53747",
  // Dialable number for the tel: link, e.g. "+919876543210"
  phoneDial: "+919029553747",
  // International format, digits only (no +, spaces or dashes), e.g. "919876543210"
  whatsappNumber: "919029553747",

  // Address, split so Google can read it. `landmark` is shown prominently.
  address: {
    street: "Shop No. 7, Devan Apartment, Station Rd, Chandan Naka",
    area: "Nalasopara East",
    city: "Nala Sopara",
    region: "Maharashtra",
    postalCode: "401209",
    country: "IN",
  },
  landmark: "Near Canara Bank",

  // Opening hours in 24-hour "HH:MM". null = closed that day.
  // The site uses these for the weekly table, the "Open now" badge and Google data.
  hours: {
    monday: ["10:00", "22:00"],
    tuesday: ["10:00", "22:00"],
    wednesday: ["10:00", "22:00"],
    thursday: ["10:00", "22:00"],
    friday: null,
    saturday: ["10:00", "22:00"],
    sunday: ["10:00", "22:00"],
  },
  // Time zone used for the "Open now" badge
  timeZone: "Asia/Kolkata",
  // Staff take lunch in turns, so the shop stays open all day
  openThroughLunch: true,

  // Owner-supplied Google Maps link (used for "Get Directions")
  mapsUrl: "https://maps.app.goo.gl/4srhGvu4rzJFdMr48",

  // Coordinates read from the place that the Maps link above resolves to
  // ("Milan Soap Centre"). Used to centre the embedded map and for Google data.
  mapLat: 19.4145118,
  mapLng: 72.8250907,

  whatsappMessage:
    "Hello Milan Soap Centre, I would like to enquire about your products.",
  whatsappBulkMessage:
    "Hello Milan Soap Centre, I would like to enquire about buying in bulk.",
  whatsappDeliveryMessage:
    "Hello Milan Soap Centre, I would like to place a home delivery order. My area is: ",
};
