# Adolf Construction & Logistics Co. Ltd — Website

A fast, static company-profile website built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com). It ships **zero unnecessary JavaScript**
(only a small mobile-nav toggle and the contact-form handler) and deploys cleanly
to **Cloudflare Pages**.

> **Single source of truth:** almost everything you'll ever want to change —
> company name, tagline, services, projects, contact details, stats, social
> links — lives in **one file**: [`src/data/site.ts`](src/data/site.ts).
> Edit that file, redeploy, and the whole site updates.

---

## Run it locally

You need [Node.js](https://nodejs.org) 18.20+ (Node 20+ recommended).

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server
```

Then open the URL it prints — usually <http://localhost:4321>.

Other commands:

```bash
npm run build    # build the production site into  dist/
npm run preview  # preview the production build locally
```

---

## How to update content

Open **`src/data/site.ts`** and edit the values. You almost never need to touch
anything else. Examples:

- **Company name / tagline** → `company` object.
- **Phone, email, address, hours** → `contact` object.
- **Services** (icon, name, description) → `services` array.
- **Projects** (title, location, category, description, photo) → `projects` array.
- **Stats band numbers** → `stats` array.
- **Social links** → `social` array. Leave a `url` as `""` to hide that icon.

Anything marked `// TODO: replace` is placeholder content waiting for the real
details.

### Swapping the logo

Replace the file at **`public/logo.png`** with the real company logo, keeping
the same filename (`logo.png`). It's used in the header, footer, favicon, and
social-share preview. A square image (e.g. 256×256 or larger) works best.

### Swapping project photos

In `src/data/site.ts`, change each project's `image` value to your real photo
URL (or upload photos to `public/` and reference them as `/my-photo.jpg`). The
current images are professional Unsplash placeholders.

### Connecting the contact form

The contact form posts to [Formspree](https://formspree.io) (no backend needed):

1. Create a free form at <https://formspree.io>.
2. Copy your form ID (the part after `/f/` in the endpoint).
3. In `src/data/site.ts`, set `contact.formspreeId` to that ID (replace
   `YOUR_FORM_ID`).

Until you do this, the form's design works but submissions won't be delivered.

---

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**,
   and select the repo.
3. Set the build settings:
   - **Framework preset:** Astro (or "None")
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to the repo afterwards auto-deploys.

Once you have a domain (e.g. `adolfconstruction.co.ug`), add it under the Pages
project's **Custom domains**, and update `seo.siteUrl` in `src/data/site.ts` so
SEO/Open-Graph URLs are correct.

---

## Project structure

```
adolf-website/
├── public/
│   └── logo.png            ← replace with the real logo
├── src/
│   ├── components/          ← Header, Footer, cards, icons (reusable .astro)
│   ├── data/
│   │   └── site.ts          ← ★ EDIT THIS to update the site
│   ├── layouts/
│   │   └── Layout.astro     ← HTML shell + SEO
│   ├── pages/               ← one file per page (/, services, projects, …)
│   └── styles/
│       └── global.css       ← Tailwind + brand theme (charcoal + gold)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Tech notes

- **Framework:** Astro (static output — no SSR adapter).
- **Styling:** Tailwind CSS v4 via the official `@tailwindcss/vite` plugin. The
  brand palette (charcoal + gold) and fonts are defined in
  `src/styles/global.css` under `@theme`.
- **Fonts:** Oswald (headings) + Work Sans (body), loaded from Google Fonts.
- **No client framework**, no heavy libraries. Project images lazy-load.
