# Publishing NeuroMetro

Everything is committed and bundled. Follow either path below.

---

## Option A — Clone from bundle, then push to GitHub + Vercel (recommended)

Run these commands from **your own terminal** (not inside Cowork):

### 1. Clone from the bundle
```bash
# Put it wherever you like — Desktop, Projects, etc.
git clone neurometro.bundle neurometro
cd neurometro
```

### 2. Create the GitHub repo
If you don't have GitHub CLI:
- Go to https://github.com/new
- Name it `neurometro` (private or public — your call)
- Don't add a README/license (the repo is already populated)
- Copy the HTTPS URL (e.g. `https://github.com/yourusername/neurometro.git`)

If you have GitHub CLI (`gh`):
```bash
gh repo create neurometro --public --source=. --remote=origin --push
# Done! Skip steps 3 & 4.
```

### 3. Add the remote and push
```bash
git remote add origin https://github.com/yourusername/neurometro.git
git push -u origin main
```

### 4. Deploy to Vercel (free, instant)

**Option 4a — Vercel dashboard (no CLI needed):**
1. Go to https://vercel.com/new
2. Click "Import Git Repository" → connect GitHub → select `neurometro`
3. Leave all settings at their defaults (Vite is auto-detected)
4. Click Deploy → get your URL in ~30 seconds

**Option 4b — Vercel CLI:**
```bash
npm i -g vercel
vercel --prod
# Follow the prompts: link to existing team, name the project "neurometro"
```

---

## Option B — Deploy directly from this folder (no GitHub needed)

If you just want the live URL without a GitHub repo:

```bash
cd /path/to/neurometro   # wherever the project folder is
npm install
npm i -g vercel
vercel --prod
```

Vercel will build it and give you a URL like `neurometro.vercel.app`.

---

## GitHub Pages alternative

If you prefer GitHub Pages over Vercel, add this to `vite.config.js` first:

```js
export default defineConfig({
  plugins: [react()],
  base: '/neurometro/',   // ← add this line (must match repo name)
  // ...
})
```

Then:
```bash
npm run build
# Upload the dist/ folder to GitHub Pages,
# or use the gh-pages npm package:
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## What Vercel does automatically

- Detects Vite, runs `npm run build`, serves `dist/`
- Gives you HTTPS, a CDN, and a custom domain if you want one
- Redeploys on every `git push` to `main`
- Free tier is more than enough for a study app

---

The bundle file (`neurometro.bundle`) is only needed once — you can delete it after cloning.
