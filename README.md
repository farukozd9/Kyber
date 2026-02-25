# Kyber

**A fast, private, browser-based toolkit for encoding, decoding, ciphers, and hashing.**

Inspired by CyberChef — built to run entirely in your browser with no account, no install, and no data leaving your device. Useful for CTF challenges, security research, and general text transformation.

> **Live demo:** [farukozd9.github.io/Kyber](https://farukozd9.github.io/Kyber)

---

## What can you do with it?

- **Encode / decode** — Base64, Base32, URL, HTML entities, Hex, Binary, Morse code, and more
- **Ciphers** — Caesar, ROT13, Vigenère, Atbash, XOR, Bacon, Playfair, and others
- **Hashing** — MD5, SHA-1, SHA-256, SHA-512, CRC32
- **String tools** — reverse, case conversion, trim, count, extract patterns
- **Number bases** — convert between decimal, hex, octal, binary
- **Chain operations** — stack multiple steps into a recipe and run them in sequence
- **CTF Mode** — paste unknown input and auto-detect the likely encoding or cipher
- **Import / export recipes** — save and share your operation chains as JSON

---

## How it works

1. **Paste or type** your input on the right
2. **Pick an operation** from the left panel (search by name)
3. **Click Bake** (or press `Ctrl+Enter`) — the result appears instantly
4. **Stack more steps** in the Recipe panel to chain operations together

That's it. No sign-up, no upload, no tracking.

---

## Features

| Feature | Details |
|---|---|
| 50+ operations | Encoding, ciphers, hashing, string tools, conversions |
| Recipe system | Chain operations, export/import as JSON |
| CTF Mode | Auto-detects encoding/cipher from unknown input |
| 11 themes | Dark, Dracula, Nord, Tokyo Night, Gruvbox, Monokai, and more |
| Fully customisable | Accent colour, font size, font family, layout |
| Mobile-friendly | Bottom nav, touch targets, responsive layout |
| Keyboard shortcuts | `Ctrl+Enter` bake · `Ctrl+F` search · `Esc` close modals |
| 100% offline | Works without internet after first load |

---

## Privacy

Kyber is a **static single-file app** — one `index.html`, no backend, no database.

- Zero network requests after the initial page load (except Google Fonts)
- All operations run locally in your browser
- Nothing is ever sent to any server

---

## Run locally

```bash
git clone https://github.com/farukozd9/Kyber.git
cd Kyber
node server.js
# open http://localhost:3000
```

Or just open `index.html` directly in your browser — no server needed.

---

## Deploy your own copy to GitHub Pages

1. Fork this repository
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Click **Save** — your copy will be live at `https://<your-username>.github.io/Kyber/`

---

## Customisation

Everything lives in `index.html` (single-file app).

| What to change | Where |
|---|---|
| Add a new operation | `defOp('Category', 'Name', fn, args?)` in `<script>` |
| Add a new theme | `THEMES` object + `[data-theme="your-id"]` CSS block |
| Change default theme | `theme: 'nord'` in the `SETTINGS` object |

---

## License

MIT — free to use, modify, and share.
