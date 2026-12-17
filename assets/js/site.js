/* ==========================================================================
   SITE.JS — builds the bits every page shares.

   - the header + menu          (edit SITE.nav to add a menu link)
   - the footer                 (edit SITE.footer)
   - background graphics        (edit SITE.backgrounds)
   - graphic slots: every element with data-graphic="..." loads that image,
     or shows a grey placeholder box with the file name it's waiting for
   - the cards on Projects / Industry / Experience / Journal / About,
     built from assets/js/entries.js

   You normally only touch the SITE settings block below.
   ========================================================================== */

const SITE = {
  name: "Lizzie's Headspace",

  // The menu. "page" must match data-page="..." on that page's <body>.
  nav: [
    { label: 'About',      href: 'index.html',      page: 'about' },
    { label: 'Projects',   href: 'projects.html',   page: 'projects' },
    { label: 'Industry',   href: 'industry.html',   page: 'industry' },
    { label: 'Experience', href: 'experience.html', page: 'experience' },
    { label: 'Journal',    href: 'journal.html',    page: 'journal' },
    { label: 'Contact',    href: 'contact.html',    page: 'contact' }
  ],

  footer: {
    note: 'Designed and built by Lissel.',
    // Leave href as '' to hide a link.
    links: [
      { label: 'Email',     href: '' },
      { label: 'LinkedIn',  href: '' },
      { label: 'Instagram', href: '' }
    ]
  },

  // Background graphics. Drop a file with this name into assets/graphics/
  // (.png, .jpg, .svg, .webp or .gif) and it's used automatically.
  backgrounds: {
    page:   'assets/graphics/background',   // behind the whole site
    header: 'assets/graphics/header-bg',    // behind the top menu bar
    footer: 'assets/graphics/footer-bg',    // behind the footer
    card:   'assets/graphics/card-frame'    // stretched behind every card
  },

  sectionLabels: {
    projects: 'Project',
    industry: 'Industry',
    experience: 'Experience',
    journal: 'Journal'
  }
};


/* ==========================================================================
   the machinery
   ========================================================================== */

