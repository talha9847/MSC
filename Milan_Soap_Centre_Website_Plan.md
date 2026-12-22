# Milan Soap Centre — Complete Website Build Specification

> **Purpose:** This file is the single source of truth for building the complete, production-ready, single-page website for Milan Soap Centre.
>
> **Instruction for Claude Code:** Read this entire file, inspect the existing project, and then IMPLEMENT the complete website. Do not stop after planning or provide only a mockup. Make the working website in the current project.

---

## 1. Project overview

**Business name:** Milan Soap Centre  
**Business type:** Local retail shop  
**Business model:** Multi-brand retail store serving both everyday retail customers and bulk customers.  
**Products:** Soaps, detergents, cleaning liquids, personal-care products and household essentials.  
**Website type:** Single-page business presence / digital visiting card.  
**Primary conversion goal:** Help visitors contact the shop or find its physical location.  
**Secondary goals:** Communicate what the shop sells, build trust, and make the business look established and professional.

This is **not** a full ecommerce website. Do not build customer accounts, checkout, payment gateway, inventory management, cart, order database, or admin dashboard. Customers should contact the shop directly.

### Core message

**Suggested headline:**  
“Your Everyday Essentials, All in One Place.”

**Suggested supporting text:**  
“From everyday soaps to household cleaning essentials, discover a wide range of products for your daily needs at Milan Soap Centre.”

Use natural, clear English. Keep the writing friendly, concise and appropriate for a local Indian retail business. Do not make unverified claims such as “lowest prices”, “best in the city”, “100% genuine”, “free delivery” or “open 24/7”.

---

## 2. Most important requirement: Contact & Visit Us

The Contact & Visit Us section is the **highest-priority section of the entire website**. Design and implement it with extra care. It must be prominent, complete, attractive, easy to use on mobile, and accessible from the header and hero section.

### Contact section content

Create a visually strong contact section with:

1. **Shop address**
   - Show the complete shop address once it is confirmed.
   - Until then, use a clearly marked editable placeholder: `[ADD FULL SHOP ADDRESS]`.
   - Do not invent a street, area, postal code, city, or landmark.

2. **Call the shop**
   - Display: `[ADD SHOP PHONE NUMBER]`.
   - Add a large, clear “Call Now” action using `tel:`.
   - Do not invent a phone number.

3. **WhatsApp**
   - Display a prominent “Chat on WhatsApp” action.
   - Use a configurable number in international format, without `+`, spaces or punctuation, in the project configuration.
   - Until the number is supplied, keep a placeholder and do not link to a fake number.
   - Suggested prefilled message: `Hello Milan Soap Centre, I would like to enquire about your products.`

4. **Google Maps**
   - The shop's Google Maps short link supplied by the owner is:
     `https://maps.app.goo.gl/4srhGvu4rzJFdMr48`
   - Use this exact URL for a prominent “Get Directions” button / link.
   - Also provide a map area. If a reliable embeddable map URL or exact address is not available, do not fabricate an iframe URL or coordinates. In that case, show an attractive map placeholder/card with a “Open in Google Maps” button linked to the supplied URL.
   - If the map link can be resolved during development, use the verified location for the embed. Do not guess.

5. **Opening hours**
   - Show editable placeholders until the owner confirms timings:
     `[ADD OPENING DAYS AND HOURS]`.
   - Do not invent opening hours or claim the shop is currently open.

### Contact section visual layout

Desktop:
- Use a balanced two-column layout.
- Left column: heading, short welcoming sentence, address, phone, WhatsApp and opening hours.
- Right column: map panel or location card with a clear “Get Directions” action.
- Use clear icons and visual grouping.
- Keep the phone and WhatsApp actions large enough to notice.

Mobile:
- Stack content in a natural order.
- Put “Call Now”, “WhatsApp” and “Get Directions” actions near the top of the section.
- Make buttons full-width or comfortably tappable.
- Avoid tiny text, cramped cards or horizontal scrolling.

### Contact behaviour

