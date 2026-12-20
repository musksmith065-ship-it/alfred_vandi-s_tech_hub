/* ==========================================================================
   ui.js : shared interface: header, footer, mode switch, command palette,
   lightbox, scroll effects, floating contact chip.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var e = H.esc;
  var site = H.api.getSite();
  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8 3 12l5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };

  var NAV = [
    { label: "Innovate", items: [
      { t: "Projects", d: "Everything built so far", u: "projects.html" },
      { t: "Alfred's Systems", d: "Software as products", u: "systems.html" }] },
    { label: "Create", items: [
      { t: "Creative Corner", d: "Spoken word, quotes, writing", u: "creative.html" },
      { t: "Design work", d: "Graphics and UI/UX", u: "creative.html?at=design" }] },
    { label: "Solve", items: [
      { t: "Services", d: "What Alfred offers", u: "services.html" },
      { t: "Request a service", d: "Get a quote", u: "request.html" }] },
    { label: "Impact", items: [
      { t: "Tech Hub", d: "The brand and its values", u: "hub.html" },
      { t: "About Alfred", d: "Journey and mission", u: "about.html" },
      { t: "Contact", d: "Collaborate or ask", u: "contact.html" },
      { t: "Help and FAQ", d: "Accounts, requests, answers", u: "help.html" }] }
  ];

  /** Mark the nav link for the page we are on (called on load and after each route change). */
  function markCurrent(file) {
    file = file || (location.pathname.split("/").pop() || "index.html");
    document.querySelectorAll("[data-u]").forEach(function (a) {
      var u = a.getAttribute("data-u");
      if (u === file) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- Colour theme (Midnight / Daylight) ---------- */
  var THEME_COLOR = { midnight: "#03060d", daylight: "#f5f9ff" };
  function setTheme(theme, remember) {
    document.documentElement.setAttribute("data-theme", theme);
    if (remember) { try { localStorage.setItem("hub-theme", theme); } catch (err) { /* storage unavailable */ } }
    document.querySelectorAll(".mode-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.theme === theme));
    });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", THEME_COLOR[theme] || THEME_COLOR.midnight);
  }

  /* ---------- Header ---------- */
  /* "Back" bar: shown on every page except Home. Goes to the previous page of this site, or Home. */
  var canBack = false;
  try { canBack = !!sessionStorage.getItem("hub-nav"); sessionStorage.setItem("hub-nav", "1"); } catch (x) { /* ignore */ }
  window.addEventListener("hashchange", function () { H._navs = (H._navs || 0) + 1; });
  function buildBack() {
    var main = document.getElementById("main"); if (!main || document.getElementById("back-bar")) return;
    var bar = document.createElement("div"); bar.className = "back-bar"; bar.id = "back-bar";
    bar.innerHTML = '<div class="container"><button type="button" class="back-btn" aria-label="Go back to the previous page"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><span>Back</span></button></div>';
    main.parentNode.insertBefore(bar, main);
    bar.querySelector("button").addEventListener("click", function () {
      var can = H.bundle ? (H._navs || 0) > 0 : canBack;
      if (can && history.length > 1) history.back(); else H.go("index.html");
    });
  }

  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var groups = NAV.map(function (g, gi) {
      return '<div class="nav-group"><button type="button" aria-expanded="false" aria-controls="menu-' + gi + '">' + g.label + '</button>' +
        '<div class="menu" id="menu-' + gi + '">' + g.items.map(function (i) {
          return '<a href="' + i.u + '" data-u="' + i.u + '">' + e(i.t) + "<small>" + e(i.d) + "</small></a>";
        }).join("") + "</div></div>";
    }).join("");
    host.outerHTML =
      '<div class="signal-line" aria-hidden="true"><span></span></div>' +
      '<header class="site-header" id="site-header"><div class="container">' +
      '<a class="brand" href="index.html" aria-label="Alfred Vandi, home"><img src="assets/img/brand/logo-hub-sm.png" width="38" height="38" alt=""><span>Alfred Vandi<small>Tech Hub</small></span></a>' +
      '<nav class="nav-primary" aria-label="Main">' + groups + "</nav>" +
      '<div class="header-tools">' +
      '<div class="mode-switch" role="group" aria-label="Colour theme"><button type="button" data-theme="midnight" aria-pressed="true" title="Midnight theme (dark)">Night</button><button type="button" data-theme="daylight" aria-pressed="false" title="Daylight theme (light)">Day</button></div>' +
      '<button class="icon-btn" type="button" data-open-palette aria-label="Search the site (Ctrl+K)">' + ICON.search + "</button>" +
      '<span id="account-slot"></span>' +
      '<a class="btn btn--sm cta-header" href="request.html">Request a service</a>' +
      '<button class="icon-btn menu-toggle" type="button" data-open-menu aria-label="Open menu">' + ICON.menu + "</button>" +
      "</div></div></header>" +
      '<dialog class="mobile-menu" id="mobile-menu" aria-label="Menu"><div class="mobile-menu__inner">' +
      '<div class="mobile-menu__top"><strong>Menu</strong><button class="icon-btn" type="button" data-close-menu aria-label="Close menu">' + ICON.close + "</button></div>" +
      NAV.map(function (g) { return "<div><h3>" + g.label + "</h3>" + g.items.map(function (i) { return '<a href="' + i.u + '">' + e(i.t) + "</a>"; }).join("") + "</div>"; }).join("") +
      '<a class="btn" href="request.html">Request a service</a></div></dialog>' +
      '<nav class="tabbar" aria-label="Quick">' +
      '<a href="index.html" data-u="index.html">' + ICON.home + "Home</a>" +
      '<a href="projects.html" data-u="projects.html">' + ICON.work + "Work</a>" +
      '<a href="services.html" data-u="services.html">' + ICON.tools + "Services</a>" +
      '<a href="creative.html" data-u="creative.html">' + ICON.voice + "Creative</a>" +
      '<a href="contact.html" data-u="contact.html">' + ICON.mail + "Contact</a></nav>";

    var header = document.getElementById("site-header");

    // Dropdowns
    var buttons = header.querySelectorAll(".nav-group > button");
    function closeAll() { buttons.forEach(function (b) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.classList.remove("is-open"); }); }
    buttons.forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var open = b.getAttribute("aria-expanded") === "true";
        closeAll();
        if (!open) { b.setAttribute("aria-expanded", "true"); b.nextElementSibling.classList.add("is-open"); }
      });
    });
    document.addEventListener("click", closeAll);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });

    // Mobile menu
    var dlg = document.getElementById("mobile-menu");
    document.querySelector("[data-open-menu]").addEventListener("click", function () { dlg.showModal(); });
    dlg.querySelector("[data-close-menu]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target.tagName === "A") dlg.close(); });

    // Theme switch
    header.querySelectorAll(".mode-switch button").forEach(function (b) {
      b.addEventListener("click", function () { setTheme(b.dataset.theme, true); });
    });
    setTheme(document.documentElement.getAttribute("data-theme") || "midnight", false);
    markCurrent();
    if (H.auth) H.auth.paint();

    // Hide on scroll down, show on scroll up; update progress line
    var last = window.scrollY, bar = document.querySelector(".signal-line");
    window.addEventListener("scroll", function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      if (y > 220 && y > last + 6) header.classList.add("is-hidden");
      else if (y < last - 6 || y < 220) header.classList.remove("is-hidden");
      last = y;
    }, { passive: true });
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var year = new Date().getFullYear();
    host.outerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div class="footer-brand"><img src="assets/img/brand/logo-hub-sm.png" width="120" height="120" alt="Alfred Vandi\'s Tech Hub logo" loading="lazy">' +
      '<p class="muted">' + e(site.brand) + ". Technology that solves real problems.</p>" +
      '<p><a href="mailto:' + e(site.email) + '">' + e(site.email) + "</a></p></div>" +
      '<div><h4>Explore</h4><ul><li><a href="projects.html">Projects</a></li><li><a href="systems.html">Alfred\'s Systems</a></li><li><a href="creative.html">Creative Corner</a></li><li><a href="hub.html">Tech Hub</a></li><li><a href="about.html">About</a></li></ul></div>' +
      '<div><h4>Work together</h4><ul><li><a href="services.html">Services</a></li><li><a href="request.html">Request a quote</a></li><li><a href="contact.html">Contact</a></li><li><a href="' + e(site.whatsappLink) + '" rel="noopener" target="_blank">WhatsApp</a></li></ul></div>' +
      '<div><h4>Follow</h4><div class="soc-row">' + site.socials.map(function (s) { return H.socialIcon(s.id, s.label, s.url); }).join("") + '</div>' +
      '<h4 style="margin-top:1.4rem">Help</h4><ul><li><a href="help.html">Help and FAQ</a></li><li><a href="terms.html">Terms of Service</a></li><li><a href="privacy.html">Privacy Policy</a></li></ul></div>' +
      '</div><div class="footer-bottom"><span>&copy; ' + year + " Alfred Vandi's Tech Hub. All rights reserved.</span><span class=\"footer-legal\"><a href=\"terms.html\">Terms</a><a href=\"privacy.html\">Privacy</a><a href=\"help.html\">Help</a><a href=\"admin.html\" rel=\"nofollow\">Admin</a></span></div></div></footer>";
  }

  /* ---------- Command palette ---------- */
  function buildPalette() {
    var d = document.createElement("dialog");
    d.className = "palette";
    d.setAttribute("aria-label", "Search the site");
    d.innerHTML = '<input type="search" placeholder="Search projects, systems, services, pages..." aria-label="Search" autocomplete="off"><ul role="listbox" aria-label="Results"></ul><div class="palette__hint">Enter to open &middot; Esc to close &middot; Ctrl/Cmd + K anywhere</div>';
    document.body.appendChild(d);
    var input = d.querySelector("input"), ul = d.querySelector("ul"), active = 0, results = [];
    function paint() {
      results = H.api.search(input.value);
      active = 0;
      ul.innerHTML = results.length ? results.map(function (r, i) {
        return '<li><a href="' + e(r.url) + '" class="' + (i === 0 ? "is-active" : "") + '" role="option"><span>' + e(r.title) + "</span><small>" + e(r.type) + "</small></a></li>";
      }).join("") : '<li style="padding:1rem" class="muted">No match. Try a shorter word.</li>';
    }
    function mark() { ul.querySelectorAll("a").forEach(function (a, i) { a.classList.toggle("is-active", i === active); if (i === active) a.scrollIntoView({ block: "nearest" }); }); }
    input.addEventListener("input", paint);
    input.addEventListener("keydown", function (ev) {
      var n = ul.querySelectorAll("a").length;
      if (ev.key === "ArrowDown") { ev.preventDefault(); active = (active + 1) % Math.max(n, 1); mark(); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); active = (active - 1 + n) % Math.max(n, 1); mark(); }
      else if (ev.key === "Enter" && results[active]) { H.go(results[active].url); }
    });
    d.addEventListener("click", function (ev) { if (ev.target === d) d.close(); });
    function open() { if (!d.open) { d.showModal(); input.value = ""; paint(); input.focus(); } }
    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); open(); }
    });
    document.addEventListener("click", function (ev) { if (ev.target.closest("[data-open-palette]")) open(); });
  }

  /* ---------- Lightbox (accessible, keyboard operable) ---------- */
  var lb;
  function lightbox(items, index) {
    if (!lb) {
      lb = document.createElement("dialog");
      lb.className = "lightbox";
      lb.setAttribute("aria-label", "Image viewer");
      lb.innerHTML = '<div class="lightbox__inner"><div class="lightbox__bar"><span class="lb-cap" aria-live="polite"></span><span><button class="btn btn--ghost btn--sm lb-prev" type="button">Prev</button> <button class="btn btn--ghost btn--sm lb-next" type="button">Next</button> <button class="btn btn--ghost btn--sm lb-close" type="button">Close</button></span></div><img alt="" width="1600" height="1000"></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function (ev) { if (ev.target === lb) lb.close(); });
      lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
      lb.querySelector(".lb-prev").addEventListener("click", function () { show(lb._i - 1); });
      lb.querySelector(".lb-next").addEventListener("click", function () { show(lb._i + 1); });
      lb.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowLeft") show(lb._i - 1);
        if (ev.key === "ArrowRight") show(lb._i + 1);
      });
    }
    function show(i) {
      var n = lb._items.length;
      lb._i = (i + n) % n;
      var it = lb._items[lb._i];
      var im = lb.querySelector("img");
      im.src = it.src; im.alt = it.alt || "";
      lb.querySelector(".lb-cap").textContent = (it.caption || it.alt || "") + "  (" + (lb._i + 1) + "/" + n + ")";
    }
    lb._items = items;
    show(index || 0);
    lb.showModal();
  }
  function wireGalleries(root, itemsFor) {
    (root || document).querySelectorAll("[data-gallery]").forEach(function (g) {
      g.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-i]");
        if (b) lightbox(itemsFor(g), parseInt(b.dataset.i, 10));
      });
    });
  }

  /* ---------- Misc ---------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function contactChip() {
    var dismissed = false;
    try { dismissed = localStorage.getItem("hub-chip") === "off"; } catch (err) { /* ignore */ }
    if (dismissed) return;
    var c = document.createElement("div");
    c.className = "contact-chip";
    c.innerHTML = '<a href="contact.html">Message Alfred</a><button type="button" aria-label="Dismiss contact shortcut">&times;</button>';
    document.body.appendChild(c);
    c.querySelector("button").addEventListener("click", function () {
      c.remove();
      try { localStorage.setItem("hub-chip", "off"); } catch (err) { /* ignore */ }
    });
    window.addEventListener("scroll", function () {
      var pg = document.body.getAttribute("data-page");
      c.classList.toggle("is-visible", window.scrollY > 700 && pg !== "contact" && pg !== "request");
    }, { passive: true });
  }

  // Broken images fall back to a placeholder (once)
  document.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && !t.dataset.fb) { t.dataset.fb = "1"; t.src = H.PLACEHOLDER; }
  }, true);

  H.ui = { lightbox: lightbox, wireGalleries: wireGalleries, reveal: reveal, setTheme: setTheme, markCurrent: markCurrent };

  function init() {
    buildHeader(); buildFooter(); buildPalette(); contactChip(); reveal();
    buildBack();
    var hf = document.createElement("a"); hf.className = "help-fab"; hf.href = "help.html"; hf.setAttribute("aria-label", "Help and FAQ"); hf.title = "Help"; hf.textContent = "?"; document.body.appendChild(hf);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
