# Kyber

A CyberChef-inspired encoding, cipher, and forensics toolkit that runs entirely in the browser. No server required — no data leaves your device.

---

## Features

- **Operations panel** — 50+ encoding, cipher, hash, string, and conversion operations
- **Recipe system** — chain multiple operations, export/import as JSON
- **CTF Mode** — auto-detects encoding/cipher type from unknown input
- **11 built-in themes** — Dark, Dracula, Nord, Tokyo Night, Gruvbox, Monokai, and more
- **Settings panel** — live theme switching, accent color override, font size, font family, IO layout
- **Mobile-optimized** — bottom nav bar, touch-friendly targets, responsive layout
- **Keyboard shortcuts** — `Ctrl+Enter` bake, `Ctrl+F` search, `Esc` close modals

---

## Deploy to GitHub Pages

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in.
2. Click **New repository**.
3. Name it `kyber` (or `<your-username>.github.io` if you want it at the root of your Pages).
4. Set visibility to **Public**.
5. Do **not** initialize with a README (you already have one).
6. Click **Create repository**.

### Step 2 — Push your files

Open a terminal in the project folder and run:

```bash
git init
git add index.html README.md
git commit -m "Initial Kyber release"
git branch -M main
git remote add origin https://github.com/<your-username>/kyber.git
git push -u origin main
```

Replace `<your-username>` with your actual GitHub username.

### Step 3 — Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**.

GitHub will build the site. After ~60 seconds a banner appears:

> Your site is live at `https://<your-username>.github.io/kyber/`

### Step 4 — Access your site

Navigate to:

```
https://<your-username>.github.io/kyber/
```

If you named the repo `<your-username>.github.io` instead, the URL is simply:

```
https://<your-username>.github.io/
```

---

## Updating the site

After editing `index.html` locally:

```bash
git add index.html
git commit -m "Update: describe your change"
git push
```

GitHub Pages rebuilds automatically within ~30 seconds.

---

## Run locally (development)

```bash
node server.js
# or specify a port:
node server.js 8080
```

Then open `http://localhost:3000` in your browser.

---

## Customisation

All styles and logic live in `index.html` (single-file app).

| What | Where in the file |
|---|---|
| Add a new theme | `THEMES` object in `<script>`, plus a `[data-theme="your-id"]` CSS block |
| Add an operation | `defOp('Category', 'Name', fn, args?)` call |
| Change default theme | Modify `theme: 'nord'` in the `SETTINGS` object |
| Change default font size | Modify `fontSize: 13` in the `SETTINGS` object |

Settings chosen by the user are persisted to `localStorage` automatically.

---

## Privacy

Kyber is a static single-file app. It makes zero network requests after the initial page load (only Google Fonts is fetched). All operations run locally in your browser. Nothing is sent to any server.

---

## License

MIT — do whatever you want with it.
