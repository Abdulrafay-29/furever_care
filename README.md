# FurEver Care — They Deserve Forever Love

A responsive, single-page pet care website built for the TechWiz 6 "Pet Care" brief.
Plain HTML5, CSS3, and vanilla JavaScript — no frameworks, no build step, no backend.

## Running it

No installation needed. Open `index.html` in a browser, or serve the folder locally:

```
python3 -m http.server 8080
```

then visit `http://localhost:8080`.

Because it's a plain static site, browsers block `fetch()` calls to local JSON files
when opened directly as a `file://` URL in some setups — if the data cards look empty,
run it through a local server instead of double-clicking `index.html`.

## How it's organized

- `index.html` — the single page shell (header, ticker, footer, app mount point)
- `css/` — `base.css` (tokens/reset), `layout.css` (structure), `components.css` (cards,
  forms, buttons), `animations.css` (motion)
- `js/router.js` — hash-based SPA router (`#/pet-owner/care`, `#/vet/slots`, etc.)
- `js/state.js` — in-memory session state (name, category, pet, vet). Mirrored to
  `sessionStorage` only so a page refresh doesn't lose your place — nothing is ever
  written back to the JSON data files, per the SRS constraint.
- `js/views/` — one file per user category (landing, pet owner, vet, shelter)
- `js/components/` — small reusable render functions (nav, ticker, product card, pet card)
- `data/*.json` — all product, vet, adoptable-pet, and reference content. Read-only.

## Assumptions made

- "Buy Now" is visually functional but intentionally disabled (per SRS: non-functional).
- The feedback form and vet/pet intake forms don't submit anywhere — they update local
  state or just show a confirmation message, since there's no backend by design.
- Grooming videos are embedded via a public YouTube playlist placeholder; swap the
  `src` in `js/views/petOwner.js` for real footage if you have any.
- Google Maps embeds use a plain search-query iframe (no API key required) pointed at
  placeholder Karachi addresses — replace with your real shelter/clinic address.
- Vet time slots and case studies shown on `#/vet/slots` and `#/vet/cases` are sample
  reference data from `data/vets.json`, not tied to the vet's own intake form (the SRS
  asks for sample/display-only data here, not a real scheduling system).
- Visitor counter is simulated with a random starting number held in session state.
- Emoji are used in place of photography for product/pet thumbnails to avoid relying on
  external image licensing — swap in real photos under `assets/images/` if preferred.

## Not implemented (out of scope per SRS)

- No server, no database, no persistent writes — all data is read from the JSON files.
- No real authentication — the "Signed in as" name is just what's typed on the landing page.
- No real payment or booking flow.

## AI tool usage disclosure

No AI-generated images are included in this build (emoji/CSS used instead). If you add
AI-generated photography later, list the tool used here per the SRS requirement.
