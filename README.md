# Lithuanian Linguistics Olympiad (LiLO) Website

A minimalist, bilingual (English & Lithuanian) static website built with **Astro**, plain **CSS**, and standalone **Markdown** text files.

## Editing Website Text

Every visible block of text on the website lives in its own plain Markdown file inside [`content/lt/`](./content/lt/) (Lithuanian, under `/lt/`, default redirect target from `/`) and [`content/en/`](./content/en/) (English, under `/en/`):

| File (`{lang}` = `en` or `lt`) | Where it appears |
| :--- | :--- |
| `content/{lang}/hero.md` | Home page hero banner (title, subtitle, short intro) |
| `content/{lang}/about.md` | Home page "What is a Linguistics Olympiad?" section |
| `content/{lang}/home-overview.md` | Home page quick links section |
| `content/{lang}/format.md` | **Format** page (`/lt/format` and `/en/format`) |
| `content/{lang}/problems-intro.md` | Introduction on the **Sample Problems** page (`/lt/problems` and `/en/problems`) |
| `content/{lang}/problems/*.md` | Individual sample problems and their matching `*-solution.md` files |
| `content/{lang}/event.md` | **When & Where** page (`/lt/when-and-where` and `/en/when-and-where`) |
| `content/{lang}/footer.md` | Footer across all pages |

### Adding a New Sample Problem

1. Add a problem file in `content/en/problems/` and `content/lt/problems/`, e.g. `04-ancient-greek.md` (with `title`, `topic`, `difficulty`, `author`, `source`, and `sourceUrl` at the top).
2. Add its matching solution files: `04-ancient-greek-solution.md` in both language folders.
3. The `/lt/problems` and `/en/problems` pages load and order them automatically by filename — no code changes needed.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321/` in your browser. Any edit you save in `content/` reloads live.

## Building for Deployment

```bash
npm run build
```

This generates a static site in `dist/` that can be deployed to GitHub Pages, Cloudflare Pages, Netlify, or any static web host.
