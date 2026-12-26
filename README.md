# Surya Prakash Maurya — Portfolio Website

A high-craft, zero-dependency static portfolio showcasing **Games Development**, **Web + AI Engineering**, and **Apps & Emerging Technology**. Built with semantic HTML5, modern Vanilla CSS (Obsidian Dark & Alabaster Light themes), Vanilla JavaScript, and a real-time procedural canvas study — ready to deploy **100% free** with zero build steps.

---

## Folder Structure

```text
surya-portfolio/
├── index.html                    # Main page & SEO metadata
├── styles.css                    # Design system, themes & responsive layout
├── script.js                     # Interactivity, case studies & Solar Vector Field canvas
├── assets/                       # Optimized artwork (630 KB total)
│   ├── hero.jpg
│   ├── game-dev.jpg
│   ├── web-ai.jpg
│   ├── app-tech.jpg
│   └── spatial-lab.jpg
├── .github/workflows/deploy.yml  # Automatic GitHub Pages deployment
├── netlify.toml                  # Netlify headers & publish config
└── .nojekyll                     # Clean static serving on GitHub Pages
```

---

## Quick Customization Checklist

1. **Email & Social Handles** — Update `surya@example.com`, `github.com/your-handle`, and `linkedin.com/in/your-handle` inside `index.html`.
2. **Projects & Case Studies** — Edit the `PROJECTS` array near the top of `script.js` to replace representative showcase projects with your own live links, GitHub repos, metrics, and screenshots.
3. **Contact Form Email Delivery (Free)** — Static sites don't have a built-in mail server. Create a free endpoint on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and add `fetch(endpoint, { method: 'POST', body: new FormData(form) })` inside the submit handler in `script.js`.

---

## Free Hosting Options ($0/month)

Because this portfolio has **no build step or server requirement**, any of these platforms can host it permanently for free with automatic HTTPS and global CDN caching:

### Option 1: GitHub Pages (Included Workflow)
1. Create a public GitHub repository named `surya-portfolio` (or `<your-username>.github.io` for a root personal URL).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` publishes automatically on every push.

### Option 2: Cloudflare Pages (Fastest Global CDN)
1. Push to GitHub, open the Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your repo, leave **Build command** empty, and set **Output directory** to `/`.
3. Deploy — includes unlimited bandwidth on the free tier.

### Option 3: Netlify (Drag & Drop in 10 Seconds)
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the `surya-portfolio` folder into the browser window — done! (`netlify.toml` is preconfigured.)

### Option 4: Vercel
1. Run `npx vercel` inside `surya-portfolio` or import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Framework Preset: **Other** · Output Directory: `.`.

---

## Local Preview

Open `index.html` directly, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
