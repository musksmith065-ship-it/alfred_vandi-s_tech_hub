/* ==========================================================================
   api.js : the ONLY place that reads the data files.
   Pages never touch window.HUB.data directly. If you later move to a backend
   or a headless CMS, change the functions below (make them async / fetch())
   and the rest of the site keeps working.
   ========================================================================== */
(function () {
  "use strict";
  var H = (window.HUB = window.HUB || {});
  var D = (H.data = H.data || {});

  H.STATUS = {
    concept: { label: "Concept", step: 1 },
    development: { label: "In development", step: 2 },
    prototype: { label: "Prototype", step: 3 },
    beta: { label: "Beta", step: 4 },
    live: { label: "Live", step: 5 }
  };

  /** Escape text before putting it into HTML. */
  H.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* In the single-file build the "page" lives in the URL hash (#/route?x=y);
     in the multi-file site it is the normal query string. */
  H.bundle = !!window.__HUB_BUNDLE__;
  H.query = function () {
    if (H.bundle) {
      var h = location.hash.replace(/^#\/?/, ""), i = h.indexOf("?");
      return new URLSearchParams(i > -1 ? h.slice(i + 1) : "");
    }
    return new URLSearchParams(window.location.search);
  };
  /** Read a URL query parameter. */
  H.param = function (name) { return H.query().get(name) || ""; };
  /** Update the query string without reloading. */
  H.replaceQuery = function (sp) {
    var s = sp.toString();
    try {
      if (H.bundle) {
        var route = location.hash.replace(/^#\/?/, "").split("?")[0] || "home";
        history.replaceState(null, "", "#/" + route + (s ? "?" + s : ""));
      } else history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
    } catch (err) { /* some browsers block this on file:// */ }
  };
  /** "project.html?id=x" -> "#/project?id=x" (single-file build only). */
  H.toHash = function (url) {
    var m = String(url).match(/^(?:\.\/)?([a-z0-9-]+)\.html(\?[^#]*)?/i);
    if (!m) return url;
    var r = m[1] === "index" ? "home" : m[1];
    return "#/" + r + (m[2] || "");
  };
  /** Navigate to an internal page URL. */
  H.go = function (url) { if (H.bundle) location.hash = H.toHash(url); else location.href = url; };
  /** Scroll to the element named by ?at=... */
  H.scrollAt = function () {
    var at = H.param("at");
    if (!at) return;
    setTimeout(function () { var t = document.getElementById(at); if (t) t.scrollIntoView(); }, 80);
  };
  /** Shown when an image file is missing. */
  H.PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="#0e1b30"/><rect x="14" y="14" width="1572" height="872" fill="none" stroke="#ff2fb3" stroke-width="4" stroke-dasharray="18 12"/><text x="800" y="430" font-family="Arial,sans-serif" font-size="96" font-weight="700" fill="#ff2fb3" text-anchor="middle">IMAGE COMING SOON</text><text x="800" y="520" font-family="Arial,sans-serif" font-size="40" fill="#9db0c9" text-anchor="middle">Image file not found. Add it to the assets folder.</text></svg>');

  var PAGES = [
    { title: "Home", url: "index.html", keywords: "signal start" },
    { title: "Projects", url: "projects.html", keywords: "portfolio work software" },
    { title: "Alfred's Systems", url: "systems.html", keywords: "products software systems" },
    { title: "Services", url: "services.html", keywords: "hire website design software" },
    { title: "Request a service", url: "request.html", keywords: "quote inquiry order" },
    { title: "Creative Corner", url: "creative.html", keywords: "spoken word poetry motivation quotes" },
    { title: "Design work", url: "creative.html?at=design", keywords: "graphics logo flyer poster ui ux" },
    { title: "Tech Hub", url: "hub.html", keywords: "brand mission vision values" },
    { title: "About Alfred", url: "about.html", keywords: "bio education journey" },
    { title: "Contact", url: "contact.html", keywords: "email whatsapp message collaborate" }
  ];

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  H.api = {
    getSite: function () { return D.site || {}; },
    getProjects: function () { return (D.projects || []).slice(); },
    getProject: function (id) { return byId(D.projects || [], id); },
    getSystems: function () { return (D.systems || []).slice(); },
    getSystem: function (id) { return byId(D.systems || [], id); },
    getServices: function () { return (D.services || []).slice(); },
    getService: function (id) { return byId(D.services || [], id); },
    getCreative: function () { return D.creative || { items: [], designWork: [], types: {} }; },

    /** Site-wide search used by the command palette. */
    search: function (q) {
      q = (q || "").trim().toLowerCase();
      var out = [];
      function hit(text) { return !q || String(text).toLowerCase().indexOf(q) !== -1; }
      PAGES.forEach(function (p) {
        if (hit(p.title + " " + p.keywords)) out.push({ type: "Page", title: p.title, url: p.url });
      });
      (D.systems || []).forEach(function (s) {
        if (hit([s.name, s.tagline, s.summary, (s.technologies || []).join(" ")].join(" ")))
          out.push({ type: "System", title: s.name, url: "system.html?id=" + encodeURIComponent(s.id) });
      });
      (D.projects || []).forEach(function (p) {
        if (hit([p.title, p.summary, p.category, (p.technologies || []).join(" ")].join(" ")))
          out.push({ type: "Project", title: p.title, url: "project.html?id=" + encodeURIComponent(p.id) });
      });
      (D.services || []).forEach(function (s) {
        if (hit([s.title, s.short].join(" ")))
          out.push({ type: "Service", title: s.title, url: "services.html?at=" + s.id });
      });
      return out.slice(0, 30);
    }
  };
})();
