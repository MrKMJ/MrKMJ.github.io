# Portfolio — Khawaja Moinuddin Jamal

Personal portfolio site for Khawaja Moinuddin Jamal, AI Engineer & Full-Stack
Developer. Built with React, TypeScript, and Vite; no UI framework — the
styling is plain CSS using design tokens in [`src/index.css`](src/index.css).

The visual language follows the DesignMix "Notion Portfolio kit" (coral
gradient, diamond confetti, rounded flat-color cards), with a code-window hero
and project previews informed by Behance's frontend-portfolio work.

## Editing content

Almost everything on the page lives in one file:
[`src/data/profile.ts`](src/data/profile.ts) — profile and links, stats,
about, services, skills, projects, principles and credentials. Edit the values
there; you shouldn't need to touch the component files for text or link
changes.

Sections, in page order: Hero, Stats, About, Services, Projects, Skills,
Approach, Research, Certifications & Courses, Contact.

**Research section:** edit `publications` (journal papers, taken from
LinkedIn), `thesis` (your thesis card), `reports` (add a `url` once a report
is published) and `literature` (papers you studied) in `profile.ts`.

**To add a project**, add an entry to the `projects` array:

```ts
{
  title: "My New Project",
  description: "What it does, in a sentence or two.",
  highlight: "The one design decision worth knowing about.",
  tags: ["React", "TypeScript", "Node.js"],
  cover: "coral",          // "coral" | "mustard" | "ink"
  visual: "chat",          // "load" | "ledger" | "chat" | "voice" | "curve" | "finance"
  badge: "Hackathon",      // optional label on the cover
  repoUrl: "https://github.com/MrKMJ/your-repo",
  demoUrl: "https://your-demo-url.com", // optional
}
```

A project with no `badge`, `repoUrl` or `demoUrl` shows a "Placeholder" tag.
New cover visuals live in `src/components/ProjectVisual.tsx`.

**To add a certification or course**, add an entry to the `credentials` array
(`kind` is `"degree"`, `"simulation"` or `"course"`). The `issuer` key picks the
logo tile from `src/data/issuers.ts`.

**Company logos:** British Airways and Coursera use their real marks (from the
CC0 Simple Icons set); other issuers show a branded monogram tile. To use an
official logo, drop a file named after the issuer key (e.g. `pwc.svg`) into
`src/assets/logos/` — it is picked up automatically. See the README in that
folder.

## Development

```bash
npm install
npm run dev
```

Opens a local dev server with hot reload.

## Build

```bash
npm run build
```

Type-checks and outputs a production build to `dist/`. Preview it locally
with:

```bash
npm run preview
```

## Deploying

The `dist/` folder is static output — deploy it anywhere that serves static
files:

- **Vercel**: `npx vercel` (auto-detects Vite) or connect the GitHub repo in
  the Vercel dashboard.
- **Netlify**: connect the repo, build command `npm run build`, publish
  directory `dist`.
- **GitHub Pages**: build, then push the contents of `dist/` to a `gh-pages`
  branch (or use the `gh-pages` npm package / a GitHub Actions workflow).

## Live site

<https://mrkmj.github.io> — every push to `main` rebuilds and redeploys it
automatically through GitHub Actions
(`.github/workflows/deploy.yml`).

## Features

- Light/dark theme: follows the OS setting until the visitor uses the toggle,
  then remembers the choice (no flash on load)
- Sticky nav with reading-progress bar, scroll-spy highlighting, and a
  keyboard-accessible mobile menu
- Skip link, visible focus states, `prefers-reduced-motion` respected
- Hero "code window" generated from `codeCard` in `profile.ts`
- Project cards with illustrative mini-UIs (`ProjectVisual.tsx`)
- Copy-to-clipboard email button with a screen-reader announcement

## Stack

- [Vite](https://vite.dev/) + React + TypeScript
- Plain CSS with design tokens in `src/index.css`, no UI framework
- Fonts: Plus Jakarta Sans (display) and Manrope (body) via Google Fonts
