# Quick Start — Running this in Claude Code CLI

You have two files:
- `BUILD.md` — the full instruction set for Claude Code.
- `src/data/site.ts` — the pre-filled content file (already structured, with placeholder content).

## Steps

1. Create an empty project folder and move both files into it, keeping the folder structure:

   ```
   adolf-website/
   ├── BUILD.md
   └── src/
       └── data/
           └── site.ts
   ```

2. Open a terminal in that folder and start Claude Code:

   ```bash
   cd adolf-website
   claude
   ```

3. Give it this first message:

   ```
   Read BUILD.md and src/data/site.ts in full, then build the entire
   website exactly as the instructions specify. Follow the build order
   at the bottom of BUILD.md. Don't ask me questions unless something
   is genuinely blocking — make reasonable choices and list them when
   you're done.
   ```

4. Let it run. It will scaffold Astro, install Tailwind, build all pages, and run `npm run build` to confirm it compiles.

5. When it finishes, preview locally:

   ```bash
   npm run dev
   ```
   Open the URL it prints (usually http://localhost:4321).

## Before it goes live, you need from your friend:
- Real project photos (replace the Unsplash URLs in `site.ts`)
- A real phone number, email, and office address (in `site.ts`)
- The actual logo file → save as `public/logo.jpeg`
- A free Formspree form ID for the contact form (formspree.io)
- A domain (e.g. adolfconstruction.co.ug)

## Deploying to Cloudflare Pages
- Push the project to a GitHub repo.
- In Cloudflare Pages: connect the repo, set build command `npm run build`, output directory `dist`.
- That's it — every push auto-deploys.

## Everyday updates
Edit `src/data/site.ts`, push to GitHub. Cloudflare rebuilds automatically. You almost never touch anything else.
