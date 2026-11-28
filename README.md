# Sunny Kushwaha — Portfolio

Personal portfolio of **Sunny Kushwaha** — Full Stack Java & AI Engineer at Winjit Technologies, Nashik.

Static site. No build step, no dependencies, no npm. Deploys straight to GitHub Pages.

---

## Pages

| File | Section |
|---|---|
| `index.html` | Hero with animated service mesh, six stat tiles, three bank cards, awards, recommendation teaser |
| `about.html` | Five-chapter story with sticky portrait and fact card, skills by layer, four education cards, 21-photo gallery with lightbox |
| `experience.html` | Career summary, switchable role panels (Winjit / IIT Guwahati) with documents |
| `projects.html` | Twelve projects tabbed by Winjit · IIT Guwahati · NIT Srinagar · Personal |
| `recommendations.html` | Featured carousel (two professors with signed letters, two batchmates) plus a paginated grid |
| `certificates.html` | Three awards with badge artwork, seven certifications, competitive programming |
| `contact.html` | Contact details and a form that opens a prefilled email |

## Structure

```
Portfolio-Revamp/
├── index.html … contact.html      7 pages, shared nav + footer
├── favicon.ico                    multi-size, cropped from the avatar
├── .nojekyll                      tells GitHub Pages to serve files as-is
└── assets/
    ├── css/style.css              all styles, token-driven, light + dark
    ├── js/main.js                 one script, feature-guarded per page
    ├── img/
    │   ├── avatar.jpg             the circular mark in the nav and footer
    │   ├── profile.jpg            front-facing portrait (About)
    │   ├── profile-side.jpg       side portrait (home hero)
    │   ├── favicon-16/32.png, apple-touch-icon.png
    │   ├── badges/                Rising Star, AI Expert, NVIDIA artwork
    │   ├── certificates/          award and certificate scans
    │   ├── gallery/               21 optimised photos
    │   ├── letters/               two signed recommendation letters
    │   ├── logos/                 Winjit, IIT Guwahati, NIT Srinagar, schools
    │   ├── people/                recommendation headshots
    │   └── projects/              project card thumbnails
    └── pdf/
        ├── Sunny-Kushwaha-Resume.pdf
        ├── Underwater-Object-Detection-Report.pdf
        ├── Energy-Consumption-Forecasting-LSTM-Report.pdf
        ├── cpp-basics.pdf
        └── oops-java.pdf
```

---

## Deploying to GitHub Pages

### Option A — its own repository

```bash
cd Portfolio-Revamp
git remote add origin https://github.com/sunnykushwaha18/Portfolio-Revamp.git
git push -u origin main
```

Then: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**

Live at `https://sunnykushwaha18.github.io/Portfolio-Revamp/`

### Option B — replace the existing portfolio

Copy these files over the contents of your `sunnykushwaha.github.io` repo, commit and push.
Live at `https://sunnykushwaha18.github.io/`

> All internal links are **relative**, so the site works from either a repo subpath or a domain
> root without any changes.

---

## Before you publish

### ⚠️ The batchmate recommendations need sign-off

`recommendations.html` carries six quotes. Two are safe and two are not:

- **Dr. Gausia Qazi** and **Dr. Aijaz Ahmad Mir** are quoted from their signed letters, which are
  linked from their cards. Nothing to do.
- The four **batchmate** quotes (Md Saif, Balram Nishad, Prateek Kumar, Sumit Kumar) were drafted
  from what you described about each of them. They are attributed to real people with public
  LinkedIn profiles.

**Send each person their card and get a yes before this goes live.** Once they agree, ask them to
post it as a LinkedIn recommendation too, so the profile link becomes real proof the way the letters
are. Remove any card nobody confirms.

### ⚠️ The client project copy came from confidential documents

The Diamond Trust Bank, First Capital Bank and Aadhar Housing Finance cards on `projects.html` were
written from the Winjit technical documentation for each platform. **Those PDFs are marked
“Confidential document — All rights reserved @Winjit”.**