(function () {
  // Pages inside posts/ set data-root="../" on <html> so paths still work.
  const ROOT = document.documentElement.getAttribute('data-root') || '';
  const PAGE = document.body.getAttribute('data-page') || '';
  const ENTRIES = Array.isArray(window.ENTRIES) ? window.ENTRIES : [];
  const EXTENSIONS = ['png', 'svg', 'jpg', 'jpeg', 'webp', 'gif'];

  const url = (path) => (!path || /^(https?:|mailto:|tel:|#|\/|data:)/.test(path)) ? path : ROOT + path;
  const hasExt = (path) => /\.[a-z0-9]{2,5}$/i.test(path);

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  // Try "path.png", "path.svg"... and resolve with the first one that loads.
  function findImage(path) {
    const candidates = hasExt(path) ? [path] : EXTENSIONS.map(ext => `${path}.${ext}`);
    return new Promise(resolve => {
      const tryNext = (i) => {
        if (i >= candidates.length) { resolve(null); return; }
        const img = new Image();
        img.onload = () => resolve(img.src);
        img.onerror = () => tryNext(i + 1);
        img.src = url(candidates[i]);
      };
      tryNext(0);
    });
  }

  /* ---- graphic slots ----
     <div class="slot" data-graphic="assets/graphics/logo"
          data-label="Logo" data-size="360 × 96" data-alt="..."></div>

     ANIMATED (flipbook) slots — add data-frames and data-fps:
     <div class="slot" data-graphic="assets/graphics/home/intro-art"
          data-frames="auto" data-fps="1"></div>
       data-frames : "auto" = use every frame it finds (intro-art-1, -2, -3 …)
                     or a number, e.g. "3", to use only the first 3
       data-fps    : frames per second (1 = a new frame every second,
                     2 = twice a second, 0.5 = every two seconds)
     If there are no numbered frames, a single intro-art.png etc. is used. */

  const MAX_FRAMES = 30;
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  function slotHTML(label, shown, size) {
    return `<span class="ph-label">${label || 'Graphic'}</span>` +
           `<span class="ph-file">${shown}</span>` +
           (size ? `<span class="ph-size">${size}</span>` : '');
  }

  // Find path-1, path-2, path-3 … in order, stopping at the first gap.
  async function findFrames(path, wanted) {
    const limit = wanted === 'auto' ? MAX_FRAMES : Math.min(MAX_FRAMES, parseInt(wanted, 10) || 0);
    const found = [];
    for (let i = 1; i <= limit; i++) {
      const src = await findImage(`${path}-${i}`);
      if (!src) break;
      found.push(src);
    }
    return found;
  }

  function showImage(slot, src) {
    const img = el('img');
    img.src = src;
    img.alt = slot.getAttribute('data-alt') || '';
    slot.replaceChildren(img);
    slot.classList.add('is-filled');
    slot.classList.remove('is-empty');
  }

  function showFrames(slot, frames) {
    const alt = slot.getAttribute('data-alt') || '';
    const imgs = frames.map((src, i) => {
      const img = el('img', 'frame' + (i === 0 ? ' is-current' : ''));
      img.src = src;
      img.alt = i === 0 ? alt : '';
      if (i > 0) img.setAttribute('aria-hidden', 'true');
      return img;
    });
    slot.replaceChildren(...imgs);
    slot.classList.add('is-filled', 'is-animated');
    slot.classList.remove('is-empty');

    const fps = parseFloat(slot.getAttribute('data-fps')) || 1;
    let current = 0;
    setInterval(() => {
      if (REDUCED_MOTION.matches) return;        // visitor has asked for less motion
      imgs[current].classList.remove('is-current');
      current = (current + 1) % imgs.length;
      imgs[current].classList.add('is-current');
    }, 1000 / fps);
  }

  function showPlaceholder(slot, shown) {
    const size = slot.getAttribute('data-size') || '';
    // give empty boxes the right shape, from data-size like "1600 × 600"
    const m = size.match(/(\d+)\s*[x×]\s*(\d+)/i);
    slot.innerHTML = slotHTML(slot.getAttribute('data-label'), shown, size);
    slot.classList.add('is-empty');
    if (m && !slot.style.aspectRatio) slot.style.aspectRatio = `${m[1]} / ${m[2]}`;
  }

  async function fillSlot(slot) {
    const path = slot.getAttribute('data-graphic');
    if (!path) return;
    const shown = hasExt(path) ? path : `${path}.png / .svg / .jpg`;
    const wanted = slot.getAttribute('data-frames');

    if (wanted && !hasExt(path)) {
      const frames = await findFrames(path, wanted);
      if (frames.length > 1) { showFrames(slot, frames); return; }
      if (frames.length === 1) { showImage(slot, frames[0]); return; }
    }

    const src = await findImage(path);
    if (src) { showImage(slot, src); return; }

    showPlaceholder(slot, wanted && !hasExt(path)
      ? `${path}-1.png, ${path.split('/').pop()}-2.png, -3 … (animation frames)<br>or one ${path.split('/').pop()}.png`
      : shown);
  }

  function slot(path, label, size, alt, extraClass) {
    const div = el('div', 'slot' + (extraClass ? ' ' + extraClass : ''));
    div.setAttribute('data-graphic', path);
    if (label) div.setAttribute('data-label', label);
    if (size) div.setAttribute('data-size', size);
    if (alt) div.setAttribute('data-alt', alt);
    return div;
  }

  /* ---- background graphics ---- */

  function applyBackgrounds() {
    // a page can use its own background instead of the site-wide one:
    // <body ... data-bg-page="assets/graphics/backgrounds/charm-to-table">
    const ownPage = document.body.getAttribute('data-bg-page');
    Object.entries(SITE.backgrounds).forEach(([name, path]) => {
      if (!path) return;
      const set = (src) => document.documentElement.style.setProperty(`--bg-${name}`, `url("${src}")`);
      if (name === 'page' && ownPage) {
        findImage(ownPage).then(src => src ? set(src) : findImage(path).then(s2 => { if (s2) set(s2); }));
        return;
      }
      findImage(path).then(src => { if (src) set(src); });
    });
  }

  /* ---- per-element backgrounds: <section data-bg="assets/graphics/home/intro-bg"> ---- */

  function fillBackgrounds() {
    document.querySelectorAll('[data-bg]').forEach(node => {
      const path = node.getAttribute('data-bg');
      findImage(path).then(src => {
        if (src) {
          // landing page sections: paint the background on a full-width layer behind
          // the collage, so it reaches the window edges (and can stay still: data-bg-fixed)
          if (node.hasAttribute('data-bg-fixed')) {
            // pinned: one layer behind the whole page that never moves; everything
            // below it on the page scrolls over it unless it has a background of its own
            const layer = el('div', 'page-bg-fixed');
            layer.style.backgroundImage = `url("${src}")`;
            document.body.prepend(layer);
          } else if (node.classList.contains('collage')) {
            const layer = el('div', 'collage-bg');
            layer.style.backgroundImage = `url("${src}")`;
            node.prepend(layer);
          } else {
            node.style.backgroundImage = `url("${src}")`;
          }
          return;
        }
        const hint = el('span', 'bg-hint');
        hint.innerHTML = `<b>Background</b>${hasExt(path) ? path : path + '.png / .jpg / .svg'}`;
        node.append(hint);
        node.classList.add('has-bg-hint');
      });
    });
  }

  /* ---- header ---- */

  function buildHeader() {
    const header = el('header', 'site-header');
    const links = SITE.nav.map(item => {
      const current = item.page === PAGE ? ' aria-current="page"' : '';
      return `<li><a href="${url(item.href)}"${current}>${item.label}</a></li>`;
    }).join('');
    header.innerHTML =
      `<div class="wrap">
        <a class="logo" href="${url('index.html')}" aria-label="${SITE.name} — home"></a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav class="site-nav" id="site-nav" aria-label="Main"><ul class="nav-list">${links}</ul></nav>
      </div>`;
    header.querySelector('.logo').append(
      slot('assets/graphics/logo', 'Logo', '360 × 96', SITE.name, 'is-tiny')
    );

    const skip = el('a', 'skip-link', 'Skip to content');
    skip.href = '#main';
    document.body.prepend(header);
    document.body.prepend(skip);

    const toggle = header.querySelector('.nav-toggle');
    const nav = header.querySelector('.site-nav');
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  /* ---- footer ---- */

  function buildFooter() {
    const footer = el('footer', 'site-footer');
    const links = SITE.footer.links.filter(l => l.href)
      .map(l => `<li><a href="${url(l.href)}">${l.label}</a></li>`).join('');
    footer.innerHTML =
      `<div class="wrap">
        <p class="footer-note">© ${new Date().getFullYear()} ${SITE.name} · ${SITE.footer.note}</p>
        <ul class="footer-links">${links}</ul>
      </div>`;
    document.body.append(footer);
  }

  /* ---- cards ---- */

  function makeCard(entry) {
    const card = el(entry.link ? 'a' : 'div', 'card');
    if (entry.link) card.href = url(entry.link);

    // card picture: the entry's own image, or a placeholder naming the file
    const imgPath = entry.image || `assets/images/${(entry.link || entry.title || 'card').split('/').pop().replace(/\.html$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-card`;
    card.append(slot(imgPath, 'Card image', '800 × 600', entry.imageAlt || ''));

    const body = el('div', 'card-body');
    const metaBits = [SITE.sectionLabels[entry.section], entry.date].filter(Boolean);
    body.append(el('span', 'card-meta', metaBits.join(' · ')));
    body.append(el('h3', 'card-title', entry.title));
    if (entry.summary) body.append(el('p', 'card-summary', entry.summary));
    if (entry.tags && entry.tags.length) {
      const ul = el('ul', 'tags');
      entry.tags.forEach(t => ul.append(el('li', '', t)));
      body.append(ul);
    }
    card.append(body);
    return card;
  }

  // <div class="card-grid" data-section="projects" data-limit="3">
  function fillGrids() {
    const herePath = location.pathname.replace(/\\/g, '/');
    document.querySelectorAll('.card-grid[data-section]').forEach(grid => {
      const section = grid.getAttribute('data-section');
      const limit = parseInt(grid.getAttribute('data-limit'), 10) || Infinity;
      const list = ENTRIES
        .filter(e => !e.hidden && (section === 'all' || e.section === section))
        .filter(e => !(e.link && herePath.endsWith('/' + e.link)))
        .slice(0, limit);

      if (!list.length) {
        grid.append(el('p', 'empty-note', grid.getAttribute('data-empty') || 'New things coming soon.'));
        return;
      }
      list.forEach(e => grid.append(makeCard(e)));
    });
  }

  /* ---- click a gallery / prose image to see it bigger ---- */

  function lightbox() {
    document.addEventListener('click', ev => {
      const img = ev.target.closest('.gallery img, .prose figure img');
      if (!img) return;
      const box = el('div', 'lightbox');
      const big = el('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.append(big);
      const close = () => { box.remove(); document.removeEventListener('keydown', onKey); };
      const onKey = e => { if (e.key === 'Escape') close(); };
      box.addEventListener('click', close);
      document.addEventListener('keydown', onKey);
      document.body.append(box);
    });
  }

  /* ---- go ---- */

  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main';

  applyBackgrounds();
  fillBackgrounds();
  buildHeader();
  buildFooter();
  fillGrids();
  document.querySelectorAll('[data-graphic]').forEach(fillSlot);
  lightbox();
})();
