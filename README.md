# Lizzie's Headspace — how to update this site

This is a plain HTML website. There's nothing to install and no build step: you edit
text files, save, and upload. Any text editor works, but **[VS Code](https://code.visualstudio.com/)**
is the easiest (free, colours the code so mistakes stand out).

---

## What's in here

```
website/
├── index.html          ← the landing page (3 collage sections)
├── projects.html       ← Projects list   ┐
├── industry.html       ← Industry list   │ these build their cards
├── experience.html     ← Experience list │ automatically from entries.js
├── journal.html        ← Journal list    ┘
├── contact.html        ← Contact links
├── 404.html            ← "page not found"
├── posts/              ← one file per project / post / experience
│   └── TEMPLATE.html   ← copy this to make a new one
└── assets/
    ├── graphics/       ← ★ YOUR DESIGNED GRAPHICS (logo, backgrounds, page art, icons)
    ├── images/         ← photos, card pictures and cover pictures per page
    ├── fonts/          ← font files (Mieszkanie9, Alte Haas Grotesk)
    ├── css/style.css   ← layout, spacing, fallback colours
    ├── js/entries.js   ← ★ THE LIST of everything on the site
    ├── js/home-layout.js ← landing page positions (written by arrange mode)
    ├── js/site.js      ← menu + footer + background settings
    └── files/          ← résumé PDF etc.
```

The site is a plain **wireframe**: layout and text only. Every grey dashed box is a
**placeholder** for a graphic you design. Each box shows the file name it's waiting for.

**The two files you'll touch most:** `posts/TEMPLATE.html` (to copy) and `assets/js/entries.js`.

---

## Add a new project, post or experience (the main thing)

1. **Make the page.** In `posts/`, copy `TEMPLATE.html` and rename the copy,
   e.g. `posts/linocut-prints.html` (lowercase, dashes, no spaces).
2. **Write it.** Open your copy and change everything marked `EDIT`. Delete the
   example sections you don't need (a heading, list, quote, picture grid, video…).
   Set `data-page="..."` and the back link to the right section.
3. **Add the card.** Open `assets/js/entries.js`, copy any `{ ... },` block, paste it
   at the **top** of the list, and fill it in:

   ```js
   {
     title: 'Linocut prints',
     section: 'experience',              // projects | industry | experience | journal
     link: 'posts/linocut-prints.html',
     date: '2026',
     summary: 'Carving, inking and printing my own designs.',
     tags: ['Printmaking', 'Illustration'],
     image: '',      // '' = automatically uses assets/images/linocut-prints-card.png
     imageAlt: 'A stack of linocut prints'
   },
   ```

4. Save, open the page in your browser to check, then upload (see below).

That's it. The card shows up on the right section page, on the About page's
"Latest" row (if it's near the top), and under "More to explore" on related posts.

**A journal post is exactly the same** — just use `section: 'journal'`.

### Common slip-ups in `entries.js`
- Every block needs a comma after its closing `}`.
- Text goes inside `'single quotes'`. For an apostrophe inside, use a curly one (`’`)
  or write `\'`, e.g. `'I\'m'`.
- If **all** cards disappear, there's a typo in `entries.js`. In the browser press
  `F12` → **Console** and it will name the line.

---

## Graphics (your Illustrator work)

**You never have to edit code to add a graphic.** Export it with the right name, drop it
in the right folder, and it replaces the placeholder. The extension can be `.png`, `.svg`,
`.jpg`, `.webp` or `.gif`: the site finds whichever one exists. Sizes are suggestions:
everything scales to fit, so just keep the same proportions.

| Where it shows | File (in `assets/`) | Suggested size |
|---|---|---|
| Logo in the menu bar | `graphics/logo` | 360 × 96 (shows 180 px wide) |
| Background of the whole site | `graphics/background` | 1920 × 1080 |
| Background of the menu bar | `graphics/header-bg` | 1920 × 100 |
| Background of the footer | `graphics/footer-bg` | 1920 × 300 |
| Frame behind **every** card (stretched to fit) | `graphics/card-frame` | 600 × 900 |
| Top-of-page art | `graphics/hero-projects`, `hero-industry`, `hero-experience`, `hero-journal`, `hero-contact`, `hero-404` | 1200 × 900 |
| Contact icons | `graphics/icons/email`, `linkedin`, `instagram`, `resume` | 200 × 200 |
| Side-quest icons | `graphics/quests/sewing`, `martial-arts`, `dance`, `linocut`, `video-editing`, `cosplay`, `modelling`, `band`, `event-marketing`, `haircuts` | 200 × 200 |
| Each card's picture | `images/<page-name>-card`, e.g. `images/charm-to-table-card` | 800 × 600 |
| Each post's cover | `images/<page-name>-cover`, e.g. `images/charm-to-table-cover` | 1600 × 800 |
| Landing page graphics | see **The landing page** below | |
| Browser-tab icon | `images/favicon.svg` (replace the file) | square |

**Backgrounds of the other pages.** `graphics/background` is used on every page (all the
list pages and every post). It stays still while the page scrolls and fills the window, so
draw it at screen shape, **16:9**, and keep the middle calm: text sits straight on top of
it. (On the landing page, `intro-bg` covers it.)

To give **one page its own background** instead, add `data-bg-page="..."` to that page's
`<body ...>` line, pointing at the file without its extension. For example in
`posts/charm-to-table.html`:

```html
<body data-page="projects" data-bg-page="assets/graphics/backgrounds/charm-to-table">
```

then save `charm-to-table.png` in a new folder `assets/graphics/backgrounds/`. (The path
always starts at `assets/`, even in the `posts/` folder.) If that file is missing, the page
falls back to the site-wide background.

Tips:
- Use **PNG** or **SVG** for anything with transparency (logos, icons, doodles), and **JPG**
  for photos and big backgrounds. Keep each file under ~500 KB if you can
  ([squoosh.app](https://squoosh.app) shrinks them).
- **WebP** is best for big textured or grainy art, with or without transparency: it's
  many times smaller than PNG and looks the same. In squoosh.app, pick "WebP", quality ~85.
  Most landing graphics are already `.webp`.
- Don't make files much bigger than they show on screen: about **1400 px** wide for
  bubbles and notes, **2560 px** for full-window backgrounds, **1500 px** for photos.
- If a `.png` and a `.webp` with the same name both exist, the `.png` is used. So when you
  replace a graphic, delete the old file.
- File names are **lowercase, dashes, no spaces**: GitHub treats `Logo.PNG` and `logo.png` as different files.
- **Want a graphic somewhere new?** Paste this anywhere in a page and change the name:
  `<div class="slot" data-graphic="assets/graphics/my-doodle" data-label="Doodle" data-size="400 × 400"></div>`
- **Photos inside a post's text** use normal image tags (see `TEMPLATE.html`). From a page in
  `posts/` the path starts with `../`, e.g. `../assets/images/photo.jpg`.
- Want to design the headings as images too? Replace e.g. `<h1>Things I’ve made</h1>` with a slot,
  and keep the words in `data-alt` so search engines and screen readers still get them.

---

## The landing page

`index.html` is three free-form "collage" sections stacked top to bottom: **intro**,
**work** (the bubbles) and **about**. Each section holds items: graphics, photos, and text
boxes that can sit on top of a graphic, like the bubbles and the intro note.

**Graphics:** drop files into `assets/graphics/home/`:

| Item | File name | Suggested size |
|---|---|---|
| Landing page background | `intro-bg` | 1920 × 1080 (see below) |
| Big intro artwork (animated) | `intro-art-1`, `intro-art-2`, `intro-art-3` … | 1200 × 1200 each |
| Paper behind the intro text | `intro-note` | 800 × 900 |
| Paper behind the About text | `about-note` | 900 × 2100 (stretches to fit the text) |
| Speech bubbles behind each project's text | `bubble-1`, `bubble-2`, `bubble-3` | 900 × 550 |
| Photos | `photo-1` … `photo-7` | see the grey boxes |

Use transparent PNG or SVG for shapes like the bubbles, so the background shows around them.
Text boxes stretch their background graphic to fill the box, so draw it at roughly the
box's proportions.

**The landing page background** (`intro-bg`) fills the window and **stays still** while
everything on the landing page scrolls over it, all the way down. Draw it at **screen shape,
16:9 (1920 × 1080)**, and keep the important parts away from the top edge, which sits under
the menu bar. That's switched on by `data-bg-fixed` in the intro's `<section ...>` line in
`index.html`; delete it to make the background scroll away with the intro instead.

**Giving a later section its own background** (covering the still one in that section only):
add `data-bg="assets/graphics/home/work-bg"` to that section's `<section ...>` line, then drop
`work-bg.png` into `assets/graphics/home/`. It stretches edge to edge and scrolls with the
section, so draw it at the section's shape: **100 : h**, where h is the section's `"h"` in
`home-layout.js` (e.g. `"h": 46` → 1920 × 883).

### Animated graphics (flipbook)

The **intro artwork** flips between frames, like a flipbook:

1. Export each frame as its own file, numbered from 1, into `assets/graphics/home/`:
   `intro-art-1.png`, `intro-art-2.png`, `intro-art-3.png` (as many as you like, up to 30).
   Keep every frame the same size so nothing jumps.
2. That's it: it plays automatically, one frame per second, and loops.

- **Speed:** in `index.html`, change `data-fps="1"` on the intro artwork. `2` = twice a
  second, `0.5` = every two seconds.
- **Not animated after all?** Delete the numbered frames and save a single `intro-art.png`.
- **Animate any other graphic:** add `data-frames="auto" data-fps="1"` to its slot, e.g.
  `<div class="slot" data-graphic="assets/graphics/home/photo-2" data-frames="auto" data-fps="1" ...>`,
  then save `photo-2-1.png`, `photo-2-2.png`, … The frames must be numbered with no gaps:
  if `-2` is missing, it stops at `-1`.
- Visitors who've turned on "reduce motion" in their computer settings see only the first
  frame. If the animation doesn't play on **your** computer, check that setting: on Windows
  it's Settings → Accessibility → Visual effects → **Animation effects**.
- An animated GIF or WebP saved as a single `intro-art.gif` / `intro-art.webp` also works.

**Text and links:** edit them in `index.html`. Each bubble's `href="..."` is the page it opens.

### Arrange mode: drag things into place

1. Open the landing page with **`?arrange`** on the end of the address:
   `index.html?arrange` on your computer, or `https://YOUR-SITE/?arrange` online.
2. A toolbar appears. **Drag** anything to move it, use the **square handle** to resize
   (Shift keeps the shape), and the **round handle** to rotate (Shift snaps to 15°).
   Arrow keys nudge, `[` `]` change which item is on top, `+` `−` change text size.
   Drag the **blue bar at the bottom of a section** to make it taller or shorter.
3. Press **Copy layout**, open `assets/js/home-layout.js`, select all (`Ctrl + A`),
   paste (`Ctrl + V`) and save. That's what makes it permanent, so upload that file to
   GitHub too.

While you work, changes are remembered in your browser even if you close the tab.
**Discard changes** goes back to whatever is saved in `home-layout.js`. Visitors never
see arrange mode or your unsaved changes.

Arrange on a wide window. On phones (narrower than 900 px) the collage automatically
becomes a single column in the order things appear in `index.html`, slightly zig-zagged.
To hide something on phones, add `data-mobile="hide"` to its item.

**Music player:** the SoundCloud player is the `music` item at the bottom of the About
section in `index.html`. Move and resize it in arrange mode like anything else. To change the
song, copy the new `src="..."` address from SoundCloud (Share → Embed) over the old one, and
update the credit line under it. A Spotify embed works the same way: swap the whole
`<iframe ...></iframe>` for Spotify's.

**Sliding out while scrolling:** add `data-exit="left"` or `data-exit="right"` to an item's
first line (like `data-id`), and it slides out of that side of the window as you scroll
past its section. The intro artwork and note already have it. To change how quickly it
goes, add `data-exit-by="60"`: the number is how far down the section (in %) you've
scrolled when it's fully gone, so smaller = faster. It's switched off on phones and in
arrange mode.

**Adding an item:** copy any `<div class="item" ...>` block inside a section in
`index.html`, give it a new `data-id` (e.g. `photo-8`) and a new graphic name. It shows up
in the top-left corner of its section with an orange outline in arrange mode. Drag it into
place and copy the layout. **Removing one:** delete its block.

---

## Fonts

- **Headings, menu and buttons: Mieszkanie9.** The file is already in place at
  `assets/fonts/mieszkanie9.otf`.
- **Body text: Alte Haas Grotesk.** The file is at `assets/fonts/altehaasgrotesk-regular.ttf`.
  If it ever fails to load, Helvetica (or Arial on Windows) shows instead.
- **Letter spacing of body text:** `--tracking-body` near the top of `assets/css/style.css`.
  `0` is the font's normal spacing; minus numbers are tighter. It's set to `-0.02em`
  (about -20 tracking in Illustrator). Headings and the menu aren't affected.

**Switching to a different font:**

1. Put the file in `assets/fonts/` (`.woff2` is best; `.otf` or `.ttf` also work).
2. In `assets/css/style.css`, copy one of the `@font-face { ... }` blocks, change the name in
   quotes and the file names.
3. In the same file, put that name first in `--font-body` (body text) or `--font-heading`.

Only use fonts whose licence allows website use: everything in this folder is public on GitHub.

---

## Other quick edits

| I want to… | Where |
|---|---|
| Change landing page text | `index.html`: edit the words between the tags |
| Add a side quest | `experience.html` — copy one `<li>…</li>` |
| Fill in my email / socials | `contact.html` **and** the `footer` section at the top of `assets/js/site.js` |
| Add my résumé | Put it at `assets/files/resume.pdf`, then un-comment the card in `contact.html` |
| Hide something without deleting | add `hidden: true,` to its block in `entries.js` |
| Add a whole new menu page | copy `journal.html` (or `contact.html`), rename it, then add a line to `nav` in `assets/js/site.js` |
| Change fallback colours, spacing, corner rounding | the variables at the top of `assets/css/style.css` |
| Move or rename a background file | `backgrounds` in `assets/js/site.js` |
| Rename the site | `name:` in `assets/js/site.js`, plus the `<title>` lines in each page |

---

## Preview on your computer

Double-click `index.html` to open it in your browser. Graphics you drop in show up as soon as
you refresh (`F5`).

Chrome and Edge refuse to load font files from a double-clicked page, so you may see the
stand-in fonts locally even though your fonts work fine once the site is on GitHub. To
see the real fonts locally, open a terminal in the `website` folder, run
`python -m http.server`, and visit http://localhost:8000.

---

## Put it online with GitHub Pages (one-time setup)

1. Sign in at [github.com](https://github.com) and click **New repository**.
   - Name it `YOUR-USERNAME.github.io` to get the address `https://YOUR-USERNAME.github.io`,
     or any name (e.g. `portfolio`) for `https://YOUR-USERNAME.github.io/portfolio`.
   - Set it to **Public**, then **Create repository**.
2. Click **uploading an existing file**, and drag in **everything inside this `website`
   folder** (not the folder itself — `index.html` must sit at the top level).
   Include the hidden `.nojekyll` file if your computer shows it; it's harmless if missed.
   Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, **Save**.
4. Wait a minute or two and your site's address appears at the top of that page.

### Updating later
- **Small text change:** open the file on github.com, click the ✏️ pencil, edit, **Commit changes**.
- **New pages / pictures:** **Add file → Upload files**, drag them in (into the right folder —
  click into `posts/` or `assets/images/` first), **Commit changes**.
- Changes go live in about a minute. If you don't see them, hard-refresh with `Ctrl + F5`.

### What GitHub Pages can and can't do
GitHub Pages only serves **static files**, which is exactly what this site is. Keep in mind:
- **No server code**: no PHP, databases, logins or a built-in contact form. (If you ever want
  a form, a free service like Formspree or Tally can be embedded.)
- **File size**: uploading through the website caps each file at **25 MB**; GitHub's hard limit
  is 100 MB per file, and the whole site should stay under 1 GB. Put long videos on YouTube or
  Vimeo and embed them (see the video block in `TEMPLATE.html`) rather than uploading them.
- **Exact file names**: `Photo.JPG` and `photo.jpg` are different files online, even though
  Windows treats them as the same. Lowercase everything.
- **Public**: on a free account the repository (and so every file in it) is public.

*(Optional, nicer long-term: install [GitHub Desktop](https://desktop.github.com/), "clone" the repo
to your computer, edit files there, then press **Commit** and **Push**.)*
