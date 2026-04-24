# Free Deployment Guide for MomentsByYou

This project is a static website (`index.html`, `styles.css`, `script.js`), so you can host it for free on several providers.

## Option 1: Netlify (easiest)
1. Push this repo to GitHub.
2. Go to https://app.netlify.com and click **Add new site** → **Import an existing project**.
3. Connect GitHub and select this repository.
4. Build settings:
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.`
5. Click **Deploy site**.
6. Netlify gives a free URL (like `your-site.netlify.app`).
7. (Optional) Add custom domain from **Domain settings**.

## Option 2: Vercel
1. Push repo to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Other**.
4. Build settings:
   - **Build command:** *(empty)*
   - **Output directory:** `.`
5. Click **Deploy**.

## Option 3: GitHub Pages
1. Push repo to GitHub.
2. In repo settings, open **Pages**.
3. Under **Build and deployment**, select:
   - **Source:** Deploy from a branch
   - **Branch:** `main` (or your default branch) and `/ (root)`
4. Save. Wait 1–3 minutes.
5. Site will be available at:
   - `https://<your-github-username>.github.io/<repo-name>/`

## Pre-deploy checklist
- Verify all links are relative and working.
- Ensure `index.html` is at the project root.
- Confirm `styles.css` and `script.js` are in the same root folder as `index.html`.

