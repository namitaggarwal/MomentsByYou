# MomentsByYou

A modern, responsive static landing page for **MomentsByYou** (custom photo frames).

## Project structure
- `index.html` — main page markup
- `styles.css` — page styling and responsive breakpoints
- `script.js` — small client-side behavior (footer year)
- `DEPLOYMENT.md` — free hosting instructions

## Run locally
Because this is a static site, you can open `index.html` directly in your browser.

For a local server (recommended), run:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Customize branding/content
Update text, pricing, and section content in `index.html`.

Primary style tokens (colors, radius, etc.) are defined at the top of `styles.css` under `:root`.

## Deployment
See full instructions in [`DEPLOYMENT.md`](./DEPLOYMENT.md) for free hosting on:
- Netlify
- Vercel
- GitHub Pages

## Notes
This project currently uses no build tools and no framework—just HTML/CSS/JS—so hosting is simple and low-cost.
