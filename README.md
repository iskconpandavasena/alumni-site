# Pandava Sena Alumni — Static Site

A full static rewrite of [alumni.psena.com](https://alumni.psena.com), replicating the
original design (WordPress / Foundry theme) with plain HTML, CSS and vanilla JavaScript.
No build step, no backend, no dependencies.

## Pages

| Path | Page |
|------|------|
| `/` | Home |
| `/retreat2023/` | Conscious You Retreat 2023 |
| `/the-vedanta/` | The Vedanta retreat centre |
| `/omnom/` | OMNOM restaurant & yoga space |
| `/patron/` | Become a Patron (Outreach Patron Programme) |

## What was intentionally left out

- The newsletter signup form (home page) and the retreat booking form — all backend
  functionality was skipped per the rewrite brief. "Book Now" / "Book a Table" buttons
  are placeholders (`#`).
- The Gravity Forms / WPBakery / WordPress stack — everything is hand-written static HTML.

Kept: the patron Direct Debit PDF (static download), the external CiviCRM donation link,
and the Google Maps embed on the OMNOM page (client-side iframe only).

## Development

No tooling required — open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

All paths are relative, so the site works at any base path (including
`https://iskconpandavasena.github.io/<repo>/`).

## Deployment

Served by GitHub Pages from the `main` branch (root). To attach the
`alumni.psena.com` domain later: add a `CNAME` file containing
`alumni.psena.com` and point the DNS CNAME record at
`iskconpandavasena.github.io`.
