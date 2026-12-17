/* ==========================================================================
   ENTRIES — the list of everything on the site.

   Every project, industry role, experience and journal post has ONE block
   here. The cards on the Projects / Industry / Experience / Journal pages
   (and "latest" on the About page) are built from this list automatically.

   TO ADD SOMETHING NEW:
     1. Copy posts/TEMPLATE.html, rename it (e.g. posts/my-new-thing.html)
        and write your content in it.
     2. Copy one block below, paste it at the TOP of the list, and change
        the details. Newest goes first.
     3. Save. Done.

   THE FIELDS:
     title    : the name shown on the card
     section  : which page it appears on —
                'projects' | 'industry' | 'experience' | 'journal'
     link     : the page it opens, e.g. 'posts/my-new-thing.html'
                (leave as '' for a card that doesn't click through)
     date     : any text — '2025', 'Mar 2026', 'Present'... or ''
     summary  : one or two sentences for the card
     tags     : little labels, e.g. ['Illustrator', 'Branding']
     image    : optional. Leave as '' and the card automatically looks for
                assets/images/<page-name>-card.png (or .jpg/.svg), e.g.
                assets/images/charm-to-table-card.png — so usually you just
                drop that file in. Until it exists, a grey placeholder shows.
                Or give any path here, e.g. 'assets/images/charm-01.jpg'
     imageAlt : a short description of the picture (for screen readers)
     hidden   : optional, set to true to hide an entry without deleting it

   Watch the punctuation: each block is wrapped in { }, followed by a
   comma, and text goes inside 'quotes'. If you need an apostrophe in your
   text, write it as \' (e.g. 'I\'m') or use a curly one: ’
   ========================================================================== */

window.ENTRIES = [

  /* ---------------- JOURNAL ---------------- */
  {
    title: 'Welcome to my headspace',
    section: 'journal',
    link: 'posts/welcome.html',
    date: 'Dec 2026',
    summary: 'The first post on this site, and a little note on what lives here.',
    tags: ['Hello'],
    image: '',
    imageAlt: ''
  },

  /* ---------------- PROJECTS ---------------- */
  {
    title: 'Magazine design (as a comic)',
    section: 'projects',
    link: 'posts/magazine-design.html',
    date: 'NUS Industrial Design',
    summary: 'A book that consolidated a module’s worth of Photoshop, Illustrator and InDesign — written as a comic, printed and hand-bound at home.',
    tags: ['InDesign', 'Illustrator', 'Photoshop', 'Bookbinding'],
    image: '',
    imageAlt: ''
  },
  {
    title: 'Charm to Table',
    section: 'projects',
    link: 'posts/charm-to-table.html',
    date: 'NUS Industrial Design',
    summary: 'A Singapore / multi-cultural inspired tableware brand, built from scratch — from CAD models down to laser-engraved cutlery.',
    tags: ['Branding', 'CAD', '3D modelling', 'Local culture'],
    image: '',
    imageAlt: ''
  },

  /* ---------------- INDUSTRY ---------------- */
  {
    title: 'Research Associate, technology',
    section: 'industry',
    link: 'posts/research-associate.html',
    date: 'Present',
    summary: 'Ontologies, knowledge graphs, and simulations that forecast policies and trends — bringing human-centred design into the platforms I build.',
    tags: ['Knowledge graphs', 'Simulation', 'Human-centred design'],
    image: '',
    imageAlt: ''
  },
  {
    title: 'LUCKYYOU — single cover & merch',
    section: 'industry',
    link: 'posts/luckyyou.html',
    date: 'Freelance',
    summary: 'Graphic design for a local band: three stage visuals, the single cover now on Spotify, and badge merch.',
    tags: ['Graphic design', 'Cover art', 'Merch'],
    image: '',
    imageAlt: ''
  },
  {
    title: 'Dog walker',
    section: 'industry',
    link: 'posts/dog-walker.html',
    date: '',
    summary: 'Professional good-boy wrangler.',
    tags: ['Responsibility', 'Dogs'],
    image: '',
    imageAlt: ''
  },

  /* ---------------- EXPERIENCE ---------------- */
  {
    title: 'A $0 vintage photobooth',
    section: 'experience',
    link: 'posts/vintage-photobooth.html',
    date: 'Photography',
    summary: 'Hired as a photographer for a corporate D&D, I built a retro photobooth set from borrowed collectors’ items and designed its posters.',
    tags: ['Photography', 'Set design', 'Poster design'],
    image: '',
    imageAlt: ''
  },
  {
    title: 'Scare actor & SFX makeup',
    section: 'experience',
    link: 'posts/scare-actor.html',
    date: 'Volunteer',
    summary: 'Volunteered at a Halloween event and did professional-style makeup for the first time, using liquid silicone for realistic scars.',
    tags: ['SFX makeup', 'Performance'],
    image: '',
    imageAlt: ''
  }

];
