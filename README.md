# rrrgit25.github.io

The personal website of Rashmi Ranjan Rath: articles and public projects.

Live at **https://rrrgit25.github.io/**

## Run it

You need Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
```

## Add an article

Create `src/content/writing/my-article.md`. The file name becomes the address.

```markdown
---
title: A clear title
summary: One or two sentences, up to 200 characters.
published: 2027-01-15
topic: Delivery
project: devopspro # optional, a file name from src/content/projects
draft: true # optional, hides it from the live site
---

Your text in Markdown.
```

New articles and projects get a default illustration. To draw your own, add an SVG block for the file
name in `src/components/Cover.astro`.

Push to `main` and the site updates itself in a few minutes. Projects work the same way in
`src/content/projects`; the map on the home page is drawn in `src/components/ProjectMap.astro`.

## Checks

```bash
npm run format        # format every file
npm run check         # types and content
npm run build         # build into dist/
npm test              # browser tests against dist/, uses your installed Chrome
```

The tests cover every page: metadata, accessibility in light and dark mode, small screens and
internal links. GitHub Actions runs all of this on each pull request and deploys `main` only when it
passes.

## Layout

| Path              | Contents                               |
| ----------------- | -------------------------------------- |
| `src/content/`    | Articles and projects, in Markdown     |
| `src/pages/`      | One file per page or page type         |
| `src/components/` | Project map, lists, share button       |
| `src/styles/`     | The single stylesheet                  |
| `tests/`          | Playwright and axe tests               |
| `scripts/`        | Regenerates the link preview, `og.png` |
