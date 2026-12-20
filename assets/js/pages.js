/* ==========================================================================
   pages.js : page-specific rendering. Each function runs only on its page,
   chosen by <body data-page="...">. All content comes from H.api.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB, e = H.esc, R = H.render, api = H.api, site = api.getSite();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var P = {};

  function safe(fn) {
    try { fn(); } catch (err) {
      var m = $("#main") || document.body;
      var box = document.createElement("div");
      box.className = "container";
      box.innerHTML = R.emptyState("Something went wrong", "This section could not load. Please refresh the page.");
      m.appendChild(box);
      if (window.console) console.error(err);
    }
    if (H.ui) H.ui.reveal();
  }

  /* ---------- Home ---------- */
  P.home = function () {
    var sys = api.getSystems().filter(function (s) { return s.featured; }).slice(0, 3);
    $("#home-systems").innerHTML = sys.length ? sys.map(R.systemCard).join("") : R.emptyState("Systems coming soon", "New systems will appear here as they are built.");
    $("#home-services").innerHTML = api.getServices().map(R.servicePlate).join("");
    var n = site.now;
    $("#now-box").innerHTML =
      "<div><h3>Building</h3>" + R.list(n.building) + "</div><div><h3>Learning</h3>" + R.list(n.learning) + "</div><div><h3>Focus</h3>" + R.list(n.focus) + "</div>";
    $("#now-updated").textContent = "Updated " + n.updated;
    $("#legend").innerHTML = Object.keys(H.STATUS).map(function (k) {
      return "<div>" + R.statusBadge(k) + "<p>" + e(site.statusHelp[k]) + "</p></div>";
    }).join("");
    var proj = api.getProjects().filter(function (p) { return p.featured; }).slice(0, 3);
    $("#home-projects").innerHTML = proj.length ? proj.map(R.projectCard).join("") : "";
    var ps = $("#home-projects").closest("section"); if (ps) ps.hidden = !proj.length;
  };

  /* ---------- Projects: search, filters, sort, view ---------- */
  P.projects = function () {
    var all = api.getProjects();
    var cats = ["All"].concat(all.map(function (p) { return p.category; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    var state = { q: H.param("q"), cat: H.param("cat") || "All", status: H.param("status") || "", sort: H.param("sort") || "featured", view: H.param("view") || "list" };
    var q = $("#q"), statusSel = $("#status"), sortSel = $("#sort"), results = $("#results"), count = $("#count"), catsEl = $("#cats");
    if (!all.length) {
      $(".toolbar").hidden = true;
      results.innerHTML = R.emptyState("New projects are on the way", "Alfred publishes a project here only when it is real and verified, with its true stage shown. Check back soon, or request something of your own.", '<a class="btn btn--sm" href="request.html">Request a service</a>');
      return;
    }

    catsEl.innerHTML = cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + e(c) + '" aria-pressed="false">' + e(c) + "</button>"; }).join("");
    statusSel.innerHTML = '<option value="">All statuses</option>' + Object.keys(H.STATUS).map(function (k) { return '<option value="' + k + '">' + H.STATUS[k].label + "</option>"; }).join("");
    q.value = state.q; statusSel.value = state.status; sortSel.value = state.sort;

    function apply() {
      var term = state.q.trim().toLowerCase();
      var list = all.filter(function (p) {
        if (state.cat !== "All" && p.category !== state.cat) return false;
        if (state.status && p.status !== state.status) return false;
        if (!term) return true;
        return [p.title, p.summary, p.category, (p.technologies || []).join(" "), p.course || ""].join(" ").toLowerCase().indexOf(term) !== -1;
      });
      list.sort(function (a, b) {
        if (state.sort === "newest") return String(b.year).localeCompare(String(a.year));
        if (state.sort === "status") return H.STATUS[b.status].step - H.STATUS[a.status].step;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
      results.className = "proj-list" + (state.view === "grid" ? " proj-list--grid" : "");
      results.innerHTML = list.length ? list.map(R.projectCard).join("") :
        R.emptyState("No projects match", "Try fewer filters or a different word.", '<button class="btn btn--ghost btn--sm" type="button" id="reset">Clear filters</button>');
      count.textContent = list.length + " of " + all.length + " projects";
      catsEl.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)); });
      document.querySelectorAll("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === state.view)); });
      var rs = $("#reset"); if (rs) rs.addEventListener("click", function () { state = { q: "", cat: "All", status: "", sort: "featured", view: state.view }; q.value = ""; statusSel.value = ""; sortSel.value = "featured"; apply(); });
      var sp = new URLSearchParams();
      if (state.q) sp.set("q", state.q); if (state.cat !== "All") sp.set("cat", state.cat); if (state.status) sp.set("status", state.status);
      if (state.sort !== "featured") sp.set("sort", state.sort); if (state.view !== "list") sp.set("view", state.view);
      H.replaceQuery(sp);
      H.ui.reveal();
    }
    q.addEventListener("input", function () { state.q = q.value; apply(); });
    statusSel.addEventListener("change", function () { state.status = statusSel.value; apply(); });
    sortSel.addEventListener("change", function () { state.sort = sortSel.value; apply(); });
    catsEl.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-cat]"); if (b) { state.cat = b.dataset.cat; apply(); } });
    document.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { state.view = b.dataset.view; apply(); }); });
    apply();
  };

  /* ---------- Shared detail renderer for projects and systems ---------- */
  function detailBlocks(rec) {
    var out = "";
    function block(title, html) { if (html) out += '<section class="detail-block"><h2>' + title + "</h2>" + html + "</section>"; }
    if (rec.overview) block("Overview", "<p>" + e(rec.overview) + "</p>");
    block("The problem", rec.problem ? "<p>" + e(rec.problem) + "</p>" : "");
    block("The solution", rec.solution ? "<p>" + e(rec.solution) + "</p>" : "");
    block("Key functionality", R.list(rec.features, "feature-list"));
    block("Screenshots", R.gallery(rec.screenshots));
    block("Development challenges", R.list(rec.challenges, "feature-list"));
    block("Lessons learned", R.list(rec.lessons, "feature-list"));
    return out;
  }
  function linkButtons(rec) {
    var b = "";
    if (rec.demoUrl) b += '<a class="btn" href="' + e(rec.demoUrl) + '" target="_blank" rel="noopener">Live demo</a>';
    if (rec.codeUrl) b += '<a class="btn btn--ghost" href="' + e(rec.codeUrl) + '" target="_blank" rel="noopener">Source code</a>';
    return b;
  }

  P.project = function () {
    var p = api.getProject(H.param("id"));
    var root = $("#detail");
    if (!p) { root.innerHTML = '<div class="container section">' + R.emptyState("Project not found", "This project does not exist or was removed.", '<a class="btn btn--sm" href="projects.html">All projects</a>') + "</div>"; return; }
    R.setMeta(p.title + " | Alfred Vandi", p.summary, p.cover);
    var links = linkButtons(p);
    root.innerHTML =
      '<section class="detail-hero"><div class="container"><p class="breadcrumb"><a href="projects.html">Projects</a> / ' + e(p.title) + "</p>" +
      '<p class="proj-row__meta">' + R.statusBadge(p.status) + "<span>" + e(p.category) + "</span>" + (p.year ? "<span>" + e(p.year) + "</span>" : "") + (p.course ? "<span>" + e(p.course) + "</span>" : "") + R.sampleFlag(p) + "</p>" +
      "<h1>" + e(p.title) + '</h1><p class="lead" style="max-width:62ch">' + e(p.summary) + "</p>" + (links ? '<div class="btn-row">' + links + "</div>" : "") + "</div></section>" +
      '<div class="container"><div class="detail-cover">' + R.img(p.cover, "Cover image for " + p.title, 1600, 900, true) + "</div>" +
      '<div class="detail-cols"><div>' + detailBlocks(p) + '</div><aside class="detail-aside">' +
      '<div class="aside-box"><h3>Technologies</h3>' + R.chips(p.technologies) + "</div>" +
      '<div class="aside-box"><h3>Status</h3><p>' + R.statusBadge(p.status) + '</p><p class="muted" style="font-size:.9rem">' + e(site.statusHelp[p.status] || "") + "</p></div>" +
      '<div class="aside-box"><h3>Interested?</h3><p style="font-size:.9rem">Ask about this project or request something similar.</p><div class="btn-row"><a class="btn btn--sm" href="contact.html?topic=Project%20inquiry&ref=' + encodeURIComponent(p.title) + '">Ask about it</a><a class="btn btn--ghost btn--sm" href="request.html">Request a service</a></div></div>' +
      "</aside></div></div>";
    H.ui.wireGalleries(root, function () { return p.screenshots; });
  };

  /* ---------- Systems landing ---------- */
  P.systems = function () {
    var all = api.getSystems();
    var grid = $("#sys-grid"), cur = "all";
    var bar = $("#stage-filter");
    if (!all.length) { bar.hidden = true; grid.innerHTML = R.emptyState("The first systems are being built", "Each system will appear here with its problem, features and honest development stage once it is ready to show.", '<a class="btn btn--sm" href="request.html?service=software">Request a system</a>'); }
    bar.innerHTML = '<button type="button" class="chip" data-s="all" aria-pressed="true">All</button>' + Object.keys(H.STATUS).map(function (k) { return '<button type="button" class="chip" data-s="' + k + '" aria-pressed="false">' + H.STATUS[k].label + "</button>"; }).join("");
    function paint() {
      var list = all.filter(function (s) { return cur === "all" || s.stage === cur; });
      grid.innerHTML = list.length ? list.map(R.systemCard).join("") : R.emptyState("Nothing at this stage yet", "Check another stage or come back soon.");
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.s === cur)); });
      H.ui.reveal();
    }
    bar.addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) { cur = b.dataset.s; paint(); } });
    $("#legend").innerHTML = Object.keys(H.STATUS).map(function (k) { return "<div>" + R.statusBadge(k) + "<p>" + e(site.statusHelp[k]) + "</p></div>"; }).join("");
    paint();
  };

  P.system = function () {
    var s = api.getSystem(H.param("id"));
    var root = $("#detail");
    if (!s) { root.innerHTML = '<div class="container section">' + R.emptyState("System not found", "This system does not exist or was removed.", '<a class="btn btn--sm" href="systems.html">All systems</a>') + "</div>"; return; }
    R.setMeta(s.name + " | Alfred's Systems", s.tagline + " " + s.summary, s.cover);
    var links = linkButtons(s);
    var road = (s.roadmap || []).length ? '<ul class="roadmap">' + s.roadmap.map(function (r) { return '<li class="' + (r.done ? "done" : "") + '">' + e(r.label) + "</li>"; }).join("") + "</ul>" : "";
    var body = "";
    function block(t, h) { if (h) body += '<section class="detail-block"><h2>' + t + "</h2>" + h + "</section>"; }
    block("The problem", s.problem ? "<p>" + e(s.problem) + "</p>" : "");
    block("Who it is for", s.audience ? "<p>" + e(s.audience) + "</p>" : "");
    block("The solution", s.solution ? "<p>" + e(s.solution) + "</p>" : "");
    block("Feature overview", R.list(s.features, "feature-list"));
    block("Screenshots", R.gallery(s.screenshots));
    block("Roadmap", road);
    block("Development challenges", R.list(s.challenges, "feature-list"));
    block("Lessons learned", R.list(s.lessons, "feature-list"));
    root.innerHTML =
      '<section class="detail-hero" style="--sys:' + e(s.color) + '"><div class="container"><p class="breadcrumb"><a href="systems.html">Alfred\'s Systems</a> / ' + e(s.name) + "</p>" +
      '<div class="sys-card__id" style="margin-bottom:1rem"><span class="sys-mono" style="--sys:' + e(s.color) + '">' + e(s.monogram) + "</span>" + R.statusBadge(s.stage) + R.sampleFlag(s) + "</div>" +
      "<h1>" + e(s.name) + '</h1><p class="lead" style="max-width:62ch">' + e(s.tagline) + "</p>" + (links ? '<div class="btn-row">' + links + "</div>" : "") + "</div></section>" +
      '<div class="container"><div class="detail-cover">' + R.img(s.cover, "Preview of " + s.name, 1600, 900, true) + "</div>" +
      '<div class="detail-cols"><div><section class="detail-block"><h2>Product description</h2><p>' + e(s.summary) + "</p></section>" + body + '</div><aside class="detail-aside">' +
      '<div class="aside-box"><h3>Development stage</h3>' + R.stageBar(s.stage) + '<p style="margin-top:.8rem">' + R.statusBadge(s.stage) + '</p><p class="muted" style="font-size:.9rem">' + e(site.statusHelp[s.stage] || "") + "</p></div>" +
      '<div class="aside-box"><h3>Technologies</h3>' + R.chips(s.technologies) + "</div>" +
      '<div class="aside-box"><h3>Interested?</h3><p style="font-size:.9rem">Ask about this system, or request a custom one.</p><div class="btn-row"><a class="btn btn--sm" href="contact.html?topic=Project%20inquiry&ref=' + encodeURIComponent(s.name) + '">Ask about it</a><a class="btn btn--ghost btn--sm" href="request.html?service=software">Request software</a></div></div>' +
      "</aside></div></div>";
    H.ui.wireGalleries(root, function () { return s.screenshots; });
  };

  /* ---------- Services ---------- */
  P.services = function () {
    var list = api.getServices();
    $("#svc-grid").innerHTML = list.map(R.servicePlate).join("");
    $("#svc-details").innerHTML = list.map(function (s) {
      return '<article class="svc-detail" id="' + e(s.id) + '"><h3>' + e(s.title) + "</h3><p>" + e(s.description) + "</p>" +
        '<div class="svc-detail__cols"><div><h4>What it includes</h4>' + R.list(s.includes) + "</div><div><h4>Deliverables</h4>" + R.list(s.deliverables) + "</div><div><h4>Ideal for</h4>" + R.list(s.customers) + "</div></div>" +
        '<a class="btn" href="request.html?service=' + e(s.id) + '">Request a quote: ' + e(s.title) + "</a></article>";
    }).join("");
    H.scrollAt();
    if (!H.bundle && location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
  };

  /* ---------- Creative Corner ---------- */
  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return m ? m[1] : "";
  }
  function videoBlock(item) {
    var id = youtubeId(item.videoUrl);
    var poster = item.poster ? R.img(item.poster, "Poster for " + item.title, 1600, 900) : "";
    if (id) return '<div class="video-frame" data-yt="' + id + '">' + poster + '<button class="play" type="button" aria-label="Play video: ' + e(item.title) + '"><span aria-hidden="true">&#9654;</span></button></div>';
    if (item.videoUrl) return '<a class="video-frame" href="' + e(item.videoUrl) + '" target="_blank" rel="noopener" aria-label="Watch: ' + e(item.title) + '">' + poster + '<span class="play" style="position:absolute;inset:0;display:grid;place-items:center"><span style="width:72px;height:72px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:1.6rem;padding-left:5px">&#9654;</span></span></a>';
    return '<div class="video-frame">' + poster + "</div>";
  }
  P.creative = function () {
    var c = api.getCreative(), f = c.featured;
    var fsec = $("#featured").closest("section");
    if (!f) {
      $("#featured").innerHTML = (c.items.length || c.designWork.length) ? "" : R.emptyState("New creative work is on the way", "Spoken word, messages, writing and design will be published here soon.");
      if (c.items.length || c.designWork.length) fsec.hidden = true;
    } else $("#featured").innerHTML =
      "<div>" + videoBlock(f) + '</div><div><p class="kicker">Featured' + e(f.sample && site.showSampleBadges ? "" : "") + "</p><h2>" + e(f.title) + "</h2>" + R.sampleFlag(f) + "<p class=\"lead\">" + e(f.blurb) + "</p>" +
      (f.transcript ? '<details><summary>Read the transcript</summary><p class="writing-text">' + e(f.transcript) + "</p></details>" : "") + "</div>";
    var cur = "all", bar = $("#type-filter"), grid = $("#items");
    bar.innerHTML = '<button class="chip" type="button" data-t="all" aria-pressed="true">All</button>' + Object.keys(c.types).map(function (k) { return '<button class="chip" type="button" data-t="' + k + '" aria-pressed="false">' + e(c.types[k]) + "</button>"; }).join("");
    function card(i) {
      var inner = '<span class="type">' + e(c.types[i.type] || i.type) + "</span>" + R.sampleFlag(i);
      if (i.type === "quote") return '<figure class="q-card reveal">' + inner + "<blockquote>&ldquo;" + e(i.text) + "&rdquo;</blockquote><span class=\"muted mono\" style=\"font-size:.75rem\">Alfred Vandi</span></figure>";
      if (i.type === "writing" || i.type === "reflection") return '<article class="q-card reveal">' + inner + "<h3>" + e(i.title) + "</h3><details><summary>Read</summary><p class=\"writing-text\">" + e(i.text) + "</p></details></article>";
      return '<article class="q-card reveal">' + inner + "<h3>" + e(i.title) + "</h3>" + (i.videoUrl ? videoBlock(i) : "") + "<p>" + e(i.text) + "</p></article>";
    }
    function paint() {
      var list = c.items.filter(function (i) { return cur === "all" || i.type === cur; });
      grid.innerHTML = list.length ? list.map(card).join("") : R.emptyState("Nothing here yet", "New pieces are added regularly.");
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.t === cur)); });
      H.ui.reveal();
    }
    bar.addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) { cur = b.dataset.t; paint(); } });
    if (!H._ytBound) H._ytBound = true, document.addEventListener("click", function (ev) {
      var b = ev.target.closest(".video-frame[data-yt] .play");
      if (!b) return;
      var fr = b.parentElement;
      fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + fr.dataset.yt + '?autoplay=1" title="Video player" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    });
    paint();
    var lib = bar.closest("section"); if (lib) lib.hidden = !c.items.length;
    var shots = c.designWork.map(function (d) { return { src: d.image, alt: d.alt, caption: d.title + " (" + d.kind + ")" }; });
    var dsec = $("#design"); if (dsec) dsec.hidden = !shots.length;
    $("#design-gallery").innerHTML = shots.length ? R.gallery(shots, true) : "";
    H.ui.wireGalleries($("#design"), function () { return shots; });
    H.scrollAt();
  };

  /* ---------- Hub ---------- */
  P.hub = function () {
    var h = site.hub;
    $("#hub-mission").textContent = h.mission;
    var v = $("#hub-vision"); v.textContent = h.vision.text; if (h.vision.todo && site.showTodoMarkers) v.classList.add("todo");
    $("#hub-values").innerHTML = h.values.map(function (x) { return '<div class="value reveal"><h3>' + e(x.title) + "</h3><p>" + e(x.text) + "</p></div>"; }).join("");
    $("#hub-approach").innerHTML = h.approach.map(function (x) { return "<li><strong>" + e(x.title) + "</strong>" + e(x.text) + "</li>"; }).join("");
    $("#hub-services").innerHTML = api.getServices().map(function (s) { return '<li><a href="services.html?at=' + e(s.id) + '">' + e(s.title) + "</a><span class=\"muted\"> &mdash; " + e(s.short) + "</span></li>"; }).join("");
    var f = api.getSystems().filter(function (s) { return s.featured; }).slice(0, 3);
    $("#hub-featured").innerHTML = f.map(R.systemCard).join("");
  };

  /* ---------- About ---------- */
  P.about = function () {
    var a = site.about;
    $("#about-edu").textContent = a.programme + ", " + a.level + ", " + a.institution;
    $("#about-ids").innerHTML = a.identities.map(function (i) { return '<li class="chip">' + e(i) + "</li>"; }).join("");
    $("#about-story").innerHTML = a.story.map(function (p) { return '<p class="' + R.todoClass(p).trim() + '">' + e(p.text) + "</p>"; }).join("");
    $("#about-tech").innerHTML = R.list(a.interests.technical, "feature-list");
    $("#about-creative").innerHTML = R.list(a.interests.creative, "feature-list");
    $("#about-philosophy").textContent = a.philosophy;
    $("#about-mission").textContent = a.mission;
    var amb = $("#about-ambitions"); amb.textContent = a.ambitions.text; if (a.ambitions.todo && site.showTodoMarkers) amb.classList.add("todo");
    if (a.credentials && a.credentials.length) {
      $("#credentials").hidden = false;
      $("#credentials-list").innerHTML = a.credentials.map(function (c) { return "<li><strong>" + e(c.title) + "</strong>, " + e(c.issuer) + ", " + e(c.year) + (c.url ? ' <a href="' + e(c.url) + '" target="_blank" rel="noopener">Verify</a>' : "") + "</li>"; }).join("");
    }
    var n = site.now;
    $("#now-box").innerHTML = "<div><h3>Building</h3>" + R.list(n.building) + "</div><div><h3>Learning</h3>" + R.list(n.learning) + "</div><div><h3>Focus</h3>" + R.list(n.focus) + "</div>";
    $("#now-updated").textContent = "Updated " + n.updated;
  };

  /* ---------- Contact ---------- */
  P.contact = function () {
    var form = $("#contact-form"), st = $("#form-status");
    var topic = H.param("topic"), ref = H.param("ref");
    if (topic) { var sel = form.querySelector("[name=topic]"); Array.prototype.forEach.call(sel.options, function (o) { if (o.value === topic) sel.value = topic; }); }
    if (ref) form.querySelector("[name=message]").value = "I would like to ask about: " + ref + "\n\n";
    $("#direct").innerHTML =
      '<li><a href="mailto:' + e(site.email) + '"><span class="soc-label">' + H.socialTile("mail") + e(site.email) + "</span><small>Email</small></a></li>" +
      '<li><a href="' + e(site.whatsappLink) + '" target="_blank" rel="noopener"><span class="soc-label">' + H.socialTile("whatsapp") + e(site.whatsappDisplay) + "</span><small>WhatsApp</small></a></li>" +
      site.socials.map(function (s) { return '<li><a href="' + e(s.url) + '" target="_blank" rel="noopener noreferrer"><span class="soc-label">' + H.socialTile(s.id) + e(s.label) + "</span><small>Open</small></a></li>"; }).join("");
    H.auth.gate(form, [], "send a message");
    H.forms.restoreDraft(form, "contact"); H.forms.watchDraft(form, "contact");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      H.forms.clearStatus(st);
      if (!H.forms.validate(form)) return;
      var bot = H.forms.botCheck(form);
      if (bot === "bot") { H.forms.status(st, "ok", "Message sent", "<p>Thank you.</p>"); return; }
      if (bot === "fast") { H.forms.status(st, "err", "Please wait a moment", "<p>That was very quick. Please check your message and send again.</p>"); return; }
      var acct = H.backend.user();
      if (!acct) { H.auth.open("up", { reason: "Create an account to send a message." }); return; }
      var data = Object.assign(H.forms.collect(form), { "Account email": acct.email }), btn = form.querySelector("[type=submit]");
      var subject = "[" + data.Topic + "] Message from " + data.Name;
      btn.disabled = true; btn.textContent = "Sending...";
      H.forms.send(data, subject).then(function (r) {
        btn.disabled = false; btn.textContent = "Send message";
        if (r.ok) { H.backend.addEnquiry("contact", subject, data).catch(function () {}); H.forms.clearDraft("contact"); form.reset(); var em = form.querySelector("[name=email]"); if (em) em.value = acct.email; H.forms.status(st, "ok", "Message sent", "<p>Thank you. Alfred will reply by email, usually within a few days.</p>"); }
        else H.forms.status(st, "err", "Message not sent", H.forms.fallbackHtml(subject));
      });
    });
  };

  /** Run the renderer for one page (the single-file router calls this on every navigation). */
  H.pages = P;
  H.runPage = function (name) { if (P[name]) safe(P[name]); };
  if (!H.bundle) H.ready.then(function () { H.runPage(document.body.getAttribute("data-page")); });
})();