- `tel:` action opens the visitor's phone dialler.
- WhatsApp action opens `https://wa.me/PHONE_NUMBER?text=...` only when a real configured number is supplied.
- Directions action opens the exact Google Maps short link above in a new tab/window.
- Add appropriate accessible labels and visible focus states.
- If phone/WhatsApp details are not configured, do not expose broken links. Show a clearly editable “Contact details coming soon” placeholder in development, and make the missing configuration obvious in the README.

---

## 3. Brand identity and visual direction

Create a modern, premium, fresh, welcoming visual identity. The website should feel like a well-organised home-care and personal-care retail brand, not a generic template.

### Colour palette

Use CSS variables and keep colours consistent:

| Token | Colour | Usage |
|---|---|---|
| `--color-primary` | `#164E3B` | Main brand green, header/footer, primary sections |
| `--color-primary-light` | `#287A55` | Buttons, links, highlights |
| `--color-green-soft` | `#EAF5EC` | Soft backgrounds |
| `--color-cream` | `#F4F1E8` | Warm section background |
| `--color-white` | `#FFFFFF` | Cards and clean backgrounds |
| `--color-text` | `#252B28` | Main text |
| `--color-muted` | `#66736B` | Supporting text |
| `--color-border` | `#DDE7E0` | Borders and dividers |
| `--color-accent` | `#E8A83E` | Small warm highlights only |

Do not overuse the accent colour. Maintain strong contrast and readable text.

### Typography

- Preferred heading font: **Manrope** or **Poppins**.
- Body font: **Inter**.
- Use a sensible system-font fallback.
- Use a clear type scale and comfortable line-height.
- Avoid excessive all-caps text and overly decorative fonts.

### Design characteristics

- Generous whitespace and consistent spacing.
- Rounded corners used consistently, not excessively.
- Subtle shadows and fine borders.
- Strong, clear headings.
- High-quality product photography.
- Small, purposeful motion only.
- A polished mobile experience.
- Avoid clutter, too many gradients, excessive animation, giant empty sections, or a dashboard-like appearance.

---

## 4. Single-page information architecture

Build one continuous page with smooth anchor navigation. No separate pages are required.

### A. Header / navigation

- Brand wordmark: **MILAN SOAP CENTRE**.
- Create a simple text-based logo/wordmark if no official logo file exists. Do not invent a complex emblem.
- Navigation links: Home, About, Products, Contact.
- A highlighted “Contact Us” or “WhatsApp” action.
- Sticky header on scroll, with a subtle background/shadow after scrolling.
- Mobile navigation must become a working accessible menu.
- All navigation links should scroll to the correct section.
- Respect reduced-motion preferences.

### B. Hero section

Purpose: Immediately explain what the business offers and invite visitors to contact or visit.

Suggested content:
- Small eyebrow: `WELCOME TO MILAN SOAP CENTRE`
- Heading: `Your Everyday Essentials, All in One Place.`
- Supporting text: `From everyday soaps to household cleaning essentials, discover a wide range of products for your daily needs.`
- Primary CTA: `Explore Products` → scroll to products.
- Secondary CTA: `Contact Us` → scroll to contact.
- Optional small trust line: `Everyday essentials • Personal care • Home care` (only descriptive, not a quality claim).

Visual:
- Use an attractive, wide product photograph showing a tasteful arrangement of soaps, detergent, dishwashing and home-care products.
- Keep text readable and visually dominant.
- On mobile, ensure the headline and buttons appear before or clearly alongside the image.
- Do not use images of unrelated luxury cosmetics or an unrealistic supermarket.

### C. Product categories

Heading: `What You'll Find at Milan Soap Centre`  
Supporting line: `Everyday products for personal care and a cleaner home.`

Create six category cards:
1. Bathing Soaps
2. Laundry & Detergents
3. Dishwashing Products
4. Personal Care
5. Household Cleaning
6. Daily Essentials

Each card should have:
- Relevant image or image treatment.
- Category name.
- One short descriptive sentence.
- Consistent dimensions and hover/focus treatment.

