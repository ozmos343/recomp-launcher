# recomp launcher

the recomp vault launcher — a catalog of native decomp / static recomp
ports (n64 and friends), with versions, sources, and requirements.

live: https://recomp.casuconsulto.click

## files
- `index.html`, `app.js` — the launcher
- `catalog.json` — the game catalog
- `assets/shared/js/site-config.js` — the shared site config (see below)

## config

- `window.SITE_CONFIG` — set before `site-config.js` loads to
  override `hubUrl` (default `https://casuconsulto.click`, the
  footer hub link), `siteUrl` (default
  `https://recomp.casuconsulto.click`), or `themeKey` (kept for
  shape consistency with the other explorer repos; this site has
  no theme toggle). the static footer href is the live default, so
  no-JS clients still get the hub link; `app.js` rewrites it from
  the config when JS runs. the og tags are static in `index.html` —
  there is no build step here, so a fork edits them by hand.
- `VERCEL_SCOPE` — the vercel scope in the deploy line below
  (default `ozmos`).

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ${VERCEL_SCOPE:-ozmos}

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed). then point the subdomain at the
project (porkbun CNAME to the per-domain `vercel-dns-017.com` target).
