# carolinege.me 🗂️

My little corner of the internet: product work, experiments, the communities I'm part of, and a few side quests. It's organized like a personal desktop—open a folder, pick a project, and explore.

**Live:** [carolinege.me](https://carolinege.me)

## A note on the redesign

The original version of my portfolio was built with **Lovable in 2025**. In late 2026, I revisited it with a clearer goal: make my work easier to explore while keeping the site warm, playful, and a little more personal. This **Desktop Drawer redesign** is the result.

It's also a stop along the way, not the final destination. I'm planning a more substantial, thoughtful redesign in **2027**, built around an idea that matters to me: *connection*—between people, ideas, disciplines, and experiences. For now, I'm focused on making this version feel good and work well.

## Inside the desktop

- **Projects:** Personal builds and product case studies live together. Select a project to see what shipped, the constraint, the decision, and the result. The `ideas/` subfolder contains short notes on concepts I might build next.
- **Work:** Roles across product, analytics, operations, and consulting.
- **Side quests:** Communities, public speaking, creative pursuits, and life outside internships.
- **Contact:** The easiest ways to reach me, plus my résumé.

On the homepage, the folders take you into each section; Kind Lines is the default open project. The first viewport is intentionally desktop-first, with the Projects window peeking in below. Every inner window has **clickable breadcrumb paths** and a built-in **folders** menu for navigating between sections—no fixed dock or traditional navbar. Mobile keeps the same navigation inside each window.

## Built with

React · TypeScript · Vite · CSS · Lucide icons

The desktop and window styles are hand-tuned in `src/desktop.css`. The site is responsive, keyboard navigable, and respects reduced-motion preferences.

## Run locally

Node.js 20+ is recommended.

```bash
npm install
npm run dev
```

Open the localhost address Vite prints. Before deployment:

```bash
npm run build
npm run preview
```

The project retains GitHub Pages deployment configuration under `.github/workflows/deploy.yml`, a `CNAME` for `carolinege.me`, and a fallback for directly opening nested project URLs.

## Updating the content

- `src/data/desktopContent.ts` — project previews and statuses, future ideas, work experience, side quests, and contact links.
- `src/data/projects.ts` — existing case-study detail content and external links.
- `src/desktop/DesktopUI.tsx` — desktop interactions, clickable window breadcrumbs, folder menus, and page content.
- `src/desktop.css` — visual design and responsive styles.
- `public/` — photographs, project images, résumé PDF, and social preview.

**Missing images and content are explicitly marked with `TODO(PORTFOLIO...)` comments** for the VS Code TODO Tree extension. In particular, Campus Capsule and Million Ways still need actual product screenshots; their current preview art is a placeholder. Other projects may also need newer interface screenshots. Update the `futureIdeas` array to edit the contents of `projects/ideas/`. These placeholders are not intended to represent shipped UI.

## Design principles

Show the work. Keep navigation natural. Let the little details feel human. Remove instructions and labels that an interface can explain on its own.

---

© 2026 Caroline Ge
