# recomp launcher

the recomp vault launcher — a catalog of native decomp / static recomp
ports (n64 and friends), with versions, sources, and requirements.

live: https://recomp.casuconsulto.click

## files
- `index.html`, `app.js` — the launcher
- `catalog.json` — the game catalog

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ozmos

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed). then point the subdomain at the
project (porkbun CNAME to the per-domain `vercel-dns-017.com` target).
