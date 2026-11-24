# Sunny Kushwaha — Portfolio

Personal portfolio of **Sunny Kushwaha** — Full Stack Java & AI Engineer at Winjit Technologies, Nashik.

Static site. No build step, no dependencies, no npm. Deploys straight to GitHub Pages.

---

## Pages

| File | Section |
|---|---|
| `index.html` | Home — hero, stats, featured banking work, awards, recommendations |
| `about.html` | About — story, skills by layer, education, photo gallery |
| `experience.html` | Experience — career summary, switchable role tabs (Winjit / IIT Guwahati) |
| `projects.html` | Projects — tabbed by Winjit Technologies / Personal |
| `recommendations.html` | Recommendations — featured carousel + paginated grid |
| `certificates.html` | Awards, certifications, competitive programming |
| `contact.html` | Contact details and message form |

## Structure

```
Portfolio-Revamp/
├── index.html … contact.html      7 pages, shared nav + footer
├── .nojekyll                      tells GitHub Pages to serve files as-is
└── assets/
    ├── css/style.css              all styles, token-driven, light + dark
    ├── js/main.js                 one script, feature-guarded per page
    ├── img/
    │   ├── profile.jpg
    │   ├── favicon.svg
    │   ├── nit-srinagar-logo.png
    │   ├── nit-srinagar-campus.webp
    │   ├── certificates/          award + certificate scans
    │   └── gallery/               (empty — see "Adding gallery photos")
    └── pdf/
        ├── Sunny-Kushwaha-Resume.pdf
        ├── cpp-basics.pdf
        └── oops-java.pdf
```

---

## Deploying to GitHub Pages

### Option A — its own repository

```bash
cd Portfolio-Revamp
git init
git add .
git commit -m "Portfolio revamp"
git branch -M main
git remote add origin https://github.com/sunnykushwaha18/Portfolio-Revamp.git
git push -u origin main
```

Then: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**

Live at `https://sunnykushwaha18.github.io/Portfolio-Revamp/`

### Option B — replace the existing portfolio

Copy these files over the contents of your `sunnykushwaha.github.io` repo, commit and push.
Live at `https://sunnykushwaha18.github.io/`

> All internal links are **relative**, so the site works from either a repo subpath or a domain root
> without any changes.

---

## Before you publish — three things to replace

### 1. Recommendations are placeholders ⚠️

`recommendations.html` and the teaser on `index.html` contain **example quotes with bracketed
names** — `[ Reporting Manager ]`, `[ Team Lead ]`, and so on. They show the layout; they are not
real endorsements.

**Replace every one with actual words from actual people before publishing.** Collect them on
LinkedIn, then for each card update:

- the quote text
- the name and job title
- the two-letter avatar initials
- the `href` on the LinkedIn profile button

Delete any card you don't have a real quote for. Publishing invented testimonials under real-looking
names is dishonest and easy to catch.

### 2. Adding gallery photos

Gallery tiles in `about.html` currently show labelled placeholder surfaces. To use real photos, drop
files into `assets/img/gallery/` and replace the placeholder div:

```html
<!-- from -->
<div class="gi-img">SCRIBBLE<br>DAY</div>

<!-- to -->
<div class="gi-img">
  <img src="assets/img/gallery/scribble-day.jpg" alt="Scribble Day, final year" loading="lazy">
</div>
```

The hover caption, sizing and animation all keep working — only the inner content changes.
Tiles with `class="gi tall"` span two rows and `gi wide` spans two columns; keep that mix so the
mosaic stays interesting.

### 3. Contact form

The form on `contact.html` has no backend (GitHub Pages can't run one). To make it send:

1. Create a form at [formspree.io](https://formspree.io) — free tier is fine
2. Set `<form class="form" action="https://formspree.io/f/YOUR_ID" method="POST">`
3. Add a `name` attribute to each input (`name="name"`, `name="email"`, `name="message"`)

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

Verify each of these resolves to your actual profile — change any that don't.
Project cards currently link to the GitHub profile; point them at individual repositories as you
publish them.

---

## How it works

- **Theming** — every colour is a CSS custom property. Light is defined on `:root`, dark is
  redefined under both `prefers-color-scheme` and `[data-theme="dark"]`, so the OS setting and the
  ◐ toggle both work. The choice persists in `localStorage` and is applied in `<head>` before first
  paint to avoid a flash.
- **Hero canvas** — the animated service mesh is plain Canvas 2D, sized to its container and
  repainted on theme change. Skipped entirely under `prefers-reduced-motion`.
- **One script** — `main.js` runs on every page and feature-detects: the carousel, role tabs,
  project tabs, gallery filter and canvas each check their elements exist before binding.
- **Submenus** — CSS `:hover` on desktop; below 1100px the parent becomes an accordion toggle.
  Section links carry `#anchors` handled in JS so the sticky nav never covers the heading.
- **Accessibility** — skip link, visible focus rings, `aria-label`s on icon buttons, and full
  `prefers-reduced-motion` support.

## Local preview

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Open the files directly with `file://` and most things work, but use a server so relative paths and
the fetchless JS behave exactly as they will in production.

---

© 2026 Sunny Kushwaha
