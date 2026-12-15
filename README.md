# Desert World Travel and Tourism — website

Single-page site. React + Vite + TypeScript + Tailwind CSS v4 + Motion + Lucide.

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build + prerender to dist/
npm run preview  # serve the production build
```

## Structure
- `src/styles/index.css` — design tokens (`@theme`) and base styles
- `src/data/` — company facts, services, FAQ, tour packages (single source of content)
- `src/lib/contact.ts` — WhatsApp / phone / email link builders
- `src/lib/motion.ts` — shared animation easing and variants
- `references/` — original reference images. **Do not modify. Not used on the site.**

Project rules: see `CLAUDE.md`. Requirements: `PRD.md`. Design: `DESIGN_SYSTEM.md`. Assets: `ASSET_REQUIREMENTS.md`. Progress: `TASKS.md`.

Deployment: GitHub → Vercel (framework preset: Vite, output `dist`).