These are broad categories, not a claim that every specific product/brand is always in stock. Add a small note: `Product availability may vary. Contact the shop to check availability.`

Do not add fake product names, prices, discounts, ratings, stock levels or brand logos.

### D. About the shop

Heading: `A Convenient Place for Everyday Essentials`

Suggested copy:
`Milan Soap Centre is a local retail shop offering a range of everyday soaps, personal-care products, detergents and household cleaning essentials. Whether you're shopping for your home or looking for products in larger quantities, get in touch with us for availability and enquiries.`

Keep this honest and concise. Do not invent the shop's founding year, history, owner name, awards, customer count, delivery service or business promises.

Optional supporting visual: a genuine shop photo if the owner provides one. Until then, use a tasteful relevant product image.

### E. Contact & Visit Us — priority section

Implement the detailed requirements in Section 2. Make this section visually prominent and easy to reach.

Suggested heading: `Visit Us or Get in Touch`  
Suggested supporting text: `Have a product enquiry or planning a visit? Contact Milan Soap Centre — we're happy to help.`

Suggested contact cards:
- Visit Our Store
- Call Us
- WhatsApp Us
- Opening Hours

Location panel:
- Show the map if verified.
- Otherwise show a clean map/location placeholder and the working Google Maps directions link.
- Make “Get Directions” a strong CTA.

### F. Footer

Include:
- MILAN SOAP CENTRE wordmark.
- Short description.
- Quick links to page sections.
- Phone/WhatsApp only when configured.
- Google Maps directions link.
- Copyright line using the current year dynamically.
- Keep footer simple and compact.

---

## 5. Floating contact actions

Add a floating WhatsApp button fixed near the bottom-right on desktop and mobile, but only activate it if a real WhatsApp number has been configured.

Requirements:
- Use a recognisable WhatsApp icon.
- Provide an accessible label such as `Chat with Milan Soap Centre on WhatsApp`.
- Ensure it does not cover important mobile content, cookie notices, or the footer.
- Add a subtle hover/focus state.
- Do not show a fake or non-functional action when the number is missing.

Optionally add a small mobile bottom action bar with Call and WhatsApp buttons only when the respective details are configured. Do not let it consume too much screen space.

---

## 6. Technical stack

Use a lightweight, maintainable frontend:

- **Vite** — development server and production build.
- **HTML5** — semantic page structure.
- **CSS3** — responsive layout, design tokens, animations and components.
- **Vanilla JavaScript (ES modules)** — navigation, mobile menu, scroll effects and contact link configuration.
- **Lucide icons** — use a consistent icon set, preferably `lucide`/`lucide-static` or an appropriate Lucide package compatible with the selected setup.
- **Google Fonts** — Manrope/Poppins and Inter if network access is available; include fallback fonts.
- **No backend and no database.**

Do not introduce React, Next.js, Laravel, MySQL, authentication, CMS or other unnecessary infrastructure for this simple static website.

### Suggested project structure

Use this structure or a similarly clean structure if the project already has conventions:

```text
milan-soap-centre/
├── index.html
├── package.json
├── README.md
├── public/
│   ├── images/
│   │   ├── hero-products.webp
│   │   ├── category-soaps.webp
│   │   ├── category-laundry.webp
│   │   ├── category-dishwashing.webp
│   │   ├── category-personal-care.webp
│   │   ├── category-cleaning.webp
│   │   └── category-essentials.webp
│   └── favicon.svg
└── src/
    ├── main.js
    ├── styles/
    │   ├── main.css
    │   ├── components.css
    │   └── responsive.css
    └── config/
        └── business.js
```

Keep the project appropriately simple. Do not create unnecessary files or abstractions.

### Business configuration

Create one clear configuration file, for example `src/config/business.js`, containing:

```js
export const business = {
  name: "Milan Soap Centre",
  phoneDisplay: "",
  phoneDial: "",
  whatsappNumber: "",
  address: "",
  openingHours: "",
  mapsUrl: "https://maps.app.goo.gl/4srhGvu4rzJFdMr48",
  whatsappMessage:
    "Hello Milan Soap Centre, I would like to enquire about your products.",
};
```

