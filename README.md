# Personal Portfolio

A personal developer portfolio built with React, TypeScript, TanStack Start and Tailwind CSS. It presents selected projects, technical skills, learning journey, education and contact links in a responsive single-page experience.

## Built with

- **React** and **TypeScript** — component-driven UI and typed application code
- **TanStack Start** and **TanStack Router** — application routing
- **Vite** — development and build tooling
- **Tailwind CSS** — styling
- **Lucide React** — interface icons

## Highlights

- Responsive navigation and section layout
- Introductory hero and about section
- Grouped technical skills
- Learning journey and education
- Featured project cards with repository links
- Developer profile links and contact section

Portfolio content is maintained in `src/data/portfolio.ts`, making profile details, skills and project entries straightforward to update.

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/shreesh0907/shrportfolio.git
cd shrportfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |

## Project structure

```text
src/
├── components/
│   ├── portfolio/   # Portfolio sections and reusable layout
│   └── ui/          # UI primitives
├── data/
│   └── portfolio.ts # Profile, skills, projects and education
├── routes/          # TanStack Router routes
├── lib/             # Shared utilities
└── styles.css       # Global styles
```

## Customisation

Update `src/data/portfolio.ts` to edit profile information, skills, journey entries, featured projects, education and certifications. Keep project descriptions and links accurate as work evolves.

---

Designed and built by Shreesh Pandey.
