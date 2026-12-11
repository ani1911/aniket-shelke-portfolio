# Aniket Shelke — Portfolio

Personal portfolio built with **React**, **TypeScript**, and **Vite**, highlighting full-stack engineering work, architecture case studies, and production experience.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tooling:** Vite 7
- **Icons & Typography:** Lucide React, Fontsource Variable (`Space Grotesk`, `Geist`, `JetBrains Mono`)
- **Deployment:** Static build (`dist/`) configured for Vercel

## Project Structure

```text
src/
├── components/        # Modular section & UI components (Hero, Projects, Experience, etc.)
├── data/              # Typed portfolio content (experience, projects, toolkit, education)
├── hooks/             # Scroll-reveal and active-section tracking hooks
├── utils/             # Asset resolution helpers
├── App.tsx            # Root page composition
├── main.tsx           # Application entry point
└── styles.css         # Design tokens, layout, and responsive styles
public/
├── media/             # Project screenshots, hero artwork, and technology SVGs
├── licenses/          # Font and icon attribution notices
└── aniket-shelke-resume.pdf
```

## Local Development

Requires **Node.js 20.19+** or **22.12+**.

```bash
npm ci
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Run strict TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Type-check and generate the production bundle in `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

## Updating Content

- Update projects, work experience, technologies, education, and contact info in `src/data/portfolio.ts`.
- Update section UI or interactive walkthroughs in `src/components/`.
- Replace project visuals or résumé PDFs in `public/media/` and `public/`.
