# recomp launcher

the recomp vault launcher — a catalog of native decomp / static recomp
ports (n64 and friends), with versions, sources, and requirements.
old games, recompiled to run natively, catalogued like specimens.
the vault is mostly a list. the list is load-bearing.

live: https://recomp.casuconsulto.click

## files
- `index.html`, `app.js` — the launcher
- `catalog.json` — the game catalog
- `assets/shared/js/site-config.js` — the shared site config (see below)

three files and a config walk into a static site. that's the whole
joke; there is no build step to hide behind.

## config

- `window.SITE_CONFIG` — set before `site-config.js` loads to
  override `hubUrl` (default `https://casuconsulto.click`, the
  footer hub link), `siteUrl` (default
  `https://recomp.casuconsulto.click`), or `themeKey` (kept for
  shape consistency with the other explorer repos; this site has
  no theme toggle). the static footer href is the live default, so
  no-JS clients still get the hub link; `app.js` rewrites it from
  the config when JS runs. the og tags are static in `index.html` —
  there is no build step here, so a fork edits them by hand. by hand.
  like animals. well-meaning animals with a text editor.
- `VERCEL_SCOPE` — formerly the vercel scope in the direct deploy
  line (default `ozmos`); the deployment driver below owns deploys
  now, so this is a fossil. fossils are kept for the record.

## deploy

static site, no build step, and no hand-rolled deploys either:
deploys go through the deployment driver, preview-first at
recomp-launcher.preview.casuconsulto.click, production only as a
deliberate release.

    ~/workspace/deploy-budget/driver/deploy.py recomp-launcher --channel preview --what "..." --why-prod "..." --verified "..."

drop `--channel preview` for production. a deploy only counts as
successful when the driver's per-deploy token is observed live at
`/.deploy-token` on the deployed surface — a green command with no
token is just a rumor with good posture.

bootstrap notes, for the record: a fresh clone has no `vercel link`
(the `.vercel/` linkage is per-machine state and is not committed),
and the subdomain points at the project via a porkbun CNAME to the
per-domain `vercel-dns-017.com` target.
