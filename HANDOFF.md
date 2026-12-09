# Manu / ЯRchive website — handoff (updated 2026-12-09)

Start a new chat in the WEBSITE project with:
"Continue the Manu website. Read HANDOFF.md and CLAUDE.md in the repo riverruggeri/Manu-RRchive-Site first."

## Where things live
- **Live site:** https://riverruggeri.github.io/Manu-RRchive-Site/ (GitHub Pages; every push to `main` goes live)
- **Code:** GitHub repo `riverruggeri/Manu-RRchive-Site` (plain HTML/CSS/JS). `CLAUDE.md` in the repo holds every detail and decision; its "Latest status" section is the newest.
- **Store research doc:** "ЯRchive Store Playbook" https://claude.ai/artifact/4njLBRPauRZ3mTV24G3jX9
- **Mock-ups:** `_mock/e.html` (iPhone homepage sandbox), `_mock/ma.html` (Tracy Ma ideas, computer size). Live at …/_mock/e.html and …/_mock/ma.html.
- Before each commit: `sh bump-version.sh` (cache-busting). River's name is always "River Manu Ruggeri". Never change the original Cargo site. Keep explanations non-technical.

## What the site is
- **Manu** = River as an artist (homepage). Two labels under it:
  - **ЯRchive** (clothing, `shop.html`): slideshow, Current Catalog, Fashion Portfolio row, Archive, commissions + form.
  - **ЯRgraphy** (photography, `rrgraphy.html`): dark grey theme, slideshow, photography page, photo commissions.
- Portfolio (Experimental Fashion, Photography, Conceptual Art) and About.
- One colour everywhere: stone off-white `--cream #e7e5e0`.

## Done (Nov 11 – Dec 1)
- **iPhone homepage** (`home-phone.html`; phones are sent there automatically, `?desktop` shows the computer one): warped photo full screen, MANU + intro + ЯRchive/ЯRgraphy buttons, stone card that slides up (MANU moves onto it), Portfolio/About pills then a bottom bar, then tiles, About, What I make, big links, footer. Only the card scrolls; fingers on the photo play with the warp.
- **Computer homepage**: scrolls to About + "What I make"; moving effects kept: text reveal, ЯRchive sliding words + floating cut-outs, Portfolio icons follow the mouse, 3D tilt, smooth scrolling, stitch lines, denim titles. (Grain, fog, threads, cursor, fabric, pushed letters, zoom-open, pinned section, morph, magnetic buttons were tried and turned off.)
- **Motion switch**: faint "Motion: on/off" at the bottom of the menu and homepage footers; off = effects stop, photo still.
- **ЯRchive shop**: the 4 pieces there are placeholders, NOT for sale. Current Catalog shows "The catalog is empty, for now." + "Have an idea you want me to bring to life? Or want me to make something in your size?" + "Start a custom commission →". Below: "Fashion Portfolio" row marked "Not for sale", linking to each project. Photos drift inside their frames (never over titles). New footer: "Get in touch", commission button, email + Instagram, links. When real pieces are added as "available", the catalog rows come back on their own.
- **Conceptual Art**: "Long Pants" and "Denim Life Jacket" with River's own write-ups, each with its own page (`conceptual-project.html`) opened by an "About the piece →" button; works on computer and iPhone.
- **About page**: one screen with no scroll on any computer window (shrinks to fit small windows, e.g. the browser inside Claude).
- **Tracy Ma research**: six ideas mocked up; River chose: motion switch (built), write-ups in River's own voice (started with Conceptual Art), drop pages (later).

## Decisions still open
1. **Payments:** PayPal, Stripe, or both (River leaning PayPal; fees similar, no monthly fee). Then wire into the Buy button (`buyLink` in assets/catalog.js).
2. **Returns:** all sales final, or final sale with measurements guaranteed.

## Next up
- **iPhone About page**: River chose "short bio + Read more" (left for later).
- **Write-ups in River's voice** for Photography and Experimental Fashion projects (River sends rough words, Claude only tidies).
- **Drop pages** (Tracy Ma idea 3): a magazine-style page per drop (big denim "DROP 01", date, note, materials, numbered pieces, before/after photo) that moves into the Archive; needs before photos.
- From the Playbook once real pieces exist: prices, flat measurements (in + cm) + "fits like", real checkout, shipping cost, worn photos, drop email list, phone piece-page fixes, Archive as proof, own domain.

## Still waiting on River
Real first-drop pieces (with prices, measurements, worn photos), US shipping price, payment + returns choices, years for the two Conceptual Art pieces (2026 is a guess), About portrait (IMG_5331.jpg), real photo-commission details, Archive photos, a Manu home-screen icon, write-ups for other projects.
