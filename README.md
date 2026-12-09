# Monida Hospitality Solutions — Website & Digital Card

Conversion-focused website and digital business card for **Monida Hospitality Solutions** (Pankaj Sangwan) — hotel management, franchise & PIP consulting, renovations, and revenue/OTA management for limited-service and select-service hotels.

- **Website:** `/` — single page: hero with "Our focus / Priorities" board, Revenue · Cost · Compliance live charts, services, how we work, about, first call, FAQ, inquiry form, final call-to-action.
- **Digital card:** `/card/` — Call, Text, Email, Save to Contacts (vCard 3.0), and two QR codes.

Staging URL (once GitHub Pages is on): https://ankurkushwaha9.github.io/monida-hospitality/

---

## Update business details (no coding needed)

Everything about the business lives in **one file**: [`assets/js/config.js`](assets/js/config.js).

| Field | What it controls | Current |
|---|---|---|
| `title` | Title on the card, About section and vCard | `null` (placeholder shown) |
| `linkedin` | LinkedIn link on card, footer and vCard | `null` (placeholder shown) |
| `serviceArea` | Footer service area | `null` (placeholder shown) |
| `formspreeId` | Turns the inquiry form on | `null` (form hidden on the live site) |
| `phoneDisplay` / `phoneE164` | Phone shown / phone dialed | (415) 900-6186 |
| `email` | Email links and vCard | monida.solutions@gmail.com |
| `siteUrl` / `cardUrl` / `staging` | Web addresses + "STAGING — NOT FOR PRINT" badge on QR codes | staging |

Set a value in quotes (e.g. `title: "Founder & Managing Partner",`) and commit. Leave `null` to hide it.

**Phone number note:** the number also appears directly in `index.html`, `card/index.html` and `404.html` (`tel:` / `sms:` links and visible text). If it changes, search-and-replace `4159006186` and `(415) 900-6186` in those files too.

Other content still marked as placeholders (search for `class="ph"`): bio, headshot, brand/PMS experience, two FAQ answers.

---

## Going live on the domain (monidahospitality.com)

1. Register the domain.
2. In `assets/js/config.js`: set `siteUrl` to `https://monidahospitality.com/`, `cardUrl` to `https://monidahospitality.com/card/`, and `staging: false` (removes the QR badge).
3. Replace `https://ankurkushwaha9.github.io/monida-hospitality/` with `https://monidahospitality.com/` in `index.html` (canonical, og:url, og:image, JSON-LD), `card/index.html` (og:image), `robots.txt` and `sitemap.xml`.
4. In `404.html`, replace `/monida-hospitality/` with `/` (four places).
5. Add a file named `CNAME` containing `monidahospitality.com`.
6. Repository **Settings → Pages → Custom domain**, then add DNS records at the registrar as GitHub instructs, and enable **Enforce HTTPS**.
7. Scan both QR codes on an iPhone and an Android before printing anything.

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
robots.txt, sitemap.xml, .nojekyll
```

## Design

- Colors from the logo: navy `#112130`, Monida teal `#178E90`, white sparkles; amber `#E8A54B` only as the compliance-risk warning.
- Fonts: Montserrat (headings) + Inter (body), from Google Fonts.
- Animations: live logo (light runs the infinity loop, stars twinkle), board edge light, brick stack, live charts, final CTA ripples. All switch off for visitors with "reduce motion" turned on.
- No framework and no build step: plain HTML, CSS and JavaScript. Edit and commit.

## Content rules

No invented statistics, clients, testimonials, credentials or results. Charts are labeled "Illustration". Placeholders stay visible until Pankaj confirms the real details.

© 2026 Monida Hospitality Solutions. All rights reserved.
