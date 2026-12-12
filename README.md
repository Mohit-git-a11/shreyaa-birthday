# Shreyaa — A Little World Made With Love 🧸

A personalised birthday surprise for Shreyaa, from Mohit. This project keeps the original Claude-generated plain HTML/CSS/JavaScript architecture; no build step or paid service is required.

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Personalise the website

Edit `js/config.js` to update the birthday greeting, teddy phrases, photo captions, love letter, secret message, finale text, candle count, and music volume. The 20 supplied photographs are included as optimised `assets/photos/photo-XX.jpg` files. Untouched uploaded originals are preserved in `assets/photos/originals/`.

The photo experience includes a scrapbook-style gallery, a full-screen viewer with previous/next controls (keyboard arrows and mobile swipe supported), and the integrated “Our Little Journey” timeline. Captions are intentionally general and do not assert specific dates or events.

## Deploy with GitHub Pages

1. Create a new GitHub repository for this birthday site.
2. Upload the **contents of this folder** (including `.github`, `.nojekyll`, `index.html`, `css`, `js`, and `assets`) to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for the “Deploy to GitHub Pages” workflow to finish successfully.
6. Open **Settings → Pages** to copy the published URL. It will usually look like `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
7. Share that link with Shreyaa.

The existing `.github/workflows/pages.yml` workflow is retained. No repository secrets or third-party services are required.

## Features retained

- Birthday welcome and reveal transition
- Animated interactive teddy bear poses and reactions
- Birthday bunting, balloons, confetti, and candle cake
- Music-box soundtrack generated in-browser, started only after the visitor taps the surprise button, with play/pause and volume controls
- Scrapbook photo gallery, accessible photo viewer, and relationship-style timeline
- Animated envelope and personalised love letter
- Secret message surprise and birthday finale
- Responsive layout, keyboard support, and reduced-motion accommodations

## Project files

- `index.html` — six-screen experience and photo viewer
- `css/styles.css` — design, responsive layout, and animations
- `js/config.js` — personal content and photo captions
- `js/art.js` — teddy, cake, bunting, and balloon artwork
- `js/music.js` — original Web Audio music-box composition
- `js/main.js` — interactions, gallery, timeline, lightbox, letter, and candles
- `assets/photos/` — optimised display photographs
- `assets/photos/originals/` — original uploaded photo files, unchanged
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow
