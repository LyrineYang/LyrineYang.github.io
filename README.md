# Junqi Yang — Personal Homepage & Blog (`LyrineYang.github.io`)

Warm-paper academic homepage and modular blog system with an integrated sub-site for `aitube` (`/aitube/`). Zero build step required — ready for GitHub Pages (branch `main`, root `/`) or Vercel.

## Structure

```text
LyrineYang.github.io/
├── index.html               # Personal homepage entry
├── blog/
│   ├── index.html           # Blog list & Markdown/app reader
│   └── posts/               # Markdown blog posts (`.md` / `.en.md` / `.zh.md`)
├── aitube/                  # Self-contained aitube static app (`/aitube/`)
├── styles/
│   ├── tokens.css           # Palette, typography & spacing tokens
│   └── main.css             # Shared layout, hero, cards, blog prose & responsive styles
├── src/
│   ├── data/profile.js      # EN/ZH homepage content & verified links
│   ├── data/posts.js        # Blog registry (Markdown articles, apps & external posts)
│   ├── icons.js             # Inline Lucide-style SVG icons
│   ├── layout.js            # Shared sticky header & footer
│   ├── markdown.js          # Zero-dependency Markdown-to-HTML renderer
│   ├── render.js / main.js  # Homepage view & controller
│   └── blog-render.js / blog-main.js # Blog list, filter/search & reader view
└── assets/
    ├── avatar.jpg           # Portrait
    ├── favicon.svg          # Monogram favicon
    └── cv/                  # EN/ZH one-page CV PDFs
```

## Adding New Blog Posts

1. Place a Markdown file under `blog/posts/<slug>.md` (or bilingual `posts/<slug>.en.md` and `posts/<slug>.zh.md`).
2. Add an entry in `src/data/posts.js` with `kind: "article"` (or `kind: "app"` / `kind: "external"`).

## Local Preview

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

- Homepage: `http://127.0.0.1:8767/`
- Blog: `http://127.0.0.1:8767/blog/`
- aitube: `http://127.0.0.1:8767/aitube/`

## Publishing Note (GitHub Pages)

Previously GitHub Pages served `main:/docs`. Before pushing this refactored version live, switch **Settings → Pages → Source** to `main` / `/ (root)` (and make the repository public if you want `https://lyrineyang.github.io/` publicly accessible).