Use empty strings for details that the owner has not provided. All contact components must read from this configuration rather than duplicating phone numbers or addresses throughout the code.

For WhatsApp, `whatsappNumber` must be a real number in international format without `+`, spaces or punctuation. Do not guess it.

For phone, `phoneDial` should contain a valid dialable number. Do not guess it.

For address and hours, show a clear placeholder or hide the value until supplied. Do not publish invented information.

---

## 7. Images and assets

Visual quality is important. Use relevant, high-quality product photography.

Preferred image subjects:
- Colourful bathing soap bars and packaged soap products.
- Detergent powder and liquid detergent.
- Dishwashing liquid and dishwash bars.
- Shampoo, handwash and personal-care products.
- Floor-cleaning and household cleaning products.
- A cohesive hero arrangement of everyday home-care products.

Asset rules:
- Prefer locally stored, optimised WebP images in `public/images/`.
- Use genuine assets from suitable free-to-use sources or generated original visuals if available.
- Do not hotlink random images from unreliable websites.
- Do not use a competitor's logo, shop photograph or branding.
- Do not fabricate product packaging with fake readable brand names.
- If a suitable image cannot be sourced, create a polished CSS-based visual fallback rather than leaving broken images.
- Add meaningful `alt` text to informative images; use empty alt text for purely decorative images.
- Optimise file sizes and use appropriate image dimensions.
- Ensure all images load correctly in the final build.

If external image downloads are unavailable, do not block implementation. Use attractive gradients, shapes and CSS composition as temporary fallbacks and document exactly which image files the owner can replace later.

---

## 8. Responsive design

The website must work properly at:
- Small phones: 320px and above.
- Common phones: 360px–430px.
- Tablets: 768px.
- Laptops: 1024px–1440px.
- Large desktop screens: 1600px and above.

Requirements:
- No horizontal overflow.
- Readable font sizes and line lengths.
- Comfortable tap targets (ideally at least 44px).
- Responsive navigation.
- Product category grid adapts from one/two columns on mobile to three columns on desktop.
- Contact section stacks cleanly on mobile.
- Hero image and text do not overlap.
- Floating actions do not hide content.

---

## 9. Motion and interaction

Use tasteful, lightweight effects:
- Smooth anchor scrolling.
- Small hover transitions on cards and buttons.
- Subtle reveal-on-scroll effects only if implemented accessibly.
- Sticky header state on scroll.
- Mobile menu open/close interaction.
- Clear button focus states.

Respect `prefers-reduced-motion: reduce`. The website must remain fully usable without animation. Avoid heavy animation libraries.

---

## 10. SEO and sharing

Set up:
- Page title: `Milan Soap Centre | Soaps, Detergents & Household Essentials`
- Meta description: `Explore everyday soaps, detergents, personal-care products and household cleaning essentials at Milan Soap Centre. Contact us or find our shop on Google Maps.`
- Theme colour matching the brand green.
- Favicon using a simple brand initial or wordmark.
- Open Graph title, description and a suitable share image if available.
- Semantic heading hierarchy (one main H1).
- Descriptive link text.
- LocalBusiness structured data only for facts actually confirmed by the owner. Do not invent address, phone, hours, geo-coordinates or price range. It is acceptable to omit unavailable schema fields.

Do not promise that SEO guarantees a Google ranking.

---

## 11. Accessibility and quality

- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
- Maintain accessible colour contrast.
- All interactive elements must work by keyboard.
- Provide visible focus indicators.
- Use accessible names for icon-only buttons.
- Add labels or accessible names where needed.
- Ensure the mobile menu communicates expanded/collapsed state.
- Avoid text embedded in images.
- Check image alt text.
- Avoid relying on colour alone to communicate information.
- Test with browser zoom and a narrow viewport.

---

## 12. Performance and security

