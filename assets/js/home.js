/* ==========================================================================
   HOME.JS — places the landing page collage, and runs ARRANGE MODE.

   Arrange mode: open index.html?arrange
   Nothing to edit in here.
   ========================================================================== */

(function () {
  const FILE_LAYOUT = window.HOME_LAYOUT || { sections: {}, items: {} };
  const DRAFT_KEY = 'lz.home.layout.draft';
  const ARRANGE = /(^|[?&#])arrange\b/.test(location.search.slice(1) + '&' + location.hash.slice(1));
  const DEFAULT_ITEM = { x: 4, y: 4, w: 20, h: 15, r: 0, z: 1, s: 1 };
  const MOBILE = window.matchMedia('(max-width: 899px)');

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const round = (v) => Math.round(v * 10) / 10;

  let layout = clone(FILE_LAYOUT);
  let usingDraft = false;
  if (ARRANGE) {
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
      if (draft && draft.items) { layout = draft; usingDraft = true; }
    } catch (e) { /* no draft */ }
  }
  layout.sections = layout.sections || {};
  layout.items = layout.items || {};

  const sections = Array.from(document.querySelectorAll('.collage'));
  const items = Array.from(document.querySelectorAll('.collage .item'));
  const newIds = new Set();

  /* ---- apply positions ---- */

  function dataFor(item) {
    const id = item.getAttribute('data-id');
    if (!layout.items[id]) {
      layout.items[id] = Object.assign({}, DEFAULT_ITEM);
      newIds.add(id);
    }
    const d = layout.items[id];
    for (const k in DEFAULT_ITEM) if (typeof d[k] !== 'number') d[k] = DEFAULT_ITEM[k];
    return d;
  }

  function applyItem(item) {
    const d = dataFor(item);
    ['x', 'y', 'w', 'h', 'r', 'z', 's'].forEach(k => item.style.setProperty('--' + k, d[k]));
  }

  function applySection(sec) {
    const id = sec.getAttribute('data-section-id');
    const d = layout.sections[id] = layout.sections[id] || { h: 50 };
    sec.style.setProperty('--sh', d.h);
  }

  // Grow a section if auto-height text runs past its bottom edge.
  function fitSections() {
    sections.forEach(sec => {
      sec.style.minHeight = '';
      if (MOBILE.matches) return;
      let bottom = 0;
      sec.querySelectorAll('.item--auto').forEach(it => {
        bottom = Math.max(bottom, it.offsetTop + it.offsetHeight);
      });
      if (bottom) sec.style.minHeight = Math.ceil(bottom + sec.clientWidth * 0.04) + 'px';
    });
  }

  function applyAll() {
    sections.forEach(applySection);
    items.forEach(applyItem);
    fitSections();
  }

  applyAll();
  window.addEventListener('resize', fitSections);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSections);

  if (ARRANGE) startArrange();
  else startExits();

  /* ---- scroll exits ----
     data-exit="left" or "right" on an item slides it out of that side of the window
     as its section scrolls up. data-exit-by="60" (optional) = how far through the
     section (in %) it's fully gone. Off on phones, in arrange mode, and for visitors
     who've asked their device for less motion. */
  function startExits() {
    const movers = items.filter(it => it.hasAttribute('data-exit'));
    if (!movers.length) return;
    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
    const header = document.querySelector('.site-header');
    let queued = false;

    function update() {
      queued = false;
      const off = MOBILE.matches || REDUCED.matches;
      const vw = document.documentElement.clientWidth;
      const headerH = header ? header.offsetHeight : 0;
      movers.forEach(it => {
        if (off) { it.style.translate = ''; it._exitX = 0; return; }
        const sec = it.closest('.collage');
        const by = (parseFloat(it.getAttribute('data-exit-by')) || 60) / 100;
        const scrolled = headerH - sec.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, scrolled / (sec.offsetHeight * by)));
        // distance needed to clear the window edge, measured from where the item sits
        const tx = it._exitX || 0;
        const r = it.getBoundingClientRect();
        const left = it.getAttribute('data-exit') === 'left';
        const need = left ? (r.right - tx) + 20 : vw - (r.left - tx) + 20;
        it._exitX = Math.round((left ? -1 : 1) * p * Math.max(need, 0));
        it.style.translate = `${it._exitX}px 0`;
      });
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
  }


  /* ======================================================================
     ARRANGE MODE
     ====================================================================== */

  function startArrange() {
    document.body.classList.add('arranging');
    newIds.forEach(id => {
      const n = document.querySelector(`.item[data-id="${CSS.escape(id)}"]`);
      if (n) n.classList.add('is-new');
    });

    // links inside the collage shouldn't navigate while arranging
    document.addEventListener('click', e => {
      if (e.target.closest('.collage')) e.preventDefault();
    }, true);

    /* ---- toolbar ---- */

    const bar = document.createElement('div');
    bar.className = 'arrange-bar';
    bar.innerHTML = `
      <div class="ab-row">
        <strong>Arrange mode</strong>
        <span class="ab-info">Click something to select it.</span>
      </div>
      <div class="ab-row">
        <button data-act="back"    title="Send backward ( [ )">Send back</button>
        <button data-act="front"   title="Bring forward ( ] )">Bring forward</button>
        <button data-act="smaller" title="Smaller text ( - )">Text −</button>
        <button data-act="bigger"  title="Bigger text ( + )">Text +</button>
        <button data-act="straight" title="Remove rotation ( R )">Straighten</button>
        <span class="ab-spacer"></span>
        <button data-act="copy" class="ab-primary">Copy layout</button>
        <button data-act="discard">Discard changes</button>
        <button data-act="exit">Exit</button>
      </div>
      <div class="ab-status"></div>
      <details class="ab-help"><summary>How it works</summary>
        <ul>
          <li><b>Drag</b> anything to move it. <b>Arrow keys</b> nudge (hold Shift for bigger steps).</li>
          <li><b>Square handle</b> (bottom-right) resizes. Hold Shift to keep the shape.</li>
          <li><b>Round handle</b> (top) rotates. Hold Shift to snap to 15°.</li>
          <li><b>[ ]</b> change which thing sits on top. <b>+ −</b> change text size.</li>
          <li>Drag the <b>bar at the bottom of a section</b> to make the section taller or shorter.</li>
          <li>Your changes are kept in this browser while you work. To make them permanent,
              press <b>Copy layout</b> and paste into <code>assets/js/home-layout.js</code>.</li>
          <li>Arrange on a wide window; phones get an automatic stacked layout.</li>
        </ul>
      </details>`;
    document.body.append(bar);

    const info = bar.querySelector('.ab-info');
    const status = bar.querySelector('.ab-status');

    function setStatus() {
      const dirty = JSON.stringify(cleanLayout()) !== JSON.stringify(cleanLayout(FILE_LAYOUT));
      status.textContent = dirty
        ? 'Unsaved changes: press Copy layout and paste into home-layout.js to keep them.'
        : 'Layout matches home-layout.js.';
      status.classList.toggle('is-dirty', dirty);
    }

    /* ---- section height handles ---- */

    sections.forEach(sec => {
      const h = document.createElement('div');
      h.className = 'sec-handle';
      h.innerHTML = `<span>${sec.getAttribute('data-section-id')} · drag to change height</span>`;
      sec.append(h);
    });

    /* ---- selection ---- */

    let selected = null;
    const resizeHandle = Object.assign(document.createElement('span'), { className: 'h-resize' });
    const rotateHandle = Object.assign(document.createElement('span'), { className: 'h-rotate' });

    function describe(item) {
      if (!item) return 'Click something to select it.';
      const d = layout.items[item.getAttribute('data-id')];
      return `${item.getAttribute('data-id')} — x ${d.x}  y ${d.y}  w ${d.w}  h ${d.h}  rotate ${d.r}°  layer ${d.z}  text ×${d.s}`;
    }

    function select(item) {
      if (selected) selected.classList.remove('is-selected');
      selected = item;
      if (item) {
        item.classList.add('is-selected');
        item.append(resizeHandle, rotateHandle);
      } else {
        resizeHandle.remove();
        rotateHandle.remove();
      }
      info.textContent = describe(item);
    }

    function changed(item) {
      if (item) applyItem(item);
      fitSections();
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify(cleanLayout())); } catch (e) { /* storage full / blocked */ }
      info.textContent = describe(selected);
      setStatus();
    }

    /* ---- dragging ---- */

    document.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('.arrange-bar')) return;

      const secHandle = e.target.closest('.sec-handle');
      if (secHandle) {
        e.preventDefault();
        const sec = secHandle.parentElement;
        const d = layout.sections[sec.getAttribute('data-section-id')];
        const unit = sec.clientWidth / 100;
        const startY = e.clientY, startH = d.h;
        drag(ev => {
          d.h = Math.max(5, round(startH + (ev.clientY - startY) / unit));
          applySection(sec);
          changed();
        });
        return;
      }

      const item = e.target.closest('.collage .item');
      if (!item) { select(null); return; }
      e.preventDefault();
      select(item);

      const d = layout.items[item.getAttribute('data-id')];
      const sec = item.closest('.collage');
      const unit = sec.clientWidth / 100;
      const start = Object.assign({ px: e.clientX, py: e.clientY }, d);
      const auto = item.classList.contains('item--auto');

      if (e.target === resizeHandle) {
        drag(ev => {
          const dx = (ev.clientX - start.px) / unit;
          const dy = (ev.clientY - start.py) / unit;
          const a = -start.r * Math.PI / 180;          // resize along the item's own axes
          const lx = dx * Math.cos(a) - dy * Math.sin(a);
          const ly = dx * Math.sin(a) + dy * Math.cos(a);
          d.w = Math.max(2, round(start.w + lx));
          if (!auto) d.h = ev.shiftKey ? round(d.w * start.h / start.w) : Math.max(2, round(start.h + ly));
          changed(item);
        });
      } else if (e.target === rotateHandle) {
        const box = item.getBoundingClientRect();
        const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
        drag(ev => {
          let ang = Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90;
          if (ang > 180) ang -= 360;
          if (ev.shiftKey) ang = Math.round(ang / 15) * 15;
          d.r = round(ang);
          changed(item);
        });
      } else {
        drag(ev => {
          d.x = round(start.x + (ev.clientX - start.px) / unit);
          d.y = round(start.y + (ev.clientY - start.py) / unit);
          changed(item);
        });
      }
    });

    function drag(onMove) {
      const up = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', up);
        document.body.classList.remove('is-dragging');
      };
      document.body.classList.add('is-dragging');
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', up);
    }

    /* ---- keyboard + buttons ---- */

    function act(name, shift) {
      if (name === 'copy') return copyLayout();
      if (name === 'discard') {
        if (confirm('Throw away your changes and go back to the layout saved in home-layout.js?')) {
          localStorage.removeItem(DRAFT_KEY);
          location.reload();
        }
        return;
      }
      if (name === 'exit') { location.href = location.pathname; return; }
      if (!selected) return;
      const d = layout.items[selected.getAttribute('data-id')];
      const step = shift ? 5 : 0.5;
      switch (name) {
        case 'front':    d.z += 1; break;
        case 'back':     d.z = Math.max(0, d.z - 1); break;
        case 'bigger':   d.s = round(Math.min(5, d.s + 0.1)); break;
        case 'smaller':  d.s = round(Math.max(0.3, d.s - 0.1)); break;
        case 'straight': d.r = 0; break;
        case 'left':     d.x = round(d.x - step); break;
        case 'right':    d.x = round(d.x + step); break;
        case 'up':       d.y = round(d.y - step); break;
        case 'down':     d.y = round(d.y + step); break;
      }
      changed(selected);
    }

    bar.addEventListener('click', e => {
      const b = e.target.closest('button[data-act]');
      if (b) act(b.getAttribute('data-act'));
    });

    const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
                   '[': 'back', ']': 'front', '+': 'bigger', '=': 'bigger', '-': 'smaller', r: 'straight', R: 'straight' };
    document.addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
      if (e.key === 'Escape') { select(null); return; }
      const name = KEYS[e.key];
      if (name && selected) { e.preventDefault(); act(name, e.shiftKey); }
    });

    /* ---- copy layout ---- */

    function cleanLayout(src) {
      src = src || layout;
      const out = { sections: {}, items: {} };
      sections.forEach(sec => {
        const id = sec.getAttribute('data-section-id');
        if (src.sections && src.sections[id]) out.sections[id] = { h: src.sections[id].h };
      });
      items.forEach(it => {
        const id = it.getAttribute('data-id');
        const d = src.items && src.items[id];
        if (d) out.items[id] = { x: d.x, y: d.y, w: d.w, h: d.h, r: d.r, z: d.z, s: d.s };
      });
      return out;
    }

    function serialize() {
      const l = cleanLayout();
      const pad = (s, n) => (s + ' '.repeat(n)).slice(0, Math.max(n, s.length));
      const secLines = Object.entries(l.sections)
        .map(([k, v]) => `    ${pad(JSON.stringify(k) + ':', 10)} { "h": ${v.h} }`).join(',\n');
      const itemLines = Object.entries(l.items)
        .map(([k, v]) => `    ${pad(JSON.stringify(k) + ':', 14)} ${JSON.stringify(v).replace(/,/g, ', ').replace(/:/g, ': ').replace('{', '{ ').replace(/}$/, ' }')}`)
        .join(',\n');
      return `/* ==========================================================================
   LANDING PAGE LAYOUT — written by arrange mode, so you don't edit it by hand.

   To change it: open index.html?arrange, move things around, press
   "Copy layout", then select everything in this file, paste, and save.

   (For the curious: all numbers are percentages of the section's WIDTH,
   so the whole collage scales evenly like an artboard.
   x/y = position, w/h = size, r = rotation in degrees, z = layer,
   s = text size multiplier. Section "h" = section height.)
   ========================================================================== */

window.HOME_LAYOUT = {
  "sections": {
${secLines}
  },
  "items": {
${itemLines}
  }
};
`;
    }

    function copyLayout() {
      const text = serialize();
      const modal = document.createElement('div');
      modal.className = 'ab-modal';
      modal.innerHTML = `
        <div class="ab-modal-box">
          <h3>Save your layout</h3>
          <p class="ab-copied">Copying…</p>
          <ol>
            <li>Open <code>website/assets/js/home-layout.js</code> in your text editor.</li>
            <li>Select everything in it (<b>Ctrl + A</b>) and paste (<b>Ctrl + V</b>).</li>
            <li>Save the file. Done. Upload it to GitHub when you're ready.</li>
          </ol>
          <textarea readonly spellcheck="false"></textarea>
          <div class="ab-row"><button data-close class="ab-primary">Close</button></div>
        </div>`;
      const ta = modal.querySelector('textarea');
      ta.value = text;
      modal.addEventListener('click', e => {
        if (e.target === modal || e.target.hasAttribute('data-close')) modal.remove();
      });
      document.body.append(modal);

      const copied = modal.querySelector('.ab-copied');
      const fallback = () => {
        ta.focus(); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        copied.textContent = ok ? 'Copied to your clipboard ✓'
                                : 'Couldn’t copy automatically. Click in the box below, press Ctrl + A, then Ctrl + C.';
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          () => { copied.textContent = 'Copied to your clipboard ✓'; },
          fallback);
      } else {
        fallback();
      }
    }

    setStatus();
    if (usingDraft) status.textContent = 'Picked up your unsaved changes from last time. ' + status.textContent;
  }
})();
