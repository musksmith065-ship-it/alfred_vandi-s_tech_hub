/* ==========================================================================
   render.js : reusable rendering functions. Records in, HTML strings out.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var e = H.esc;
  var site = function () { return H.api.getSite(); };

  function img(src, alt, w, h, eager) {
    return '<img src="' + e(src) + '" alt="' + e(alt || "") + '" width="' + (w || 1600) + '" height="' + (h || 900) + '"' + (eager ? "" : ' loading="lazy" decoding="async"') + ">";
  }

  function statusBadge(st) {
    var s = H.STATUS[st] || H.STATUS.concept;
    return '<span class="status status--' + e(st) + '">' + e(s.label) + "</span>";
  }

  function sampleFlag(rec) {
    return rec && rec.sample && site().showSampleBadges ? ' <span class="sample-flag">Sample: replace</span>' : "";
  }

  function todoClass(item) {
    return item && item.todo && site().showTodoMarkers ? " todo" : "";
  }

  function chips(list) {
    if (!list || !list.length) return "";
    return '<ul class="chips">' + list.map(function (t) { return '<li class="chip">' + e(t) + "</li>"; }).join("") + "</ul>";
  }

  /* Wide list row for projects (list or grid layout) */
  function projectCard(p) {
    var url = "project.html?id=" + encodeURIComponent(p.id);
    return '<a class="proj-row reveal" href="' + url + '" aria-label="' + e(p.title) + '">' +
      '<div class="proj-row__img">' + img(p.cover, "Cover image for " + p.title, 1600, 900) + "</div>" +
      "<div><div class=\"proj-row__meta\"><span>" + e(p.category) + "</span><span>" + e(p.year || "") + "</span>" + (p.course ? "<span>" + e(p.course) + "</span>" : "") + sampleFlag(p) + "</div>" +
      "<h3>" + e(p.title) + "</h3><p>" + e(p.summary) + "</p>" + chips((p.technologies || []).slice(0, 5)) + "</div>" +
      "<div>" + statusBadge(p.status) + "</div></a>";
  }

  /* Product card for Alfred's Systems */
  function stageBar(st) {
    var n = (H.STATUS[st] || H.STATUS.concept).step, out = "";
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return '<div class="stage-bar" aria-hidden="true">' + out + "</div>";
  }
  function systemCard(s) {
    var url = "system.html?id=" + encodeURIComponent(s.id);
    return '<a class="sys-card reveal" style="--sys:' + e(s.color || "var(--accent)") + '" href="' + url + '" aria-label="' + e(s.name) + '">' +
      '<div class="sys-card__cover">' + img(s.cover, "Preview of " + s.name, 1600, 900) + "</div>" +
      '<div class="sys-card__body"><div class="sys-card__id"><span class="sys-mono">' + e(s.monogram || s.name.slice(0, 2)) + "</span>" +
      "<div><h3>" + e(s.name) + "</h3>" + sampleFlag(s) + "</div></div>" +
      "<p>" + e(s.tagline) + "</p>" +
      '<div class="sys-card__foot">' + stageBar(s.stage) + '<div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">' + statusBadge(s.stage) + '<span class="link-arrow">Open</span></div></div></div></a>';
  }

  /* Numbered plate for a service */
  function servicePlate(s, i) {
    var n = ("0" + (i + 1)).slice(-2);
    return '<article class="svc-plate reveal"><span class="svc-plate__num">' + n + "</span><h3>" + e(s.title) + "</h3><p>" + e(s.short) + "</p>" +
      '<div class="btn-row"><a class="btn btn--sm" href="request.html?service=' + e(s.id) + '">Request a quote</a><a class="btn btn--ghost btn--sm" href="services.html?at=' + e(s.id) + '">Details</a></div></article>';
  }

  function list(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="' + (cls || "") + '">' + items.map(function (t) { return "<li>" + e(t) + "</li>"; }).join("") + "</ul>";
  }

  function gallery(shots, square) {
    if (!shots || !shots.length) return "";
    return '<div class="gallery' + (square ? " gallery--square" : "") + '" data-gallery>' +
      shots.map(function (s, i) {
        return '<button type="button" data-i="' + i + '" aria-label="Open image: ' + e(s.caption || s.alt) + '">' + img(s.src, s.alt, 1600, 1000) + "</button>";
      }).join("") + "</div>";
  }

  function emptyState(title, text, actionHtml) {
    return '<div class="empty" role="status"><h3>' + e(title) + "</h3><p>" + e(text) + "</p>" + (actionHtml || "") + "</div>";
  }

  /** Update <title>, description and social tags on detail pages. */
  function setMeta(title, desc, image) {
    document.title = title;
    function set(sel, attr, val) { var m = document.querySelector(sel); if (m && val) m.setAttribute(attr, val); }
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", desc);
    if (image) set('meta[property="og:image"]', "content", image);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", desc);
  }

  H.render = { img: img, statusBadge: statusBadge, sampleFlag: sampleFlag, todoClass: todoClass, chips: chips, projectCard: projectCard, systemCard: systemCard, servicePlate: servicePlate, list: list, gallery: gallery, emptyState: emptyState, stageBar: stageBar, setMeta: setMeta };
})();