- Keep the site lightweight.
- Avoid unnecessary dependencies.
- Optimise images and lazy-load below-the-fold images.
- Do not add tracking, analytics or third-party scripts unless explicitly requested.
- Do not collect personal information through forms.
- Use safe external-link attributes where appropriate.
- Ensure there are no console errors.
- Ensure no broken assets or dead buttons.
- Build must complete successfully.

---

## 13. Implementation workflow for Claude Code

Follow this workflow, but do not stop after any planning stage:

1. Inspect the current working directory and existing project files.
2. If an existing project is present, preserve useful work and integrate the website into it. Do not delete unrelated files.
3. If the directory is empty, initialise a Vite vanilla JavaScript project.
4. Implement the complete single-page website described above.
5. Create the brand styles and responsive layouts.
6. Implement the navigation, contact links, WhatsApp configuration, phone action and Google Maps directions action.
7. Use placeholders only for details the owner has not supplied.
8. Add relevant images or attractive fallbacks.
9. Add SEO metadata, favicon and README instructions.
10. Install dependencies if needed.
11. Run the production build.
12. Fix all build errors, broken imports, console errors and responsive issues that can be identified.
13. Test the page at mobile and desktop widths if browser tooling is available.
14. Summarise the completed implementation and list only the real business details the owner still needs to provide.

### Important coding-agent rules

- **Implement, do not just plan.**
- Do not ask the owner questions before creating the website. Use clearly marked placeholders for missing business details.
- Do not invent business information.
- Do not create fake product prices, offers, testimonials, ratings, customer counts or opening hours.
- Do not add ecommerce functionality.
- Do not add a backend or database.
- Do not overwrite or remove existing user work unnecessarily.
- Do not run destructive Git commands.
- Do not commit or push to Git unless explicitly asked.
- Keep code readable and easy for another developer to maintain.

---

## 14. Final acceptance checklist

The work is complete only when:

- [ ] The website clearly displays **Milan Soap Centre**.
- [ ] It is a polished, attractive, single-page website.
- [ ] The green/cream brand palette is applied consistently.
- [ ] Hero section has a strong headline, supporting text and working CTAs.
- [ ] Six product categories are displayed attractively.
- [ ] About section is present and uses honest copy.
- [ ] Contact & Visit Us is the most prominent and carefully designed section.
- [ ] Google Maps directions button uses the supplied Maps URL.
- [ ] Phone action works when a real number is configured.
- [ ] WhatsApp action works when a real number is configured.
- [ ] Missing contact information never creates broken or fake links.
- [ ] Opening hours and address are placeholders until confirmed.
- [ ] Header navigation and mobile menu work.
- [ ] Floating WhatsApp action appears only when configured.
- [ ] Footer is complete.
- [ ] SEO metadata and favicon are present.
- [ ] Layout works on mobile, tablet and desktop.
- [ ] No horizontal scrolling at mobile widths.
- [ ] No broken images, dead buttons or console errors.
- [ ] Production build completes successfully.
- [ ] README explains how to run the project and where to update shop details.

---

## 15. Owner details still required

The owner has confirmed the business name and broad product range, but has not yet supplied the following details. Do not block development; use placeholders and make these easy to update in `src/config/business.js`.

| Detail | Current value |
|---|---|
| Shop name | Milan Soap Centre |
| Google Maps link | https://maps.app.goo.gl/4srhGvu4rzJFdMr48 |
| Business type | Multi-brand retail shop |
| Customers | Retail and bulk |
| Products | Soaps, detergents, cleaning liquids, personal care and household essentials |
| Phone number | To be supplied |
| WhatsApp number | To be supplied |
| Full address | To be verified |
| Opening hours | To be supplied |
| Shop photos / official logo | To be supplied |

---

## Final instruction

Build the complete website now. The result should feel like a thoughtfully designed, trustworthy local retail brand. Prioritise visual polish, mobile usability and especially the **Contact & Visit Us** experience. Use the exact Google Maps link provided, never invent missing shop details, and leave the project in a working state with a successful production build.
