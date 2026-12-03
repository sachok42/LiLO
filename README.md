# Lithuanian Linguistics Olympiad (LiLO) Website

A minimalist, static website built with **Astro**, plain **CSS**, and standalone **Markdown** text files.

## Editing Website Text

Every visible block of text on the website lives in its own plain Markdown file inside [`content/`](./content/):

| File | Where it appears |
| :--- | :--- |
| `content/hero.md` | Home page hero banner (title, subtitle, short intro) |
| `content/about.md` | Home page "What is a Linguistics Olympiad?" section |
| `content/home-overview.md` | Home page quick links section |
| `content/format.md` | **Format** page (`/format`) |
| `content/problems-intro.md` | Introduction on the **Sample Problems** page (`/problems`) |
| `content/problems/*.md` | Individual sample problems and their matching `*-solution.md` files |
| `content/event.md` | **When & Where** page (`/when-and-where`) |
| `content/footer.md` | Footer across all pages |

### Adding a New Sample Problem

1. Add a problem file in `content/problems/`, e.g. `04-ancient-greek.md` (with `title`, `topic`, `difficulty`, `author`, `source`, and `sourceUrl` at the top).
2. Add its matching solution file: `04-ancient-greek-solution.md`.
3. The `/problems` page loads and orders them automatically by filename — no code changes needed.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser. Any edit you save in `content/` reloads live.

## Building for Deployment

```bash
npm run build
```

This generates a static site in `dist/` that can be deployed to GitHub Pages, Cloudflare Pages, Netlify, or any static web host.
