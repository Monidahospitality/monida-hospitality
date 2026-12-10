# Monida Hospitality Solutions — Website & Digital Card

Conversion-focused website and digital business card for **Monida Hospitality Solutions** (Pankaj Sangwan) — hotel management, franchise & PIP consulting, renovations, and revenue/OTA management for limited-service and select-service hotels.

- **Website:** `/` — single page: hero with "Our focus / Priorities" board, Revenue · Cost · Compliance live charts, services, how we work, about, first call, FAQ, inquiry form, final call-to-action.
- **Digital card:** `/card/` — Call, Text, Email, Save to Contacts (vCard 3.0), and two QR codes.

Live site: https://monidahospitality.com · Digital card: https://monidahospitality.com/card/

---

## Update business details (no coding needed)

Everything about the business lives in **one file**: [`assets/js/config.js`](assets/js/config.js).

| Field | What it controls | Current |
|---|---|---|
| `title` | Title on the card, About section and vCard | "Founder" (general — refine post-launch) |
| `linkedin` | LinkedIn link on card, footer and vCard | `null` (hidden until set) |
| `serviceArea` | Footer service area | `null` (hidden until set) |
| `formspreeId` | Turns the inquiry form on | `null` (form hidden on the live site) |
| `phoneDisplay` / `phoneE164` | Phone shown / phone dialed | (415) 900-6186 |
| `email` | Email links and vCard | monida.solutions@gmail.com |
| `siteUrl` / `cardUrl` / `staging` | Web addresses + "STAGING — NOT FOR PRINT" badge on QR codes | monidahospitality.com, `staging: false` |

Set a value in quotes (e.g. `title: "Founder & Managing Partner",`) and commit. Leave `null` to hide it.

**Phone number note:** the number also appears directly in `index.html`, `card/index.html` and `404.html` (`tel:` / `sms:` links and visible text). If it changes, search-and-replace `4159006186` and `(415) 900-6186` in those files too.

Launch copy for the title, bio and the engagements FAQ is deliberately general — see the post-launch to-do list below.

---

## Domain setup (monidahospitality.com)

- `CNAME` file contains `monidahospitality.com`.
- DNS at Hostinger: four A records for `@` → 185.199.108.153 / .109.153 / .110.153 / .111.153, and CNAME `www` → `monidahospitality.github.io`.
- GitHub: domain verified under account **Settings → Pages**; repo **Settings → Pages** deploys from `main` / root with **Enforce HTTPS** on.

## Post-launch to-do

Content (launch copy is general — replace with confirmed details):
- [ ] Pankaj's exact title (currently "Founder") — `config.js`, `index.html` About, `card/index.html`
- [ ] Personal bio (2–3 sentences) — `index.html` About
- [ ] Headshot (About section currently shows the logo)
- [ ] LinkedIn URL — `config.js` → `linkedin`
- [ ] Service area — `config.js` → `serviceArea`
- [ ] Brands / franchise / PMS experience line — About section
- [ ] FAQ: confirm how engagements are structured (currently general)
- [ ] FAQ: "Is the first consultation free?" (removed for launch — add back once decided)

Features & presence:
- [ ] Inquiry form — Pankaj creates Formspree account, set `formspreeId` (form is hidden until then)
- [ ] Google Business Profile
- [ ] Google Search Console — verify domain, submit `sitemap.xml`
- [ ] Domain email (e.g. pankaj@monidahospitality.com) at Hostinger
- [ ] Background theme (trial built, parked) — needs a clean background image without logo/text
- [ ] Print QR codes only after scanning both on iPhone + Android
- [ ] Delete the `write-test` branch
- [ ] Digital card: add a small "← monidahospitality.com" back link at the top (for visitors who arrive by scanning a printed card)
- [ ] Optional: "Open digital card" text link under the footer QR code (dropped for launch — footer shows the QR only)

## Turning on the inquiry form

1. Pankaj creates a free account at formspree.io (his account, so the leads are his) and a form that emails monida.solutions@gmail.com.
2. Copy the form ID (the part after `/f/`) into `formspreeId` in `config.js`.
3. Send a test submission and confirm it arrives.

The ID is public by design; no other keys or passwords belong in this repository.

---

## Structure

```
index.html            Landing page
card/index.html       Digital business card
404.html              Not-found page
assets/css/styles.css Shared design tokens, buttons, live logo animation
assets/js/config.js   Business details (edit here)
assets/js/main.js     Services list, board tabs, live charts, form
assets/js/card.js     vCard + QR codes
assets/js/vendor/qrcode.js  qrcode-generator 1.4.4 (MIT, Kazuhiko Arase)
assets/logo/          Logo files (PNG masters + WebP for the web)
assets/og-image.jpg   Link preview image (1200x630)
favicon/              Browser and home-screen icons, web manifest
robots.txt, sitemap.xml, .nojekyll, CNAME
```

## Design

- Colors from the logo: navy `#112130`, Monida teal `#178E90`, white sparkles; amber `#E8A54B` only as the compliance-risk warning.
- Fonts: Montserrat (headings) + Inter (body), from Google Fonts.
- Animations: live logo (light runs the infinity loop, stars twinkle), board edge light, brick stack, live charts, final CTA ripples. All switch off for visitors with "reduce motion" turned on.
- No framework and no build step: plain HTML, CSS and JavaScript. Edit and commit.

## Content rules

No invented statistics, clients, testimonials, credentials or results. Charts are labeled "Illustration". Placeholders stay visible until Pankaj confirms the real details.

© 2026 Monida Hospitality Solutions. All rights reserved.
