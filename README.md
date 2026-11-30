# Abdul Haq — Growth Engineer

A responsive, prerendered single-page portfolio built with React, TypeScript and Vite.

## Stack

- **React + TypeScript** for the portfolio UI.
- **Vite** for development and static production builds.
- **CSS** for the responsive layout and visual design.
- **Lucide React** for interface icons.

The project case studies are maintained in [`src/content/projects.ts`](src/content/projects.ts). They list the business need, deliverable, tools and outcome for each project. The Skyrise logo is sourced from the live Skyrise website. Website and dashboard screenshots are not replaced with illustrative mockups.

## Local development

Requirements: Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm run lint
npm run build
npm run preview
```

The build type-checks the project, creates the Vite assets, prerenders the React page into `dist/index.html`, and removes its temporary server bundle. The finished static output is written to `dist/`.

## Deploy

Deploy the contents of `dist/` to a static host. The canonical URL and social preview metadata currently point to `https://portfolio-abdul7781.vercel.app/`.
