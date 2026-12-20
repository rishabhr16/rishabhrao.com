# Rishabh's personal page

## [https://rishabhrao.com](https://rishabhrao.com)
(it has cats)

One card, one cat. Built with [Astro](https://astro.build), which turns it into a
plain HTML page with about 1 KB of JavaScript for the cat.

## Editing it

| File | What's in it |
| --- | --- |
| `src/pages/index.astro` | The words, the links, and the "Right now" line |
| `src/pages/404.astro` | The not-found page |
| `src/components/Cat.astro` | The peeking cat and its behaviour |
| `src/styles/global.css` | Colours, the card, the link highlight |
| `src/layouts/Base.astro` | Page title, description and link previews |
| `public/og.png` | The picture shown when the link is shared |

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

Needs Node 22 (see `.nvmrc`).

## Deploying

Push to `main`. The GitHub Action in `.github/workflows/deploy.yml` builds the
site and publishes it with GitHub Pages. There's nothing to run by hand.

One-time setup, in **Settings → Pages**: set **Source** to **GitHub Actions**
and **Custom domain** to `rishabhrao.com`. The domain lives in that setting,
not in a file, so a deploy can't drop it.

## The link-preview picture

`public/og.png` is a 1200×630 screenshot of the card. If the card changes, take
a new one (with JavaScript off, so the "Right now" line shows its default).
