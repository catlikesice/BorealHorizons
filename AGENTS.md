# Boreal Horizons

This checkout is **catlikesice/BorealHorizons**, the existing Northern Europe travel-booking site. Continue from the current pages, catalog, API, and tests. Do not scaffold a new app, replace the multi-page site, or treat a content task as a greenfield project.

Live static site: https://catlikesice.github.io/BorealHorizons/

## What this repo is

Boreal Horizons is a booking platform for accommodation, rural tours, sightseeing, and cultural travel across Northern Europe, with non-custodial crypto payments. Coverage includes Scotland, Northeast and Northwest England, the Baltic States, Denmark, Sweden, Norway, Finland, Iceland, the Faroe Islands, Greenland, and the Åland Islands.

The product is already built:

- Multi-page HTML site at the repo root (`index.html`, mission pages, account, search, checkout)
- City and hotel pages under `html/cities/<region>/`
- Country tour pages under `html/tours/`
- Shared UI in `site-preferences.js`, `assets/nav-rail.js`, `assets/nav-translations.js`, and `assets/site-footer.js`
- Express API in `index.js` with routes under `routes/`
- Search catalog in `assets/search-catalog.js`, with SQL snapshots in `docs/sql/`

Read the existing page and its tests before changing copy, layout, or listings.

## Run and test

```bash
npm ci
npm start          # Express on PORT or 3000
npm test           # node --test test/*.js
```

CI runs `npm test` on pull requests. After UI changes, open the affected pages in a browser, not only the homepage.

## Layout

| Path | Role |
| --- | --- |
| `index.html` | Homepage: Abisko hero, search, destination articles |
| `html/cities/` | City listings and hotel pages, grouped by region slug |
| `html/tours/` | Rural tour pages by country |
| `assets/` | Client scripts: search, booking, payments, auth, nav |
| `lib/` | Server helpers for city pages, search, add-ons |
| `docs/sql/` | SQLite records for accounts, search, city pages, add-ons |
| `scripts/render-country-stays.js` | Rebuild country stay landings, catalog rows, and city-page SQL |
| `scripts/render-country-tours.js` | Rebuild country tour pages |
| `scripts/sync-with-main.sh` | Merge latest `origin/main` before opening or updating a PR |

A request for an old root filename such as `/riga.html` redirects into the matching `html/cities/<region>/` file.

## Shared UI

Edit the shared scripts instead of pasting navbar, language options, login popup, or footer markup into every HTML page:

- `site-preferences.js` — language cookie, navbar mount, footer loader
- `assets/nav-rail.js` — green site navbar
- `assets/nav-translations.js` — nav strings for `en`, `ru`, `sv`, `de`
- `assets/site-footer.js` — Privacy Policy and Terms links

New pages need the shared navbar (`site-preferences.js`) and a viewport meta tag. Hotel pages use `class="hotel-detail"`.

## Content conventions

- Homepage destination articles lead with Scotland (Edinburgh, then the Highlands), then Riga, then Scandinavia.
- Keep existing article structure on the homepage, including labeled attraction lists, unless the task asks to change that page.
- On mission and reliability pages, keep a **References** heading and the source links.
- Keep the UN Sustainable Development Goals section as labeled goal statements (`Goal 8 — …`, and the same pattern for the other listed goals). Do not fold those statements into one continuous paragraph.
- Mission and chain pages use a photo hero with the title on the image: homepage Abisko, EcoTourism Estonian lake, Environmental Mission `unsustainability.png`, Reliable Blockchain crypto coins, Hotel Chains Copenhagen by sea.
- Country and region names in addresses use Scotland, Northeast England, and Northwest England rather than a single United Kingdom bucket.
- Business account types include `independent-hotel`, `hotel-chain`, `travel-agency`, `tour-operator`, `corporate`, and `other`.
- Signed-in guests and businesses can delete their own account from Profile & settings after confirming the current password (`POST /api/auth/delete`).

## Catalog and listings

Search, homepage destinations, and hotel pages share one catalog. When adding a stay:

1. Put city and hotel HTML under `html/cities/<region>/`.
2. Update `assets/search-catalog.js` and the SQL snapshots, or run `node scripts/render-country-stays.js` when that script owns the landing.
3. Keep `docs/sql/city-pages.sql` and `docs/sql/hotel-search.sql` in sync with the catalog.
4. Add or update the matching tests in `test/`.

Places in `lib/places-without-pages.js` are searchable without their own city HTML file; their hotels still have property pages.

## Payments

Accepted display currencies live in `assets/payment-currencies.js`: crypto (ETH, BTC, USDT, and the other listed coins) and fiat (EUR, USD, GBP, SEK, NOK, DKK, ISK). Keep rate tables and stay prices consistent with that file.

## Git

Cloud Agent VMs often boot from a stale local `main`. Fetch `origin/main`, branch from `origin/main`, and run `scripts/sync-with-main.sh` before opening or updating a pull request. Details are in `.cursor/rules/avoid-pr-conflicts.mdc`.
