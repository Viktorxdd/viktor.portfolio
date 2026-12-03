# viktor.portfolio

The source of my portfolio site: **https://viktorliljegren.dev**

A small, static site with a terminal look: a start page, an about page, projects, experience, tech stack, contact and a printable CV. It is in English and Swedish.

## Tech

- React 19, TypeScript and Vite
- React Router (v7)
- CSS Modules, no UI library
- ESLint and Prettier
- Hosted on Cloudflare (Workers with static assets)

There is no backend. All content is data in the repo.

## Run it

```bash
npm install
npm run dev        # development server
npm run build      # typecheck and build to dist/
npm run preview    # serve the build locally
npm run lint       # ESLint
npm run format     # Prettier
```

## How it is organised

The code is in three layers, and imports only go downwards:

```
src/
  presentation/   pages, components and styles (what is drawn)
  logic/          hooks and providers (language, sorting, picking the right language)
  data/           the content (projects, experience, tech stack, about) and types in src/types/
public/           images, icons and the CV PDFs
```

More detail is in `CLAUDE.md` and in the skills under `.claude/skills/`.

## Content

Projects, experience, tech stack and the about text live in `src/data/`. Every text field has a Swedish and an English version. To add a project, add an entry to `src/data/projects.ts` and its images to `public/images/`.

The language is chosen from `?lang=sv|en` in the URL, then a saved choice, then the browser language (Swedish for Swedish browsers, English for everyone else).

## The CV

`/cv` renders the CV from the same data as the rest of the site, with print styles for one A4 page (`/cv?lang=sv` and `/cv?lang=en`). The PDFs in `public/` are exported from that page.

The phone number is not in the source. The page only shows it if it is passed in the URL, which is how the PDFs are exported. The PDFs have to be exported again when the text changes.

## Deploy

Cloudflare builds the site on every push to `main` (`npm run build`, then `npx wrangler deploy`). `wrangler.jsonc` serves `dist/` and sends unknown paths to `index.html`, which the router needs. Static requests are free and unlimited, and the site has no Worker script.