The copy was deliberately kept at capability level — what the platforms do, the stack they run on,
and rough scale. It names no internal schemas, endpoint paths, hostnames, credentials or
configuration. That is the same altitude as a CV or an interview answer.

Even so, **you are the one who knows what your employer and its clients consider publishable.**
Read the three cards before this goes live and cut anything you would not say out loud in a public
talk. Specific things to decide on:

- the API and entity counts for DTB (~240 endpoints, 80+ entities)
- naming the three DTB markets (Kenya, Uganda, Tanzania)
- the FCB security details (AES-GCM payload encryption, Redis-backed session tokens)
- the AHFL module count and the named integrations

If in doubt, ask your reporting manager. It is a short conversation and it removes the risk entirely.

### Worth doing

- **Project repositories** — cards currently link to the GitHub profile. Point them at individual
  repos as you publish them.
- **Résumé dates** — Dr. Guha's certificate states the IIT Guwahati internship ran
  20 Dec 2023 – 5 Mar 2024. The site matches the certificate; your résumé says February. Update the
  résumé so the two agree.
- **LSTM project metrics** — the card names MAE, RMSE and R² but quotes no values, because the
  report is image-based and could not be read. Add the figures and the card gets considerably
  stronger.

---

## The contact form

Needs no backend. On submit it validates every field, then opens **Gmail's web compose** in a new
tab with recipient, subject and body prefilled. Two secondary options sit below it:

- **use my default mail app** — hands off via `mailto:`, for anyone not on Gmail
- **copy the message** — puts the whole thing on the clipboard

If the browser blocks the new tab it falls back to `mailto:` rather than failing silently. A
half-typed message is kept in `localStorage` so a reload does not lose it, and clears once the mail
client opens.

Each message carries a signature block with the sender's name and reply address, then your
name, title and the site URL. That URL is read from the page at runtime, so it stays correct
on localhost, on github.io, and on a custom domain later without any code change. Subjects are
prefixed `[Portfolio]` so they are easy to filter.

To change where mail goes, edit `TO` at the top of the contact-form block in `assets/js/main.js`;
the signature wording is in `body()` just below it.

---

## Links wired up

| What | Where |
|---|---|
| Email | `sunnykushwaha189@gmail.com` |
| Phone / WhatsApp | `+91 62026 98282` |
| LinkedIn | `linkedin.com/in/sunnykumar18` |
| GitHub | `github.com/sunnykushwaha18` |
| LeetCode | `leetcode.com/u/sunnykushwaha18` |
| HackerRank | `hackerrank.com/profile/sunnykushwaha189` |

Verify each resolves to your actual profile — change any that don't.

---

## How it works

- **Theming** — every colour is a CSS custom property. **Light is the default and is what every
  first-time visitor sees**, whatever their OS is set to; dark is only ever an explicit choice made
  with the ◐ toggle. That choice persists in `localStorage` and is applied in `<head>` before first
  paint, so there is no flash. `color-scheme` is set per theme too, so form fields and scrollbars
  match rather than following the OS on their own.
- **Hero canvas** — the animated service mesh is plain Canvas 2D, sized to its container and
  repainted on theme change. Skipped entirely under `prefers-reduced-motion`.
- **One script** — `main.js` runs on every page and feature-detects. The carousel, role tabs,
  project tabs, gallery filter, lightbox, contact form and canvas each check their elements exist
  before binding, so nothing errors on a page that lacks them.
- **Submenus** — CSS `:hover` on desktop; below 1100px the parent becomes an accordion toggle.
  Section links carry `#anchors` resolved in JS, which also opens the right tab first when a hash
  points at content inside a closed one.
- **Gallery** — captions sit below each frame and slide up over the lower half on hover; the
  lightbox supports arrows, keyboard and swipe, and respects the active category filter.
- **Accessibility** — skip link, visible focus rings, `aria-label`s on icon buttons, `aria-live`
  on form status, keyboard-operable gallery tiles, and full `prefers-reduced-motion` support.

## Local preview

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Opening files directly with `file://` mostly works, but use a server so relative paths behave
exactly as they will in production.

---

© 2026 Sunny Kushwaha
