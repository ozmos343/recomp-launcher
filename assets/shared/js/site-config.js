/* site-config.js — one shared site config for this site.
   a fork changes the three values below and nothing else is
   site-specific:
     themeKey — the localStorage key a theme toggle would use
                (this site has no theme toggle; kept for shape
                consistency with the other explorer repos).
     hubUrl   — the projects hub this site links back to
                (https://casuconsulto.click). the static footer link
                in the html carries the default so no-JS clients
                still get it; app.js rewrites it from here when JS
                runs.
     siteUrl  — this site's own canonical url (og tags). the og
                tags are static in index.html — there is no build
                step here, so a fork edits them by hand.
   pages may set window.SITE_CONFIG before loading this file to
   override any value; otherwise the defaults below apply. */
(function () {
  var defaults = {
    themeKey: "casuconsulto-theme",
    hubUrl: "https://casuconsulto.click",
    siteUrl: "https://recomp.casuconsulto.click"
  };
  var cfg = window.SITE_CONFIG || {};
  window.SITE_CONFIG = {
    themeKey: cfg.themeKey || defaults.themeKey,
    hubUrl: cfg.hubUrl || defaults.hubUrl,
    siteUrl: cfg.siteUrl || defaults.siteUrl
  };
})();
