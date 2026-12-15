# Snehal — Portfolio

My personal portfolio: a plain HTML/CSS/JavaScript site with a Three.js 3D hero, project filters, a showreel video, 3D tilt cards and scroll animations. It works on phones, tablets and desktops, and there is no build step.

## Choosing a design

The site ships with **7 designs**. The small "Design 1–7" bar at the bottom of the page switches between them, and `?design=3` in the address opens one directly.

| # | Name | Look |
|---|------|------|
| 1 | Bento Light | off-white cards, indigo and lime, has a dark mode |
| 2 | Midnight Neon | dark navy, glass cards, violet-to-cyan glow |
| 3 | Editorial | warm paper, serif headlines, thin rules |
| 4 | Neo-Brutalist | thick black borders, hard shadows, loud colours |
| 5 | Terminal | green on black, monospace, code-window cards |
| 6 | Pastel Glass | soft gradients, frosted glass, rounded |
| 7 | Swiss Minimal | white, black and one red, big type on a grid |

**Before going live, lock in one design:**

1. In `index.html`, find the small script near the top that sets `data-design` and change `var d = q || localStorage.getItem("design") || "1";` to your number, for example `var d = "3";`.
2. Delete the `<div class="picker" ...>` block near the bottom of `index.html`.

## Files

```
index.html               the page
404.html                 "page not found" page
netlify.toml             Netlify settings (no build needed)
css/style.css            base styles (design 1)
css/designs.css          designs 2–7, gallery, showreel, design picker
js/main.js               theme switch, filters, tilt, menu, gallery, design picker
js/scene.js              3D hero scene (Three.js, loaded from a CDN)
assets/favicon.svg       browser tab icon
assets/og-image.jpg      preview image when the link is shared
assets/Snehal-Modi-Resume.pdf
assets/projects/*.jpg    project screenshots
assets/video/showreel.mp4          34-second showreel
assets/video/luminary-motion.mp4   clip used in the Luminary gallery
```

## Test it on your computer

Open a terminal in this folder and run:

```
python -m http.server 8000
```

Then open http://localhost:8000. Double-clicking `index.html` also works, but the 3D scene only loads through a server.

## 1. Put it on GitHub

1. On github.com click **New repository** and name it, e.g. `portfolio`. Make it **Public** and don't add a README.
2. On the empty repo page, click **uploading an existing file**.
3. Drag **everything inside this folder** (index.html, 404.html, netlify.toml, README.md, and the css, js and assets folders) into the box. Don't drag the folder itself.
4. Click **Commit changes**.

Or, with Git installed:

```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Snehal-Modi/portfolio.git
git push -u origin main
```

## 2. Publish it on Netlify

1. Sign in at app.netlify.com with GitHub.
2. **Add new site → Import an existing project → GitHub**, then pick the `portfolio` repo.
3. Leave the build command empty and set the publish directory to `.`. `netlify.toml` already sets this.
4. Click **Deploy**. You get a link like `something.netlify.app`. Change it under **Site configuration → Change site name**.

Every time you push to GitHub, Netlify updates the site automatically.

## 3. Use your own domain

1. Buy a domain (GoDaddy, Hostinger, Namecheap, Cloudflare and so on), e.g. `snehalmodi.com` or `snehalmodi.in`.
2. In Netlify go to **Domain management → Add a domain**, and type your domain.
3. Netlify shows the DNS records to add. In your domain provider's DNS settings, either:
   - change the **nameservers** to the 4 Netlify nameservers it shows (easiest), or
   - add an **A record** for `@` pointing to Netlify's load balancer IP (`75.2.60.5`), plus a **CNAME** for `www` pointing to `yoursite.netlify.app`.
4. Wait for DNS to update (minutes to a few hours). Netlify then turns on **free HTTPS** by itself.

After the domain works, change the preview image line in `index.html` to the full address so it shows on WhatsApp and LinkedIn:
`<meta property="og:image" content="https://yourdomain.com/assets/og-image.jpg">`

## Updating it

- **New project:** copy one `<article class="proj ...">` block in `index.html`, change the text, link and image, and put a 1200×750 screenshot in `assets/projects/`.
- **New résumé:** replace `assets/Snehal-Modi-Resume.pdf` and keep the same file name.
- **Colours:** change the variables at the top of `css/style.css` (`--accent`, `--lime`, `--bg`). Each project card takes its own colour from `style="--hue:#..."` in `index.html`.

## 10 layout demos

`demos/index.html` is a picker for 10 complete, structurally different versions of the portfolio (`demos/01-bento.html` … `demos/10-landing.html`). Each file is a standalone page that only needs the `demos/img/` and `assets/` folders. To go live with one, copy that file to the site root as `index.html`, change `img/` to `demos/img/` and `../assets/` to `assets/` inside it, then delete the demos you don't need.
