# BUILD INSTRUCTIONS — Adolf Construction & Logistics Website

You are building a company profile website for **Adolf Construction & Logistics Co. Ltd**, a construction company in Uganda that offers construction, material supply, and logistics services.

Follow these instructions exactly. Build the complete site, then stop and let me review.

---

## 1. Tech stack (do not deviate)

- **Framework:** Astro (latest stable). Scaffold with `npm create astro@latest` using a minimal/empty template, TypeScript strict mode, no sample content.
- **Styling:** Tailwind CSS, added via the official Astro Tailwind integration (`npx astro add tailwind`).
- **No React, no client-side framework.** This is a static content site. Ship zero unnecessary JavaScript. Use `.astro` components only. Only add a `<script>` for the mobile nav toggle and the contact form interaction.
- **Target host:** Cloudflare Pages. Use the static output (`output: 'static'`, the Astro default). Do NOT add an SSR adapter.

## 2. Content architecture (critical — this is the whole point)

ALL site content (company name, tagline, services, projects, contact details, social links, stats) lives in **one file**: `src/data/site.ts`.

A starter version of this file is already in this folder at `src/data/site.ts` — **use it as-is, do not invent your own content structure.** Every page and component must import from it and render from it. No content should be hardcoded inside page markup. The goal: when the client sends real photos and a phone number, I edit only `site.ts` and the whole site updates.

Read `src/data/site.ts` fully before building anything so you know the exact shape of the data.

## 3. Pages to build

1. **`/` (Home)** — Hero with company name, tagline, and a primary "Request a Quote" call-to-action linking to `/contact`. Below: a short intro, a services overview grid (pull from `services`), a stats band (pull from `stats`), a featured-projects strip (first 3 from `projects`), and a closing call-to-action.
2. **`/services`** — Full grid of all services with icon, name, and description.
3. **`/projects`** — Gallery grid of all projects (image, title, location, category, short description). Each card uses the placeholder image until real ones arrive.
4. **`/about`** — Company story, mission, and the values/why-choose-us points. All text from `site.ts` (`about` object).
5. **`/contact`** — Contact details (phone, email, address, hours) from `site.ts`, plus a "Request a Quote" form. Since this is static on Cloudflare Pages, wire the form to **Formspree** (leave a clearly-commented placeholder endpoint `https://formspree.io/f/YOUR_FORM_ID` for me to replace). On submit, show a simple success message. Do NOT build a backend.

## 4. Shared components

- `Header.astro` — logo (use `/public/logo.jpeg`, which I will add), nav links to all pages, mobile hamburger menu. Sticky on scroll.
- `Footer.astro` — company name, tagline, contact summary, social links (only render links that are non-empty in `site.ts`), copyright with current year.
- `Layout.astro` — base HTML shell. **Must include full SEO:** unique `<title>` and `<meta name="description">` per page (accept them as props), Open Graph tags, `lang="en"`, viewport meta, and favicon. Pull defaults from `site.ts`.

## 5. Design direction (follow precisely)

This is a construction firm — the aesthetic must read as **solid, established, trustworthy, industrial-premium.** Not flashy, not generic-startup.

- **Theme:** Dark, grounded palette echoing the logo — deep charcoal/near-black (`#0a0a0a`–`#141414`) backgrounds with **gold/bronze accent** (`#c9a227` range, matching the logo's gold ring) and clean off-white text. This makes it feel premium and ties directly to the brand mark.
- **Typography:** Pair a strong, architectural display font for headings with a clean, highly-readable body font. Use **Oswald** or **Archivo** (condensed, structural, reads as "engineering/construction") for headings and **Inter is banned** — use **Source Sans 3** or **Work Sans** for body. Load via Fontsource or Google Fonts in the head.
- **Layout:** Strong horizontal structure, confident use of large imagery, generous section padding, clear grid. Use subtle gold top-borders or thin gold dividers between sections as a motif. Avoid clutter.
- **Motion:** Restrained. A single staggered fade-up reveal on the hero on load, and gentle hover lifts on cards. Nothing bouncy or playful — this brand is about reliability.
- **Imagery:** Use high-quality construction placeholder images from `https://images.unsplash.com` (search terms: construction site, building, crane, architecture, trucks/logistics). Hardcode 5–6 good Unsplash URLs into the placeholder project entries (already done in `site.ts`). Add a subtle dark overlay on hero/project images so gold text stays readable.

Make it look like a real, operating company with completed projects — that is the client's actual goal.

## 6. Quality requirements

- Fully responsive, mobile-first (most Ugandan visitors are on phones — test the 360px width mentally).
- Fast: no heavy libraries, lazy-load project images (`loading="lazy"`).
- Accessible: real alt text, semantic HTML, keyboard-navigable nav and form.
- Clean, commented code so I can maintain it.

## 7. Deployment notes (add a `README.md`)

Write a short `README.md` covering:
- How to run locally (`npm install`, `npm run dev`).
- How to update content (edit `src/data/site.ts` only).
- How to swap the logo (replace `/public/logo.jpeg`).
- How to connect the contact form (replace the Formspree ID).
- How to deploy to Cloudflare Pages: build command `npm run build`, output directory `dist`.

---

## Build order

1. Scaffold Astro + Tailwind.
2. Read `src/data/site.ts`.
3. Set up fonts, Tailwind theme colors (charcoal + gold), and `Layout.astro`.
4. Build `Header` and `Footer`.
5. Build pages in this order: Home, Services, Projects, About, Contact.
6. Write `README.md`.
7. Run `npm run build` to confirm it compiles with no errors. Fix anything that breaks.
8. Stop and summarize what you built and what I need to provide to finish (real photos, phone, email, address, Formspree ID, domain).

Do not ask me questions mid-build unless something is genuinely blocking. Make reasonable choices and note them at the end.
